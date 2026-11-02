/**
 * Làm giàu dữ liệu bằng Claude API → data/enriched/{lang}/{level}/batch-*.json
 *
 *   make data-enrich ARGS="--lang en --limit 30"      chạy thử 30 từ tiếng Anh phổ biến nhất
 *   make data-enrich ARGS="--lang zh --level HSK1"    cả cấp HSK1
 *   make data-enrich ARGS="--yes"                     mọi mục chưa làm giàu, không hỏi lại
 *   make data-enrich ARGS="--batch-api --yes"         gửi qua Message Batches API (rẻ 50%, chờ ≤ 24 giờ)
 *   make data-enrich ARGS="--collect"                 lấy kết quả các batch đã gửi (chạy lại nếu bị ngắt)
 *
 * Tùy chọn: --lang en|zh  --level <cấp>  --limit N  --batch 25 (số từ mỗi lô)  --concurrency 3
 *           --effort low|medium|high  --model <id>  --yes  --batch-api  --collect
 * Chạy lại được: mục đã có trong cache sẽ được bỏ qua.
 */
import { readdirSync } from 'node:fs'
import { join } from 'node:path'
import { createInterface } from 'node:readline/promises'
import Anthropic from '@anthropic-ai/sdk'
import { betaZodOutputFormat } from '@anthropic-ai/sdk/helpers/beta/zod'
import { zodOutputFormat } from '@anthropic-ai/sdk/helpers/zod'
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

/** Chủ đề để dạng chuỗi tự do (AI đôi khi trả chủ đề ngoài danh sách); quy về danh sách khi lưu. */
const LooseTopic = z.string()
const toTopic = (t: string): z.infer<typeof TopicSchema> => ((TOPICS as readonly string[]).includes(t) ? (t as z.infer<typeof TopicSchema>) : 'abstract')

const EnItem = z.object({
  id: z.string(),
  meaningVi: z.string(),
  meaningEn: z.string(),
  ipa: z.string(),
  usageNote: z.string(),
  emoji: z.string(),
  isAbstract: z.boolean(),
  topic: LooseTopic,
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
  topic: LooseTopic,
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
export type EnrichedItem = Omit<z.infer<typeof EnItem> & z.infer<typeof ZhItem>, 'examples' | 'id' | 'topic'> & {
  id: string
  topic: z.infer<typeof TopicSchema>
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

// ───────────────────────────── Message Batches API ─────────────────────────────

const BATCH_DIR = join(ENRICHED_DIR, '_batches')

interface BatchJob {
  lang: Language
  level: string
  ids: string[]
}
interface BatchState {
  id: string
  model: string
  createdAt: string
  collected: boolean
  jobs: Record<string, BatchJob>
}

function batchStates(): BatchState[] {
  if (!fileExists(BATCH_DIR)) return []
  return readdirSync(BATCH_DIR)
    .filter((f) => f.endsWith('.json'))
    .map((f) => readJson<BatchState>(join(BATCH_DIR, f)))
}

/** Mục đang chờ trong batch chưa lấy kết quả — không gửi lại. */
function pendingIds(lang: Language): Set<string> {
  const ids = new Set<string>()
  for (const st of batchStates()) {
    if (st.collected) continue
    for (const j of Object.values(st.jobs)) if (j.lang === lang) j.ids.forEach((id) => ids.add(id))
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

type JobItem = z.infer<typeof EnItem> | z.infer<typeof ZhItem>
type Usage = EnrichCacheFile['usage']

/** Ghi kết quả một lô vào cache. Trả về số mục đã lưu và số mục thiếu. */
function saveJobResult(
  job: { lang: Language; level: string; ids: string[] },
  parsedItems: JobItem[],
  candidates: Record<string, TatoebaSentence[]>,
  usage: Usage,
  model: string,
  tag: string,
) {
  const wanted = new Set(job.ids)
  const items: Partial<EnrichedItem>[] = []
  for (const it of parsedItems) {
    if (!wanted.has(it.id)) continue
    wanted.delete(it.id)
    items.push({ ...it, topic: toTopic(it.topic), examples: resolveExamples(it.examples, candidates[it.id] ?? []) })
  }
  const file: EnrichCacheFile = { model, createdAt: new Date().toISOString(), usage, items }
  writeJson(join(ENRICHED_DIR, job.lang, job.level, `batch-${Date.now()}-${tag}.json`), file)
  return { saved: items.length, missing: wanted.size }
}

/** Lấy kết quả các batch đã gửi; wait = chờ tới khi xong (kiểm tra mỗi phút). */
async function collectBatches(client: Anthropic, opts: { wait: boolean }) {
  const pending = batchStates().filter((s) => !s.collected)
  if (!pending.length) {
    console.log('Không có batch nào đang chờ lấy kết quả.')
    return
  }
  const candidatesByLang: Partial<Record<Language, Record<string, TatoebaSentence[]>>> = {}
  const cands = (lang: Language): Record<string, TatoebaSentence[]> =>
    (candidatesByLang[lang] ??= readJson<Record<string, TatoebaSentence[]>>(join(NORMALIZED_DIR, `candidates-${lang}.json`)))
  let totalSaved = 0
  let totalCost = 0
  for (const st of pending) {
    let batch = await client.messages.batches.retrieve(st.id)
    while (batch.processing_status !== 'ended') {
      const c = batch.request_counts
      log('enrich', `Batch ${st.id}: ${batch.processing_status} — xong ${c.succeeded + c.errored + c.expired + c.canceled}/${Object.keys(st.jobs).length} lô`)
      if (!opts.wait) {
        console.log('Chưa xong. Chạy lại sau: make data-enrich ARGS="--collect"')
        return
      }
      await new Promise((r) => setTimeout(r, 60_000))
      batch = await client.messages.batches.retrieve(st.id)
    }
    const price = PRICE_PER_MTOK[st.model] ?? PRICE_PER_MTOK['claude-sonnet-5-5']
    let saved = 0
    let failed = 0
    for await (const res of await client.messages.batches.results(st.id)) {
      const job = st.jobs[res.custom_id]
      if (!job) continue
      if (res.result.type !== 'succeeded') {
        failed++
        log('enrich', `✗ ${res.custom_id}: ${res.result.type} — các mục này sẽ được gửi lại lần chạy sau`)
        continue
      }
      const msg = res.result.message
      const u = msg.usage
      const usage = { input: u.input_tokens, output: u.output_tokens, cacheRead: u.cache_read_input_tokens ?? 0, cacheWrite: u.cache_creation_input_tokens ?? 0 }
      // Batch API giảm 50% mọi loại token
      totalCost += (((usage.input + usage.cacheWrite * 1.25 + usage.cacheRead * 0.1) * price.input + usage.output * price.output) / 1e6) * 0.5
      const text = msg.content.find((b) => b.type === 'text')
      const schema = job.lang === 'en' ? EnBatch : ZhBatch
      let parsed: z.infer<typeof schema> | null = null
      if (msg.stop_reason === 'end_turn' && text?.type === 'text') {
        try {
          const r = schema.safeParse(JSON.parse(text.text))
          if (r.success) parsed = r.data
        } catch {
          /* JSON hỏng → coi như lỗi lô */
        }
      }
      if (!parsed) {
        failed++
        log('enrich', `✗ ${res.custom_id}: dừng do ${msg.stop_reason} hoặc JSON không hợp lệ — sẽ gửi lại lần sau`)
        continue
      }
      const r = saveJobResult(job, parsed.items as JobItem[], cands(job.lang), usage, st.model, res.custom_id)
      saved += r.saved
    }
    writeJson(join(BATCH_DIR, `${st.id}.json`), { ...st, collected: true })
    totalSaved += saved
    log('enrich', `✓ Batch ${st.id}: lưu ${saved} mục, ${failed} lô lỗi`)
  }
  console.log(`\nĐã lấy kết quả: ${totalSaved} mục ≈ $${totalCost.toFixed(2)} (giá Batch API).`)
  console.log('Lô lỗi (nếu có): chạy lại make data-enrich để gửi lại. Bước tiếp theo: make data-validate')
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

  if (args.collect === true) {
    await collectBatches(new Anthropic(), { wait: true })
    return
  }
  const useBatchApi = args['batch-api'] === true

  // Gom việc cần làm theo ngôn ngữ, ưu tiên cấp thấp và từ phổ biến
  const jobs: { lang: Language; level: string; entries: RawEntry[] }[] = []
  const candidatesByLang = {} as Record<Language, Record<string, TatoebaSentence[]>>
  for (const lang of langs) {
    candidatesByLang[lang] = readJson(join(NORMALIZED_DIR, `candidates-${lang}.json`))
    const done = new Set([...cachedIds(lang), ...pendingIds(lang)])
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
  const estCost = ((estIn * price.input + estOut * price.output) / 1e6) * (useBatchApi ? 0.5 : 1)
  console.log(`\nModel: ${model} (effort ${effort})${useBatchApi ? ' — Message Batches API: giảm 50%, thường xong trong 1 giờ, tối đa 24 giờ' : ''}`)
  for (const lang of langs) {
    const n = jobs.filter((j) => j.lang === lang)
    if (n.length) console.log(`  ${lang}: ${n.reduce((s, j) => s + j.entries.length, 0)} mục → ${n.length} lô`)
  }
  console.log(`Tổng: ${words} mục, ${jobs.length} ${useBatchApi ? 'request trong 1 batch' : `lần gọi API (song song ${concurrency})`}`)
  console.log(`Ước tính: ~${(estIn / 1e3).toFixed(0)}K token vào, ~${(estOut / 1e3).toFixed(0)}K token ra ≈ $${estCost.toFixed(2)} (ước lượng thô)\n`)

  if (args.yes !== true && !(await confirm('Tiếp tục? (y/N) '))) {
    console.log('Đã hủy. (Thêm --yes để bỏ qua bước xác nhận.)')
    return
  }

  const client = new Anthropic()

  if (useBatchApi) {
    // Batch API không nhận tham số fallbacks → gửi request thường
    const state: BatchState = { id: '', model, createdAt: new Date().toISOString(), collected: false, jobs: {} }
    const requests = jobs.map((job, n) => {
      const customId = `${job.lang}-${job.level}-${n}`
      state.jobs[customId] = { lang: job.lang, level: job.level, ids: job.entries.map((e) => e.id) }
      const candidates = candidatesByLang[job.lang]
      return {
        custom_id: customId,
        params: {
          model,
          max_tokens: 32000,
          output_config: { effort, format: zodOutputFormat(job.lang === 'en' ? EnBatch : ZhBatch) },
          system: [{ type: 'text' as const, text: job.lang === 'en' ? EN_PROMPT : ZH_PROMPT, cache_control: { type: 'ephemeral' as const } }],
          messages: [{ role: 'user' as const, content: JSON.stringify(job.entries.map((e) => batchInput(e, candidates[e.id] ?? []))) }],
        },
      }
    })
    try {
      const batch = await client.messages.batches.create({ requests })
      state.id = batch.id
      writeJson(join(BATCH_DIR, `${batch.id}.json`), state)
      log('enrich', `Đã gửi batch ${batch.id} (${requests.length} request). Trạng thái lưu ở data/enriched/_batches/.`)
    } catch (err) {
      if (err instanceof Anthropic.AuthenticationError) console.error('API key không hợp lệ. Kiểm tra ANTHROPIC_API_KEY trong .env.')
      else if (err instanceof Anthropic.APIError) console.error(`Không gửi được batch (HTTP ${err.status}): ${err.message}`)
      else console.error(`Không gửi được batch: ${(err as Error).message}`)
      process.exit(1)
    }
    console.log('Đang chờ kết quả (kiểm tra mỗi phút). Có thể Ctrl+C — sau đó chạy: make data-enrich ARGS="--collect"')
    await collectBatches(client, { wait: true })
    return
  }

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
      const r = saveJobResult(
        { lang: job.lang, level: job.level, ids: job.entries.map((e) => e.id) },
        response.parsed_output.items as JobItem[],
        candidates,
        usage,
        model,
        String(n),
      )
      doneWords += r.saved
      const missing = r.missing ? ` (thiếu ${r.missing} mục, sẽ chạy lại lần sau)` : ''
      log('enrich', `✓ ${label}: ${r.saved} mục${missing}`)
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
