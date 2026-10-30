/**
 * Làm giàu dữ liệu bằng Claude API → data/enriched/{lang}/{level}/batch-*.json
 *
 *   make data-enrich ARGS="--lang en --limit 30"      chạy thử 30 từ tiếng Anh phổ biến nhất
 *   make data-enrich ARGS="--lang zh --level HSK1"    cả cấp HSK1
 *   make data-enrich ARGS="--yes"                     mọi mục chưa làm giàu, không hỏi lại
 *
 * Tùy chọn: --lang en|zh  --level <cấp>  --limit N  --batch 25  --concurrency 3
 *           --effort low|medium|high  --model <id>  --yes
 * Chạy lại được: mục đã có trong cache sẽ được bỏ qua.
 */
import { readdirSync } from 'node:fs'
import { join } from 'node:path'
import { createInterface } from 'node:readline/promises'
import Anthropic from '@anthropic-ai/sdk'
import { betaZodOutputFormat } from '@anthropic-ai/sdk/helpers/beta/zod'
import { z } from 'zod'
import { ENRICHED_DIR, NORMALIZED_DIR, fileExists, log, parseArgs, readJson, writeJson } from './lib/common'
import {
  CollocationSchema,
  RadicalBreakdownSchema,
  TopicSchema,
  TOPICS,
  levelRank,
  type Example,
  type Language,
  type RawEntry,
  type TatoebaSentence,
} from '../src/lib/data-schema'

// ───────────────────────────── Schema đầu ra của AI ─────────────────────────────

const AiExample = z.object({
  tatoebaId: z.number().int().nullable(),
  text: z.string(),
  vi: z.string(),
})

const EnItem = z.object({
  id: z.string(),
  meaningVi: z.string(),
  meaningEn: z.string(),
  ipa: z.string(),
  usageNote: z.string(),
  emoji: z.string(),
  isAbstract: z.boolean(),
  topic: TopicSchema,
  collocations: z.array(CollocationSchema),
  wordFamily: z.array(z.string()),
  synonyms: z.array(z.string()),
  antonyms: z.array(z.string()),
  examples: z.array(AiExample),
})

const ZhItem = z.object({
  id: z.string(),
  meaningVi: z.string(),
  usageNote: z.string(),
  emoji: z.string(),
  isAbstract: z.boolean(),
  topic: TopicSchema,
  hanViet: z.string(),
  radicals: z.array(RadicalBreakdownSchema),
  relatedWords: z.array(z.object({ word: z.string(), meaningVi: z.string() })),
  collocations: z.array(CollocationSchema),
  synonyms: z.array(z.string()),
  examples: z.array(AiExample),
})

const EnBatch = z.object({ items: z.array(EnItem) })
const ZhBatch = z.object({ items: z.array(ZhItem) })

/** Một mục đã làm giàu, lưu trong cache (ví dụ đã được đối chiếu với Tatoeba). */
export type EnrichedItem = Omit<z.infer<typeof EnItem> & z.infer<typeof ZhItem>, 'examples' | 'id'> & {
  id: string
  examples: Example[]
}

export interface EnrichCacheFile {
  model: string
  createdAt: string
  usage: { input: number; output: number; cacheRead: number; cacheWrite: number }
  items: Partial<EnrichedItem>[]
}

// ───────────────────────────── Prompt ─────────────────────────────

const COMMON_RULES = `
You write learning content for VocaMaster, a flashcard app that teaches Vietnamese adults to understand and SPEAK everyday {LANG}.
You receive a JSON list of headwords. For EACH one return exactly one item with the same "id" (keep input order; never skip, merge or invent ids).

Vietnamese quality (most important):
- meaningVi: short dictionary-style Vietnamese gloss of THIS sense only (1–3 short senses separated by "; "), e.g. "đủ khả năng (chi trả); có đủ (thời gian)". If "senseNote" is given, translate only that sense.
- All "vi" translations must sound like what a Vietnamese person would naturally say — NOT word-by-word. Use natural pronouns (mình/bạn/anh/chị/em/tôi) that fit the context, natural particles (nhé, à, mà, đâu) where a native speaker would use them.
- usageNote: 1–2 short Vietnamese sentences with the most useful tip: common mistake for Vietnamese learners, register (trang trọng / thân mật), typical structure, or difference from a near-synonym. No fluff.

Examples (exactly 2 per word):
- Each example MUST contain the headword itself (for English an inflected form is fine: afford → can't afford). Illustrate THIS sense and part of speech.
- Prefer sentences a native speaker really says in daily life (conversation, messages, everyday situations); avoid textbook, literary or news style; avoid violence and sensitive topics.
- Difficulty: use only vocabulary at most ONE level above the headword's level ("level" field). Keep them short: {MAXLEN}.
- "tatoeba" lists human-written candidate sentences. If a candidate is natural, fits the sense and the rules, USE IT: set "tatoebaId" to its id and copy "text" EXACTLY. Copy its "vi" if it is present and natural; otherwise write a natural translation. Only write a new sentence (tatoebaId = null) when no candidate fits. Avoid two examples with the same structure.

Other fields:
- emoji: ONE emoji that best evokes the meaning (for abstract or grammar words pick the closest symbol, e.g. 🤔, 🔁, ➡️).
- isAbstract: true when a photo would not help (abstract ideas, function words, most adverbs/conjunctions, feelings without a clear image); false for concrete, picturable things/actions.
- topic: one of ${TOPICS.join(', ')}.
- collocations: 2–4 high-frequency combinations ("text" in {LANG}, "vi" in Vietnamese). Empty array for pure function words.
`

const EN_PROMPT = `${COMMON_RULES.replaceAll('{LANG}', 'English').replace('{MAXLEN}', 'at most 15 words, ideally 5–10')}
English-specific fields:
- meaningEn: a short learner-friendly English definition (max 12 words).
- ipa: General American IPA between slashes, e.g. /əˈfɔːrd/. For multi-word items give the whole phrase.
- wordFamily: 0–5 related forms with part of speech, e.g. "affordable (adj)", "affordability (n)". Only common, real words.
- synonyms / antonyms: 0–3 common ones each, at a similar or lower level. Empty arrays if none are natural.
`

const ZH_PROMPT = `${COMMON_RULES.replaceAll('{LANG}', 'Mandarin Chinese (Simplified)').replace('{MAXLEN}', 'at most 20 Chinese characters, ideally 6–12')}
Chinese-specific rules:
- The input "pinyin" and "level" come from the official HSK list and are FINAL. Use the headword with exactly that reading in both examples (e.g. 行 xíng ≠ 行 háng). Do NOT output pinyin anywhere.
- Prefer colloquial spoken Mandarin (没问题, 还可以, 怎么了, 你先忙吧…) over written style. Simplified characters only.
- Tatoeba candidates often have only an English translation ("en"); then write the Vietnamese yourself.
- "dictionaryVi" (if present) is a machine-translated dictionary gloss: use it as a starting point but fix it when unnatural or wrong for this HSK sense.
- hanViet: Sino-Vietnamese reading of the whole word in lowercase, syllables separated by spaces (经验 → "kinh nghiệm"). For characters with no common Hán Việt reading, use the closest accepted one.
- radicals: one object per character of the headword: "char", its "hanViet" reading, short Vietnamese "meaningVi", and "parts" = the 1–3 meaningful components a learner can see (好 → 女 "phụ nữ" + 子 "con"); use the semantic radical and phonetic component, with short Vietnamese meanings. For simple pictographs (人, 口) give one part: the character itself with its meaning.
- relatedWords: 2–4 common words that share a character with the headword, at most one HSK level higher, with Vietnamese meaning (e.g. 经验 → 经常 "thường xuyên", 经济 "kinh tế").
- synonyms: 0–3 common near-synonyms in Chinese characters.
`

// ───────────────────────────── Ước tính chi phí ─────────────────────────────

const PRICE_PER_MTOK: Record<string, { input: number; output: number }> = {
  'claude-sonnet-5-5': { input: 2, output: 10 },
  'claude-opus-5-5': { input: 4, output: 20 },
  'claude-haiku-5-5': { input: 0.1, output: 0.5 },
}
// Ước lượng thô (gồm cả suy luận); số thực tế in ra sau khi chạy thử
const EST_TOKENS = {
  en: { inPerWord: 220, outPerWord: 650 },
  zh: { inPerWord: 260, outPerWord: 850 },
  system: 1800,
}

// ───────────────────────────── Chạy ─────────────────────────────

function cachedIds(lang: Language): Set<string> {
  const ids = new Set<string>()
  const dir = join(ENRICHED_DIR, lang)
  if (!fileExists(dir)) return ids
  for (const level of readdirSync(dir)) {
    for (const f of readdirSync(join(dir, level))) {
      if (!f.endsWith('.json')) continue
      for (const it of readJson<EnrichCacheFile>(join(dir, level, f)).items) if (it.id) ids.add(it.id)
    }
  }
  return ids
}

function batchInput(entry: RawEntry, candidates: TatoebaSentence[]) {
  const tatoeba = candidates.map((c) => ({ tatoebaId: c.id, text: c.text, vi: c.vi, en: c.en }))
  if (entry.language === 'en') {
    return {
      id: entry.id,
      word: entry.word,
      pos: entry.pos.join(', '),
      level: entry.level,
      ...(entry.senseNote ? { senseNote: entry.senseNote } : {}),
      ...(entry.variants ? { variants: entry.variants } : {}),
      tatoeba,
    }
  }
  return {
    id: entry.id,
    word: entry.word,
    pinyin: entry.pinyin,
    level: entry.level,
    pos: entry.pos.join(', '),
    meaningEn: entry.meaningEn.slice(0, 5),
    ...(entry.meaningVi ? { dictionaryVi: entry.meaningVi } : {}),
    ...(entry.altReadings ? { otherReadings: entry.altReadings.map((r) => r.pinyin) } : {}),
    tatoeba,
  }
}

/** Đối chiếu ví dụ AI trả về với ứng viên Tatoeba: giữ nguyên văn câu gốc, ghi nguồn. */
export function resolveExamples(
  aiExamples: z.infer<typeof AiExample>[],
  candidates: TatoebaSentence[],
): Example[] {
  return aiExamples.slice(0, 2).map((ex) => {
    const cand = ex.tatoebaId !== null ? candidates.find((c) => c.id === ex.tatoebaId) : undefined
    if (!cand) return { text: ex.text.trim(), vi: ex.vi.trim(), source: 'ai' as const, viSource: 'ai' as const }
    const viFromTatoeba = cand.vi !== undefined && cand.vi.trim() === ex.vi.trim()
    return {
      text: cand.text,
      vi: ex.vi.trim(),
      ...(cand.en ? { en: cand.en } : {}),
      source: 'tatoeba' as const,
      tatoebaId: cand.id,
      viSource: viFromTatoeba ? ('tatoeba' as const) : ('ai' as const),
    }
  })
}

async function confirm(question: string): Promise<boolean> {
  if (!process.stdin.isTTY) return false
  const rl = createInterface({ input: process.stdin, output: process.stdout })
  const answer = await rl.question(question)
  rl.close()
  return /^(y|yes|c|có|co)$/i.test(answer.trim())
}

async function main() {
  const args = parseArgs()
  const model = (args.model as string) || process.env.ENRICH_MODEL || 'claude-sonnet-5-5'
  const effort = ((args.effort as string) || 'medium') as 'low' | 'medium' | 'high'
  const batchSize = Number(args.batch ?? 25)
  const concurrency = Number(args.concurrency ?? 3)
  const limit = args.limit ? Number(args.limit) : Infinity
  const langs: Language[] = args.lang ? [args.lang as Language] : ['en', 'zh']

  if (!process.env.ANTHROPIC_API_KEY) {
    console.error('Thiếu ANTHROPIC_API_KEY. Hãy điền vào file .env rồi chạy lại.')
    process.exit(1)
  }
  if (!fileExists(join(NORMALIZED_DIR, 'en.json'))) {
    console.error('Chưa có dữ liệu chuẩn hóa. Chạy: make data-normalize')
    process.exit(1)
  }

  // Gom việc cần làm theo ngôn ngữ, ưu tiên cấp thấp và từ phổ biến
  const jobs: { lang: Language; level: string; entries: RawEntry[] }[] = []
  const candidatesByLang = {} as Record<Language, Record<string, TatoebaSentence[]>>
  for (const lang of langs) {
    candidatesByLang[lang] = readJson(join(NORMALIZED_DIR, `candidates-${lang}.json`))
    const done = cachedIds(lang)
    const todo = readJson<RawEntry[]>(join(NORMALIZED_DIR, `${lang}.json`))
      .filter((e) => !done.has(e.id))
      .filter((e) => !args.level || e.level === args.level)
      .sort((a, b) => levelRank(a.level) - levelRank(b.level) || (a.frequencyRank ?? 1e9) - (b.frequencyRank ?? 1e9))
      .slice(0, limit)
    // Chia lô trong cùng cấp
    const byLevel = new Map<string, RawEntry[]>()
    for (const e of todo) byLevel.set(e.level, [...(byLevel.get(e.level) ?? []), e])
    for (const [level, list] of byLevel) {
      for (let i = 0; i < list.length; i += batchSize) jobs.push({ lang, level, entries: list.slice(i, i + batchSize) })
    }
  }

  const words = jobs.reduce((s, j) => s + j.entries.length, 0)
  if (!words) {
    console.log('Không còn mục nào cần làm giàu với bộ lọc này.')
    return
  }
  const price = PRICE_PER_MTOK[model] ?? PRICE_PER_MTOK['claude-sonnet-5-5']
  let estIn = 0
  let estOut = 0
  for (const j of jobs) {
    estIn += EST_TOKENS.system + EST_TOKENS[j.lang].inPerWord * j.entries.length
    estOut += EST_TOKENS[j.lang].outPerWord * j.entries.length
  }
  const estCost = (estIn * price.input + estOut * price.output) / 1e6
  console.log(`\nModel: ${model} (effort ${effort})`)
  for (const lang of langs) {
    const n = jobs.filter((j) => j.lang === lang)
    if (n.length) console.log(`  ${lang}: ${n.reduce((s, j) => s + j.entries.length, 0)} mục → ${n.length} lô`)
  }
  console.log(`Tổng: ${words} mục, ${jobs.length} lần gọi API (song song ${concurrency})`)
  console.log(`Ước tính: ~${(estIn / 1e3).toFixed(0)}K token vào, ~${(estOut / 1e3).toFixed(0)}K token ra ≈ $${estCost.toFixed(2)} (ước lượng thô)\n`)

  if (args.yes !== true && !(await confirm('Tiếp tục? (y/N) '))) {
    console.log('Đã hủy. (Thêm --yes để bỏ qua bước xác nhận.)')
    return
  }

  const client = new Anthropic()
  const total = { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 }
  let doneWords = 0
  let failedBatches = 0
  let stopped = false

  async function runJob(job: (typeof jobs)[number], n: number) {
    const candidates = candidatesByLang[job.lang]
    const input = job.entries.map((e) => batchInput(e, candidates[e.id] ?? []))
    const schema = job.lang === 'en' ? EnBatch : ZhBatch
    const label = `${job.lang}/${job.level} lô ${n + 1}/${jobs.length}`
    try {
      const response = await client.beta.messages.parse(
        {
          model,
          max_tokens: 32000,
          betas: ['server-side-fallback-2026-07-01'],
          fallbacks: 'default',
          output_config: { effort, format: betaZodOutputFormat(schema) },
          system: [{ type: 'text', text: job.lang === 'en' ? EN_PROMPT : ZH_PROMPT, cache_control: { type: 'ephemeral' } }],
          messages: [{ role: 'user', content: JSON.stringify(input) }],
        },
        { timeout: 15 * 60 * 1000 },
      )
      const u = response.usage
      const usage = {
        input: u.input_tokens,
        output: u.output_tokens,
        cacheRead: u.cache_read_input_tokens ?? 0,
        cacheWrite: u.cache_creation_input_tokens ?? 0,
      }
      for (const k of Object.keys(total) as (keyof typeof total)[]) total[k] += usage[k]

      if (response.stop_reason === 'refusal' || response.stop_reason === 'max_tokens' || !response.parsed_output) {
        failedBatches++
        log('enrich', `✗ ${label}: dừng do ${response.stop_reason} — lô này sẽ được chạy lại lần sau (thử --batch nhỏ hơn)`)
        return
      }
      const wanted = new Set(job.entries.map((e) => e.id))
      const items: Partial<EnrichedItem>[] = []
      for (const it of response.parsed_output.items as (z.infer<typeof EnItem> | z.infer<typeof ZhItem>)[]) {
        if (!wanted.has(it.id)) continue
        wanted.delete(it.id)
        items.push({ ...it, examples: resolveExamples(it.examples, candidates[it.id] ?? []) })
      }
      const file: EnrichCacheFile = { model, createdAt: new Date().toISOString(), usage, items }
      writeJson(join(ENRICHED_DIR, job.lang, job.level, `batch-${Date.now()}-${n}.json`), file)
      doneWords += items.length
      const missing = wanted.size ? ` (thiếu ${wanted.size} mục, sẽ chạy lại lần sau)` : ''
      log('enrich', `✓ ${label}: ${items.length} mục${missing}`)
    } catch (err) {
      failedBatches++
      if (err instanceof Anthropic.AuthenticationError) {
        console.error('API key không hợp lệ. Kiểm tra ANTHROPIC_API_KEY trong .env.')
        process.exit(1)
      } else if (err instanceof Anthropic.RateLimitError) {
        log('enrich', `✗ ${label}: vượt giới hạn tốc độ (đã thử lại tự động). Giảm --concurrency rồi chạy lại.`)
      } else if (err instanceof Anthropic.BadRequestError) {
        // Lỗi 400 (hết credit, schema sai…) sẽ lặp lại ở mọi lô: dừng luôn
        log('enrich', `✗ ${label}: yêu cầu bị từ chối (400): ${err.message}`)
        stopped = true
      } else if (err instanceof Anthropic.APIError) {
        log('enrich', `✗ ${label}: lỗi API ${err.status}: ${err.message}`)
      } else {
        log('enrich', `✗ ${label}: ${(err as Error).message}`)
      }
    }
  }

  let next = 0
  await Promise.all(
    Array.from({ length: Math.min(concurrency, jobs.length) }, async () => {
      while (next < jobs.length && !stopped) {
        const n = next++
        await runJob(jobs[n], n)
      }
    }),
  )

  const cost =
    ((total.input + total.cacheWrite * 1.25 + total.cacheRead * 0.1) * price.input + total.output * price.output) / 1e6
  if (stopped) console.log('\nĐã dừng sớm vì lỗi 400. Sửa nguyên nhân ở trên rồi chạy lại — các lô đã xong được giữ trong cache.')
  console.log(`\nXong: ${doneWords}/${words} mục, ${failedBatches} lô lỗi.`)
  console.log(
    `Token thực tế: vào ${total.input} (+cache ghi ${total.cacheWrite}, đọc ${total.cacheRead}), ra ${total.output} ≈ $${cost.toFixed(3)}`,
  )
  if (doneWords) {
    console.log(`Trung bình ≈ $${(cost / doneWords).toFixed(4)}/mục.`)
  }
  console.log('Bước tiếp theo: make data-validate')
}

await main()
