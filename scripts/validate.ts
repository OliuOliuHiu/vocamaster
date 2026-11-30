/**
 * Ghép dữ liệu chuẩn hóa + cache làm giàu → kiểm tra tự động → đóng gói cho app.
 *   data/report.md      báo cáo (thống kê, mục bị đánh dấu, trùng lặp)
 *   data/samples.md     20 mục ngẫu nhiên mỗi cấp để kiểm tra thủ công
 *   public/data/…       bộ dữ liệu app tải khi người dùng bật (bỏ qua bằng --no-package)
 *
 * Tùy chọn: --seed N (đổi bộ mẫu ngẫu nhiên)  --no-package
 *           --strict (kiểm tra cả mục chưa làm giàu, tức câu Tatoeba dự phòng)
 */
import { copyFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { writeFileSync } from 'node:fs'
import { pinyin } from 'pinyin-pro'
import {
  ENRICHED_DIR,
  NORMALIZED_DIR,
  PUBLIC_DATA_DIR,
  ensureDir,
  fileExists,
  log,
  parseArgs,
  readJson,
  seededRandom,
  writeJson,
} from './lib/common'
import { erhuaWords, matchesSourcePinyin, sentencePinyin, syllablesInSentence } from './lib/pinyin'
import type { EnrichCacheFile, EnrichedItem } from './enrich'
import {
  EN_LEVELS,
  ZH_LEVELS,
  WordEntrySchema,
  levelRank,
  type Example,
  type Language,
  type RawEntry,
  type TatoebaSentence,
  type WordEntry,
} from '../src/lib/data-schema'
import { containsEnglishWord, englishMatchPatterns, tokenizeEnglish } from '../src/lib/english'
import { containsChineseWord, countHanzi, normalizePinyin, segmentChinese } from '../src/lib/chinese'
import { MAX_LENGTH, sentenceLength } from '../src/lib/examples'

const ROOT = process.cwd()

/** Mã cờ → mô tả tiếng Việt (dùng cả trong app, trang "Xem lại dữ liệu"). */
export const FLAG_LABELS: Record<string, string> = {
  'missing-field': 'Thiếu trường bắt buộc',
  'keyword-missing': 'Câu ví dụ không chứa từ khóa',
  'too-long': 'Câu ví dụ quá dài',
  'above-level': 'Câu ví dụ dùng từ vượt cấp quá 1 bậc',
  'pinyin-mismatch': 'Pinyin của từ trong câu khác pinyin nguồn',
  'odd-chars': 'Có ký tự lạ',
  'duplicate-example': 'Hai câu ví dụ trùng nhau',
  'missing-translation': 'Câu ví dụ thiếu bản dịch tiếng Việt',
  'hanviet-mismatch': 'Số âm Hán Việt khác số chữ Hán',
}

const CJK = /[\p{Script=Han}　-〿＀-￯]/u
const BAD = /[�\u0000-\u0008\u000B-\u001F​-‏]/
const LATIN_IN_ZH = /[A-Za-z]{2,}/

interface Ctx {
  levelsEn: Record<string, number>
  levelsZh: Record<string, number>
  hskWords: Set<string>
  traditionalOnly: Set<string>
  /** Từ nhi hóa có trong danh sách HSK (xem erhuaWords) */
  erhua: Set<string>
}

function loadEnrichment(lang: Language): Map<string, Partial<EnrichedItem>> {
  const map = new Map<string, Partial<EnrichedItem>>()
  const dir = join(ENRICHED_DIR, lang)
  if (!fileExists(dir)) return map
  for (const level of readdirSync(dir)) {
    if (!statSync(join(dir, level)).isDirectory()) continue
    // File mới hơn ghi đè file cũ (sắp theo tên: batch-<timestamp>-n)
    for (const f of readdirSync(join(dir, level)).filter((f) => f.endsWith('.json')).sort()) {
      for (const it of readJson<EnrichCacheFile>(join(dir, level, f)).items) if (it.id) map.set(it.id, it)
    }
  }
  return map
}

/** Ví dụ dự phòng cho mục chưa làm giàu: lấy câu Tatoeba tốt nhất. */
function fallbackExamples(cands: TatoebaSentence[]): Example[] {
  return cands.slice(0, 2).map((c) => ({
    text: c.text,
    vi: c.vi ?? '',
    ...(c.en ? { en: c.en } : {}),
    source: 'tatoeba' as const,
    tatoebaId: c.id,
    ...(c.vi ? { viSource: 'tatoeba' as const } : {}),
  }))
}

/**
 * Câu ví dụ viết/rà bằng tay, thay hẳn câu của mục đó (data/overrides/examples.json).
 * Nằm ngoài cache làm giàu nên chạy lại enrich/validate không làm mất bản sửa.
 */
type ExampleOverrides = Record<string, (Pick<Example, 'text' | 'vi'> & Partial<Example>)[]>
/** Sửa tay trường gốc của mục từ (data/overrides/fields.json). Chỉ nhận các trường dưới đây; ID, cấp độ không đổi. */
const FIELD_KEYS = ['meaningVi', 'pinyin', 'pinyinNumeric', 'word', 'variants'] as const
type FieldOverride = Partial<Pick<WordEntry, (typeof FIELD_KEYS)[number]>>
function loadFieldOverrides(): Record<string, FieldOverride> {
  const file = join(ROOT, 'data/overrides/fields.json')
  if (!fileExists(file)) return {}
  const { _ghi_chu: _note, ...rest } = readJson<Record<string, Record<string, unknown>>>(file)
  for (const [id, f] of Object.entries(rest)) {
    const bad = Object.keys(f).filter((k) => !(FIELD_KEYS as readonly string[]).includes(k))
    if (bad.length) throw new Error(`data/overrides/fields.json: ${id} có trường không được phép sửa: ${bad.join(', ')}`)
  }
  return rest as Record<string, FieldOverride>
}

function loadExampleOverrides(): ExampleOverrides {
  const file = join(ROOT, 'data/overrides/examples.json')
  if (!fileExists(file)) return {}
  const { _ghi_chu: _note, ...rest } = readJson<Record<string, unknown>>(file)
  return rest as ExampleOverrides
}

export function merge(raw: RawEntry, item: Partial<EnrichedItem> | undefined, cands: TatoebaSentence[], manual: ExampleOverrides[string] | undefined, erhua: ReadonlySet<string>): WordEntry {
  const enriched = item !== undefined
  const { id: _id, examples, meaningEn, ...rest } = item ?? {}
  const entry: WordEntry = {
    ...raw,
    ...(enriched ? { ...rest, meaningViSource: 'ai' as const } : {}),
    // en: nghĩa tiếng Anh do AI viết; zh: giữ nghĩa CC-CEDICT từ nguồn
    meaningEn: raw.language === 'en' && meaningEn ? [meaningEn] : raw.meaningEn,
    // AI đôi khi trả câu rỗng → bỏ đi (kiểm tra bên dưới sẽ đánh dấu nếu thiếu câu)
    examples: enriched && examples ? examples.filter((e) => e.text?.trim()) : fallbackExamples(cands),
    enriched,
    flagged: false,
    flags: [],
  }
  if (raw.language === 'zh') {
    entry.examples = entry.examples.map((ex) => ({ ...ex, pinyin: sentencePinyin(ex.text, erhua) }))
  }
  // Pinyin viết tay (chữ đa âm mà pinyin-pro đọc sai) được giữ nguyên
  if (manual) entry.examples = manual.map((m) => ({ source: 'user' as const, viSource: 'user' as const, ...m, ...(raw.language === 'zh' ? { pinyin: m.pinyin ?? sentencePinyin(m.text, erhua) } : {}) }))
  if (raw.language === 'zh') {
    if (entry.relatedWords) entry.relatedWords = entry.relatedWords.map((r) => ({ ...r, pinyin: pinyin(r.word) }))
  }
  return entry
}

export function check(e: WordEntry, ctx: Ctx): { flags: string[]; details: string[] } {
  const flags = new Set<string>()
  const details: string[] = []
  const add = (flag: string, detail: string) => {
    flags.add(flag)
    details.push(detail)
  }
  const isEn = e.language === 'en'

  if (e.enriched) {
    if (!e.meaningVi?.trim()) add('missing-field', 'thiếu meaningVi')
    if (e.examples.length < 2) add('missing-field', `chỉ có ${e.examples.length} câu ví dụ`)
    if (isEn && !e.ipa?.trim()) add('missing-field', 'thiếu IPA')
    if (!isEn && !e.hanViet?.trim()) add('missing-field', 'thiếu Hán Việt')
    // Từ láy (爸爸) chỉ cần tách bộ thủ một lần cho mỗi chữ khác nhau
    const distinct = new Set([...e.word].filter((c) => countHanzi(c))).size
    if (!isEn && e.radicals && e.radicals.length !== [...e.word].length && e.radicals.length !== distinct)
      add('missing-field', `radicals có ${e.radicals.length} chữ, từ có ${[...e.word].length} chữ`)
    // 儿 nhi hóa (有劲儿) có thể ghi hoặc không ghi âm Hán Việt "nhi"
    const hv = e.hanViet?.trim().split(/\s+/).length
    if (!isEn && e.hanViet && hv !== countHanzi(e.word) && !(ctx.erhua.has(e.word) && hv === countHanzi(e.word) - 1))
      add('hanviet-mismatch', `"${e.hanViet}" cho ${e.word}`)
    for (const field of [e.meaningVi, e.usageNote]) {
      if (field && (BAD.test(field) || CJK.test(field) && isEn)) add('odd-chars', `ký tự lạ trong "${field}"`)
    }
  }

  const patterns = isEn ? [e.word, ...(e.variants ?? [])].flatMap((w) => englishMatchPatterns(w, e.pos)) : []
  const seen = new Set<string>()
  for (const ex of e.examples) {
    const t = ex.text
    const key = t.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '')
    if (seen.has(key)) add('duplicate-example', `trùng: "${t}"`)
    seen.add(key)

    const contains = isEn
      ? containsEnglishWord(tokenizeEnglish(t), patterns)
      : containsChineseWord(t, e.word, (tok) => ctx.hskWords.has(tok))
    if (!contains) add('keyword-missing', `"${t}"`)

    const len = sentenceLength(e.language, t)
    if (len > MAX_LENGTH[e.language]) add('too-long', `${len} ${isEn ? 'từ' : 'chữ'}: "${t}"`)

    const target = levelRank(e.level)
    const levels = isEn ? ctx.levelsEn : ctx.levelsZh
    const units = isEn ? tokenizeEnglish(t) : segmentChinese(t)
    const own = new Set(isEn ? patterns.flat() : [e.word])
    const hard = units.filter((u) => !own.has(u) && (levels[u] ?? 0) > target + 1)
    if (hard.length) add('above-level', `${hard.join(', ')} trong "${t}"`)

    if (BAD.test(t) || BAD.test(ex.vi)) add('odd-chars', `ký tự điều khiển/lỗi mã trong "${t}"`)
    if (isEn && CJK.test(t)) add('odd-chars', `chữ Hán trong câu tiếng Anh "${t}"`)
    if (!isEn && LATIN_IN_ZH.test(t)) add('odd-chars', `chữ Latin trong câu tiếng Trung "${t}"`)
    if (!isEn && [...t].some((c) => ctx.traditionalOnly.has(c))) add('odd-chars', `chữ phồn thể trong "${t}"`)
    if (e.enriched && !ex.vi.trim()) add('missing-translation', `"${t}"`)

    if (!isEn && e.pinyin && t.includes(e.word) && ex.pinyin && ex.pinyin !== sentencePinyin(t, ctx.erhua)) {
      // Pinyin đã sửa tay (khác bản tự sinh): kiểm tra trên đúng pinyin đang hiển thị
      // 一/不 đổi thanh khi nói (yí zài, bú shì): so sánh không phân biệt biến điệu này
      const unSandhi = (p: string) => normalizePinyin(p).replace(/5$/, '').replace(/y[íì]/g, 'yī').replace(/bú/g, 'bù')
      const readings = [e.pinyin, ...(e.altReadings ?? []).map((r) => r.pinyin)].map(unSandhi)
      if (!readings.some((r) => unSandhi(ex.pinyin!).includes(r)))
        add('pinyin-mismatch', `${e.pinyin} không có trong pinyin viết tay "${ex.pinyin}"`)
    } else if (!isEn && e.pinyin && t.includes(e.word)) {
      const got = syllablesInSentence(t, e.word, ctx.erhua)
      if (got.length && !got.some((g) => matchesSourcePinyin(e.pinyin!, g)))
        add('pinyin-mismatch', `${e.pinyin} ≠ ${got[0].join(' ')} trong "${t}"`)
    }
  }
  return { flags: [...flags], details }
}

function traditionalOnlyChars(cedict: [string, string, string, string][]): Set<string> {
  const simp = new Set<string>()
  const trad = new Set<string>()
  for (const [s, t] of cedict) {
    for (const c of s) simp.add(c)
    for (const c of t) trad.add(c)
  }
  return new Set([...trad].filter((c) => !simp.has(c)))
}

function formatEntry(e: WordEntry): string {
  const head =
    e.language === 'en'
      ? `**${e.word}** ${e.ipa ?? ''} _(${e.pos.join(', ')})_ — ${e.level}${e.senseNote ? ` · nghĩa: ${e.senseNote}` : ''}`
      : `**${e.word}** ${e.pinyin} ${e.hanViet ? `[${e.hanViet}]` : ''} _(${e.pos.join(', ')})_ — ${e.level}${e.oldHskLevel ? ` (HSK 2.0: ${e.oldHskLevel})` : ''}`
  const lines = [`- ${e.emoji ?? ''} ${head}  \`${e.id}\``]
  lines.push(`  - Nghĩa: ${e.meaningVi ?? '_(chưa làm giàu)_'} · EN: ${e.meaningEn.slice(0, 3).join('; ')}`)
  if (e.usageNote) lines.push(`  - Ghi chú: ${e.usageNote}`)
  if (e.radicals?.length)
    lines.push(`  - Bộ thủ: ${e.radicals.map((r) => `${r.char} (${r.hanViet}: ${r.meaningVi}) = ${r.parts.map((p) => `${p.part} ${p.meaningVi}`).join(' + ')}`).join('; ')}`)
  if (e.collocations?.length) lines.push(`  - Cụm từ: ${e.collocations.map((c) => `${c.text} (${c.vi})`).join(', ')}`)
  if (e.wordFamily?.length) lines.push(`  - Họ từ: ${e.wordFamily.join(', ')}`)
  if (e.relatedWords?.length) lines.push(`  - Từ liên quan: ${e.relatedWords.map((r) => `${r.word} ${r.pinyin ?? ''} (${r.meaningVi})`).join(', ')}`)
  for (const ex of e.examples) {
    const src = ex.source === 'tatoeba' ? `Tatoeba #${ex.tatoebaId}${ex.viSource === 'ai' ? ', dịch: AI' : ''}` : 'AI tạo'
    lines.push(`  - 💬 ${ex.text}${ex.pinyin ? ` _(${ex.pinyin})_` : ''} → ${ex.vi || `_(EN: ${ex.en ?? '—'})_`} \`${src}\``)
  }
  if (e.flags.length) lines.push(`  - ⚠️ ${e.flags.map((f) => FLAG_LABELS[f] ?? f).join('; ')}`)
  return lines.join('\n')
}

function deckFile(e: WordEntry): string {
  if (e.language === 'en') return `en/${e.level}.json`
  return (ZH_LEVELS as readonly string[]).includes(e.level) ? `zh/${e.level.toLowerCase()}.json` : 'zh/hsk-extra.json'
}

/** Ngữ cảnh kiểm tra (cấp độ từ, chữ phồn thể, từ nhi hóa), dùng chung với scripts/check-examples.ts. */
export function loadCtx(): { ctx: Ctx; zhRaw: RawEntry[] } {
  const cedict = readJson<[string, string, string, string][]>(join(NORMALIZED_DIR, 'cedict.json'))
  const zhRaw = readJson<RawEntry[]>(join(NORMALIZED_DIR, 'zh.json'))
  const ctx: Ctx = {
    levelsEn: readJson(join(NORMALIZED_DIR, 'levels-en.json')),
    levelsZh: readJson(join(NORMALIZED_DIR, 'levels-zh.json')),
    hskWords: new Set(Object.keys(readJson<Record<string, number>>(join(NORMALIZED_DIR, 'levels-zh.json')))),
    traditionalOnly: traditionalOnlyChars(cedict),
    erhua: erhuaWords(zhRaw),
  }
  return { ctx, zhRaw }
}

async function main() {
  const args = parseArgs()
  if (!fileExists(join(NORMALIZED_DIR, 'en.json'))) {
    console.error('Chưa có dữ liệu chuẩn hóa. Chạy: make data-normalize')
    process.exit(1)
  }
  const { ctx, zhRaw } = loadCtx()

  const overrides = loadExampleOverrides()
  const fields = loadFieldOverrides()
  const unknownOverride = new Set([...Object.keys(overrides), ...Object.keys(fields)])
  const all: WordEntry[] = []
  const detailsById = new Map<string, string[]>()
  for (const lang of ['en', 'zh'] as const) {
    const raws = lang === 'en' ? readJson<RawEntry[]>(join(NORMALIZED_DIR, 'en.json')) : zhRaw
    const enrichment = loadEnrichment(lang)
    const cands = readJson<Record<string, TatoebaSentence[]>>(join(NORMALIZED_DIR, `candidates-${lang}.json`))
    for (const source of raws) {
      const { meaningVi, ...rawFields } = fields[source.id] ?? {}
      const raw = { ...source, ...rawFields }
      const entry = merge(raw, enrichment.get(raw.id), cands[raw.id] ?? [], overrides[raw.id], ctx.erhua)
      unknownOverride.delete(raw.id)
      // Nghĩa do làm giàu ghi đè nghĩa gốc, nên sửa nghĩa áp dụng sau bước ghép
      if (meaningVi) entry.meaningVi = meaningVi
      const { flags, details } = check(entry, ctx)
      // Mục chưa làm giàu: chỉ đánh dấu lỗi của dữ liệu gốc, không tính câu Tatoeba dự phòng là "lỗi"
      entry.flags = entry.enriched || args.strict === true ? flags : []
      entry.flagged = entry.flags.length > 0
      if (entry.flagged) detailsById.set(entry.id, details)
      WordEntrySchema.parse(entry)
      all.push(entry)
    }
  }

  if (unknownOverride.size) throw new Error(`data/overrides (examples.json/fields.json) có ID không tồn tại: ${[...unknownOverride].join(', ')}`)

  // Trùng lặp: cùng ngôn ngữ + từ + loại từ + nghĩa
  const dupKey = new Map<string, string[]>()
  for (const e of all) {
    const k = `${e.language}|${e.word.toLowerCase()}|${e.pos.join(',')}|${e.senseNote ?? ''}|${e.pinyin ?? ''}`
    dupKey.set(k, [...(dupKey.get(k) ?? []), e.id])
  }
  const duplicates = [...dupKey.values()].filter((ids) => ids.length > 1)

  // ───── Báo cáo ─────
  const decks = [...EN_LEVELS.map((l) => ['en', l]), ...ZH_LEVELS.map((l) => ['zh', l]), ['zh', 'extra']] as const
  const inDeck = (lang: string, level: string) =>
    all.filter((e) => e.language === lang && (level === 'extra' ? !(ZH_LEVELS as readonly string[]).includes(e.level) && lang === 'zh' : e.level === level))
  const flagCodes = Object.keys(FLAG_LABELS)
  const r: string[] = []
  r.push(`# Báo cáo dữ liệu VocaMaster\n\n_Tạo lúc ${new Date().toISOString()}_\n`)
  r.push('## Tổng quan\n')
  r.push(`| Bộ | Số mục | Đã làm giàu | Bị đánh dấu | Câu Tatoeba | Câu AI |`)
  r.push(`|---|---:|---:|---:|---:|---:|`)
  for (const [lang, level] of decks) {
    const list = inDeck(lang, level)
    const exs = list.filter((e) => e.enriched).flatMap((e) => e.examples)
    r.push(
      `| ${lang.toUpperCase()} ${level === 'extra' ? 'HSK 2.0 ngoài HSK 3.0 cấp 1–4' : level} | ${list.length} | ${list.filter((e) => e.enriched).length} | ${list.filter((e) => e.flagged).length} | ${exs.filter((x) => x.source === 'tatoeba').length} | ${exs.filter((x) => x.source === 'ai').length} |`,
    )
  }
  r.push('\n## Mục bị đánh dấu theo loại\n')
  r.push('| Loại | Số mục |')
  r.push('|---|---:|')
  for (const code of flagCodes) r.push(`| ${FLAG_LABELS[code]} (\`${code}\`) | ${all.filter((e) => e.flags.includes(code)).length} |`)
  for (const code of flagCodes) {
    const list = all.filter((e) => e.flags.includes(code))
    if (!list.length) continue
    r.push(`\n### ${FLAG_LABELS[code]} (${list.length})\n`)
    // Liệt kê đủ: đây là danh sách cần người rà soát, cờ tự động chưa phải kết luận mục đó sai
    for (const e of list) {
      const d = (detailsById.get(e.id) ?? []).filter((x) => x).slice(0, 2).join(' · ')
      r.push(`- \`${e.id}\` ${e.word} (${e.level}): ${d}`)
    }
  }
  r.push(`\n## Mục trùng lặp (${duplicates.length})\n`)
  for (const ids of duplicates.slice(0, 100)) r.push(`- ${ids.join(', ')}`)
  const split = readJson<string[]>(join(NORMALIZED_DIR, 'zh-split-readings.json'))
  r.push(`\n## Từ tiếng Trung đa âm được tách thành mục riêng (${split.length})\n`)
  r.push(split.map((s) => `- ${s}`).join('\n'))
  writeFileSync(join(ROOT, 'data/report.md'), r.join('\n') + '\n')

  // ───── Mẫu ngẫu nhiên ─────
  const rand = seededRandom(Number(args.seed ?? 42))
  const s: string[] = [`# Mẫu kiểm tra thủ công (20 mục/cấp, seed ${args.seed ?? 42})\n`]
  s.push('Ưu tiên mục đã làm giàu; nếu cấp chưa có mục nào được làm giàu thì lấy dữ liệu gốc.\n')
  for (const [lang, level] of decks) {
    const list = inDeck(lang, level)
    const pool = list.some((e) => e.enriched) ? list.filter((e) => e.enriched) : list
    const picked = [...pool].sort(() => rand() - 0.5).slice(0, 20)
    s.push(`\n## ${lang.toUpperCase()} ${level === 'extra' ? 'HSK 2.0 bổ sung' : level} (${picked.length}/${list.length})\n`)
    s.push(picked.map(formatEntry).join('\n'))
  }
  writeFileSync(join(ROOT, 'data/samples.md'), s.join('\n') + '\n')

  // ───── Đóng gói ─────
  if (args['no-package'] !== true) {
    const files = new Map<string, WordEntry[]>()
    for (const e of all) files.set(deckFile(e), [...(files.get(deckFile(e)) ?? []), e])
    const manifest: { generatedAt: string; decks: object[]; extras: Record<string, string> } = {
      generatedAt: new Date().toISOString(),
      decks: [],
      extras: {
        cedict: 'zh/cedict.json',
        cvdict: 'zh/cvdict.json',
        tatoebaEn: 'tatoeba/en.json',
        tatoebaZh: 'tatoeba/zh.json',
      },
    }
    for (const [file, list] of files) {
      list.sort((a, b) => (a.frequencyRank ?? 1e9) - (b.frequencyRank ?? 1e9))
      writeJson(join(PUBLIC_DATA_DIR, file), list, false)
      manifest.decks.push({
        file,
        language: list[0].language,
        level: file.includes('extra') ? 'extra' : list[0].level,
        count: list.length,
        enriched: list.filter((e) => e.enriched).length,
        meaningVi: list.filter((e) => e.meaningVi).length,
      })
    }
    writeJson(join(PUBLIC_DATA_DIR, 'manifest.json'), manifest)
    ensureDir(join(PUBLIC_DATA_DIR, 'zh'))
    copyFileSync(join(NORMALIZED_DIR, 'cedict.json'), join(PUBLIC_DATA_DIR, 'zh/cedict.json'))
    copyFileSync(join(NORMALIZED_DIR, 'cvdict.json'), join(PUBLIC_DATA_DIR, 'zh/cvdict.json'))
    for (const lang of ['en', 'zh'] as const) {
      const sentences = readJson<TatoebaSentence[]>(join(NORMALIZED_DIR, `tatoeba-${lang}.json`)).filter(
        (t) => sentenceLength(lang, t.text) <= MAX_LENGTH[lang],
      )
      writeJson(join(PUBLIC_DATA_DIR, `tatoeba/${lang}.json`), sentences, false)
    }
    const size = (f: string) => `${(statSync(join(PUBLIC_DATA_DIR, f)).size / 1024 / 1024).toFixed(1)} MB`
    log('validate', `Đã đóng gói ${files.size} bộ vào public/data/ (cedict ${size('zh/cedict.json')}, tatoeba en ${size('tatoeba/en.json')}, zh ${size('tatoeba/zh.json')})`)
  }

  const enriched = all.filter((e) => e.enriched).length
  const flagged = all.filter((e) => e.flagged).length
  console.log(`\nTổng ${all.length} mục — đã làm giàu ${enriched}, bị đánh dấu ${flagged}, nhóm trùng ${duplicates.length}.`)
  console.log('Xem: data/report.md và data/samples.md')
}

// Chỉ chạy khi gọi trực tiếp (file này còn được import bởi check-examples.ts)
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main()
