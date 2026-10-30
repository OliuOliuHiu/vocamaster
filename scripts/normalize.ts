/**
 * Chuẩn hóa dữ liệu gốc (data/raw) → data/normalized/
 *   en.json, zh.json                   mục từ theo schema chung (RawEntry)
 *   tatoeba-en.json, tatoeba-zh.json   cặp câu eng–vie, cmn–vie/eng đã lọc
 *   candidates-en.json, candidates-zh.json   ≤5 câu Tatoeba tốt nhất cho mỗi mục
 *   levels-en.json, levels-zh.json     tra cấp độ của từ (kiểm tra câu ví dụ)
 *   cedict.json                        CC-CEDICT gọn để tra offline
 */
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { parse as parseCsv } from 'csv-parse/sync'
import { pinyin } from 'pinyin-pro'
import { NORMALIZED_DIR, RAW_DIR, ROOT as ROOT_DIR, log, readLines, writeJson } from './lib/common'
import { matchesSourcePinyin, readingsInSentence, syllablesInSentence } from './lib/pinyin'
import { shortViMeaning } from '../src/lib/cvdict'
import { RawEntrySchema, levelRank, type Level, type RawEntry, type TatoebaSentence } from '../src/lib/data-schema'
import { englishWordForms, tokenizeEnglish } from '../src/lib/english'
import { normalizePinyin } from '../src/lib/chinese'
import { buildSentenceIndex, findSentencesWithWord, rankExamples, type SentenceIndex } from '../src/lib/examples'

const raw = (f: string) => join(RAW_DIR, f)
const out = (f: string) => join(NORMALIZED_DIR, f)

// ───────────────────────────── Tatoeba ─────────────────────────────

async function readLinks(file: string): Promise<Map<number, number[]>> {
  const map = new Map<number, number[]>()
  for await (const line of readLines(raw(file))) {
    const [a, b] = line.split('\t').map(Number)
    if (!a || !b) continue
    const list = map.get(a)
    if (list) list.push(b)
    else map.set(a, [b])
  }
  return map
}

async function readSentences(file: string, keep?: (id: number) => boolean): Promise<Map<number, string>> {
  const map = new Map<number, string>()
  for await (const line of readLines(raw(file))) {
    const [id, , text] = line.split('\t')
    const n = Number(id)
    if (text && (!keep || keep(n))) map.set(n, text.trim())
  }
  return map
}

/** Chữ chỉ có ở dạng phồn thể (theo CC-CEDICT) — dùng để bỏ câu Tatoeba viết phồn thể. */
async function traditionalOnlyChars(): Promise<Set<string>> {
  const simp = new Set<string>()
  const trad = new Set<string>()
  for await (const line of readLines(raw('cedict.txt.gz'))) {
    if (line.startsWith('#')) continue
    const [t, s] = line.split(' ', 2)
    if (!t || !s) continue
    for (const c of s) simp.add(c)
    for (const c of t) trad.add(c)
  }
  return new Set([...trad].filter((c) => !simp.has(c)))
}

interface TatoebaData {
  en: TatoebaSentence[]
  zh: TatoebaSentence[]
  enTokenCounts: Map<string, number>
}

async function loadTatoeba(): Promise<TatoebaData> {
  log('normalize', 'Đọc Tatoeba…')
  const vieEng = await readLinks('vie-eng_links.tsv.bz2') // vie → eng
  const cmnVie = await readLinks('cmn-vie_links.tsv.bz2') // cmn → vie
  const cmnEng = await readLinks('cmn-eng_links.tsv.bz2') // cmn → eng
  const vie = await readSentences('vie_sentences.tsv.bz2')
  const cmn = await readSentences('cmn_sentences.tsv.bz2')

  const engToVie = new Map<number, number>()
  for (const [v, engs] of vieEng) for (const e of engs) if (!engToVie.has(e)) engToVie.set(e, v)
  const neededEng = new Set<number>([...engToVie.keys()])
  for (const engs of cmnEng.values()) for (const e of engs) neededEng.add(e)

  // Một lượt qua ~2 triệu câu tiếng Anh: đếm tần suất token + giữ câu cần dùng
  const enTokenCounts = new Map<string, number>()
  const eng = new Map<number, string>()
  for await (const line of readLines(raw('eng_sentences.tsv.bz2'))) {
    const [idStr, , text] = line.split('\t')
    if (!text) continue
    for (const t of tokenizeEnglish(text)) enTokenCounts.set(t, (enTokenCounts.get(t) ?? 0) + 1)
    const id = Number(idStr)
    if (neededEng.has(id)) eng.set(id, text.trim())
  }

  const en: TatoebaSentence[] = []
  for (const [engId, vieId] of engToVie) {
    const text = eng.get(engId)
    const vi = vie.get(vieId)
    if (text && vi) en.push({ id: engId, text, vi })
  }
  en.sort((a, b) => a.id - b.id)

  const traditionalOnly = await traditionalOnlyChars()
  const zh: TatoebaSentence[] = []
  for (const [id, text] of cmn) {
    if ([...text].some((c) => traditionalOnly.has(c))) continue
    const vi = cmnVie.get(id)?.map((v) => vie.get(v)).find(Boolean)
    const enText = cmnEng.get(id)?.map((e) => eng.get(e)).find(Boolean)
    if (vi || enText) zh.push({ id, text, ...(vi ? { vi } : {}), ...(enText ? { en: enText } : {}) })
  }
  zh.sort((a, b) => a.id - b.id)

  log('normalize', `Tatoeba: ${en.length} cặp eng–vie, ${zh.length} câu cmn (có vi: ${zh.filter((s) => s.vi).length})`)
  return { en, zh, enTokenCounts }
}

// ───────────────────────────── Tiếng Anh ─────────────────────────────

interface CsvRow {
  headword: string
  pos: string
  CEFR: string
  notes?: string
}

const POS_ABBR: Record<string, string> = {
  noun: 'n', verb: 'v', 'be-verb': 'v', 'do-verb': 'v', 'have-verb': 'v', vern: 'v',
  adjective: 'adj', adverb: 'adv', preposition: 'prep', conjunction: 'conj', pronoun: 'pron',
  determiner: 'det', 'modal auxiliary': 'modal', interjection: 'interj', number: 'num',
  'infinitive-to': 'part',
}
const POS_FIX: Record<string, string> = { vern: 'verb' }

function slug(word: string): string {
  return word
    .toLowerCase()
    .replace(/['’.]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

function readCsv(file: string): CsvRow[] {
  return parseCsv(readFileSync(raw(file), 'utf8'), { columns: true, skip_empty_lines: true, trim: true }) as CsvRow[]
}

function splitVariants(headword: string): string[] {
  const parts = headword.split('/').map((s) => s.trim()).filter(Boolean)
  // Bỏ biến thể chỉ khác chữ hoa/thường (a.m./A.M./am/AM → a.m., am)
  const seen = new Set<string>()
  return parts.filter((p) => {
    const k = p.toLowerCase()
    if (seen.has(k)) return false
    seen.add(k)
    return true
  })
}

function buildEnglish(tatoeba: TatoebaData) {
  const cefrj = readCsv('cefrj-vocabulary-profile-1.5.csv')
  const octanove = readCsv('octanove-vocabulary-profile-c1c2-1.0.csv')

  // Bảng tra cấp độ cho mọi dạng từ (A1–C2), lấy cấp thấp nhất;
  // formOwners: dạng từ → các headword sinh ra nó kèm cấp thấp nhất (found ← find A1, found B2)
  const levelOf: Record<string, number> = {}
  const formOwners = new Map<string, Map<string, number>>()
  for (const row of [...cefrj, ...octanove]) {
    const rank = levelRank(row.CEFR)
    for (const v of splitVariants(row.headword)) {
      const tokens = tokenizeEnglish(v)
      if (tokens.length !== 1) continue
      for (const f of englishWordForms(tokens[0], [POS_FIX[row.pos] ?? row.pos])) {
        if (!(f in levelOf) || levelOf[f] > rank) levelOf[f] = rank
        const owners = formOwners.get(f) ?? new Map<string, number>()
        owners.set(tokens[0], Math.min(owners.get(tokens[0]) ?? 99, rank))
        formOwners.set(f, owners)
      }
    }
  }

  const rows = [
    ...cefrj.filter((r) => ['A2', 'B1', 'B2'].includes(r.CEFR)).map((r) => ({ ...r, src: 'cefrj' as const })),
    ...octanove.filter((r) => r.CEFR === 'C1').map((r) => ({ ...r, src: 'octanove' as const })),
  ]
  // Từ đã có ở A1 (không học lại) hoặc ở cấp thấp hơn cùng loại từ
  const lowerKeys = new Map<string, number>()
  for (const r of cefrj) {
    const key = `${splitVariants(r.headword)[0].toLowerCase()}|${POS_FIX[r.pos] ?? r.pos}`
    const rank = levelRank(r.CEFR)
    if (!lowerKeys.has(key) || lowerKeys.get(key)! > rank) lowerKeys.set(key, rank)
  }

  const entries: RawEntry[] = []
  const usedIds = new Set<string>()
  const seenSense = new Set<string>()
  let skipped = 0
  for (const r of rows) {
    const pos = POS_FIX[r.pos] ?? r.pos
    if (!pos) {
      skipped++
      continue
    }
    const [word, ...variants] = splitVariants(r.headword)
    const key = `${word.toLowerCase()}|${pos}`
    const note = r.notes?.trim() || undefined
    // Octanove C1 trùng từ+loại từ đã có ở CEFR-J: chỉ giữ nếu là nghĩa khác (có ghi chú)
    if (r.src === 'octanove' && lowerKeys.has(key) && !note) {
      skipped++
      continue
    }
    if (r.src === 'cefrj' && lowerKeys.get(key)! < levelRank(r.CEFR)) {
      skipped++
      continue
    }
    const senseKey = `${key}|${note ?? ''}`
    if (seenSense.has(senseKey)) {
      skipped++
      continue
    }
    seenSense.add(senseKey)

    const base = `en-${slug(word)}-${POS_ABBR[pos] ?? slug(pos)}`
    let id = base
    for (let n = 2; usedIds.has(id); n++) id = `${base}-${n}`
    usedIds.add(id)

    entries.push({
      id,
      language: 'en',
      word,
      ...(variants.length ? { variants } : {}),
      level: r.CEFR as Level,
      pos: [pos],
      ...(note ? { senseNote: note } : {}),
      meaningEn: [],
    })
  }

  // Cấp thấp nhất của mỗi từ (mọi loại từ, kể cả A1)
  const primaryLevel = new Map<string, number>()
  for (const r of cefrj) {
    const w = splitVariants(r.headword)[0].toLowerCase()
    primaryLevel.set(w, Math.min(primaryLevel.get(w) ?? 99, levelRank(r.CEFR)))
  }
  for (const e of entries) {
    const w = e.word.toLowerCase()
    if (!primaryLevel.has(w)) primaryLevel.set(w, levelRank(e.level))
  }

  // Tần suất: tổng số lần xuất hiện các dạng từ trong ~2 triệu câu Tatoeba tiếng Anh
  const freq = new Map<string, number>()
  for (const e of entries) {
    const tokens = tokenizeEnglish(e.word)
    const rank = levelRank(e.level)
    // Bỏ dạng từ thuộc về một headword khác ở cấp thấp hơn (found → find)
    const ownForm = (f: string) =>
      [...(formOwners.get(f)?.entries() ?? [])].every(([w, r]) => w === tokens[0] || r >= rank)
    const count =
      tokens.length === 1
        ? englishWordForms(tokens[0], e.pos)
            .filter(ownForm)
            .reduce((s, f) => s + (tatoeba.enTokenCounts.get(f) ?? 0), 0)
        : Math.min(...tokens.map((t) => tatoeba.enTokenCounts.get(t) ?? 0)) / 10
    // Loại từ/nghĩa phụ (want n. B2 khi đã có want v. A1, cast v. "hire actors") và từ viết tắt (IT)
    // dùng chung token với nghĩa phổ biến nên giảm mạnh để không bị xếp quá cao
    const word = e.word.toLowerCase()
    const isSecondary = e.senseNote !== undefined || primaryLevel.get(word)! < levelRank(e.level)
    const isAcronym = e.word.length > 1 && e.word === e.word.toUpperCase() && /[A-Z]/.test(e.word)
    freq.set(e.id, count * (isSecondary ? 0.005 : 1) * (isAcronym ? 0.01 : 1))
  }
  ;[...entries]
    .sort((a, b) => freq.get(b.id)! - freq.get(a.id)!)
    .forEach((e, i) => (e.frequencyRank = i + 1))

  log('normalize', `Tiếng Anh: ${entries.length} mục (bỏ ${skipped} dòng trùng/thiếu loại từ)`)
  return { entries, levelOf }
}

// ───────────────────────────── CVDICT (Trung–Việt) ─────────────────────────────

/** Khóa tra: chữ giản thể + pinyin số không khoảng trắng, chữ thường (jing1yan4). */
export function cvKey(simplified: string, numeric: string) {
  return `${simplified}|${numeric.toLowerCase().replace(/u:/g, 'v').replace(/ü/g, 'v').replace(/\s+/g, '')}`
}

async function loadCvdict(): Promise<Map<string, string[]>> {
  const map = new Map<string, string[]>()
  const re = /^(\S+) (\S+) \[([^\]]*)\] \/(.*)\/$/
  for await (const line of readLines(raw('CVDICT.u8'))) {
    if (line.startsWith('#')) continue
    const m = re.exec(line)
    if (!m) continue
    const [, , simp, py, defs] = m
    const key = cvKey(simp, py)
    // Chữ hoa = tên riêng; nếu đã có mục chữ thường cùng âm thì giữ mục chữ thường trước
    const list = defs.split('/').filter(Boolean)
    const existing = map.get(key)
    if (!existing) map.set(key, list)
    else if (/^[A-Z]/.test(py)) existing.push(...list)
    else map.set(key, [...list, ...existing])
  }
  log('normalize', `CVDICT: ${map.size} mục`)
  return map
}

// ───────────────────────────── Tiếng Trung ─────────────────────────────

interface HskForm {
  traditional: string
  transcriptions: { pinyin: string; numeric: string }
  meanings: string[]
}
interface HskWord {
  simplified: string
  radical?: string
  level: string[]
  frequency?: number
  pos?: string[]
  forms: HskForm[]
}

const NEW_LEVEL: Record<string, Level> = {
  'new-1': 'HSK1', 'new-2': 'HSK2', 'new-3': 'HSK3', 'new-4': 'HSK4',
  'new-5': 'HSK5', 'new-6': 'HSK6', 'new-7': 'HSK7-9',
}

function isSurnameOnly(f: HskForm): boolean {
  return f.meanings.length > 0 && f.meanings.every((m) => /^(surname|old variant|variant of|used in)/i.test(m))
}

function buildChinese(tatoebaIndex: SentenceIndex, cvdict: Map<string, string[]>) {
  const hsk = JSON.parse(readFileSync(raw('complete-hsk.json'), 'utf8')) as HskWord[]
  // Nghĩa viết tay cho từ không có trong CVDICT
  const manualVi = JSON.parse(readFileSync(join(ROOT_DIR, 'data/overrides/zh-meaning-vi.json'), 'utf8')) as Record<string, string>

  // Bảng tra cấp HSK 3.0 của mọi từ (kiểm tra câu ví dụ)
  const levelOf: Record<string, number> = {}
  for (const w of hsk) {
    const ranks = w.level.filter((l) => l in NEW_LEVEL).map((l) => levelRank(NEW_LEVEL[l]))
    const old = w.level.filter((l) => l.startsWith('old-')).map((l) => Number(l.slice(4)))
    const rank = ranks.length ? Math.min(...ranks) : old.length ? Math.min(...old) : undefined
    if (rank !== undefined) levelOf[w.simplified] = rank
  }

  const entries: RawEntry[] = []
  const splitReport: string[] = []
  let oldOnly = 0
  let cvHits = 0
  for (const w of hsk) {
    const newLevels = w.level.filter((l) => /^new-[1-4]$/.test(l))
    const oldLevels = w.level.filter((l) => /^old-[1-4]$/.test(l)).map((l) => Number(l.slice(4)))
    if (!newLevels.length && !oldLevels.length) continue
    const allOld = w.level.filter((l) => l.startsWith('old-')).map((l) => Number(l.slice(4)))
    const levelKey = w.level.filter((l) => l in NEW_LEVEL).sort()[0]
    if (!levelKey) {
      oldOnly++
      continue // không có trong HSK 3.0 — không xếp được cấp
    }
    const level = NEW_LEVEL[levelKey]

    // Gộp các form trùng âm đọc; bỏ âm đọc chỉ dùng làm họ/biến thể nếu còn âm khác
    // (dạng viết hoa thường là họ/tên riêng: 乐 Lè, 应 Yīng → ưu tiên dạng chữ thường)
    const byPinyin = new Map<string, HskForm & { meaningsAll: string[] }>()
    const isLower = (f: HskForm) => f.transcriptions.pinyin === f.transcriptions.pinyin.toLowerCase()
    for (const f of [...w.forms].sort((a, b) => Number(isLower(b)) - Number(isLower(a)))) {
      const key = normalizePinyin(f.transcriptions.pinyin)
      const meanings = f.meanings.filter((m) => !/^surname /i.test(m))
      const ex = byPinyin.get(key)
      if (ex) ex.meaningsAll.push(...meanings.filter((m) => !ex.meaningsAll.includes(m)))
      else byPinyin.set(key, { ...f, meaningsAll: meanings.length ? meanings : f.meanings })
    }
    let forms = [...byPinyin.values()]
    const nonSurname = forms.filter((f) => isLower(f) && !isSurnameOnly({ ...f, meanings: f.meaningsAll }))
    if (nonSurname.length) forms = nonSurname

    // Chọn âm chính theo cách đọc trong câu Tatoeba thật (pinyin-pro theo ngữ cảnh)
    const votes = new Map<string, number>()
    if (forms.length > 1) {
      for (const s of findSentencesWithWord(tatoebaIndex, w.simplified).slice(0, 300)) {
        for (const r of readingsInSentence(s.text, w.simplified)) votes.set(r, (votes.get(r) ?? 0) + 1)
      }
      const fallback = normalizePinyin(pinyin(w.simplified, { toneSandhi: false }))
      const score = (f: HskForm) => {
        const k = normalizePinyin(f.transcriptions.pinyin)
        return (votes.get(k) ?? 0) * 10 + (k === fallback ? 1 : 0)
      }
      forms = [...forms].sort((a, b) => score(b) - score(a))
    }
    const totalVotes = [...votes.values()].reduce((a, b) => a + b, 0)
    const [main, ...others] = forms
    // Âm phụ đủ phổ biến (≥3 lần và ≥15% số câu) thành mục riêng; còn lại là altReadings
    const separate = others.filter((f) => {
      const v = votes.get(normalizePinyin(f.transcriptions.pinyin)) ?? 0
      return v >= 3 && v / totalVotes >= 0.15
    })
    const alt = others.filter((f) => !separate.includes(f))

    const common = {
      language: 'zh' as const,
      word: w.simplified,
      level,
      ...(allOld.length ? { oldHskLevel: Math.min(...allOld) } : {}),
      pos: w.pos ?? [],
      ...(w.radical ? { radical: w.radical } : {}),
      ...(w.frequency ? { frequencyRank: w.frequency } : {}),
    }
    const viOf = (f: (typeof forms)[number]) => {
      const numeric = f.transcriptions.numeric
      const lookup = (simp: string, num: string) => {
        const defs = cvdict.get(cvKey(simp, num))
        return defs ? shortViMeaning(defs) : undefined
      }
      let vi = lookup(w.simplified, numeric)
      // Từ có 儿 (一点儿, 好玩儿): CVDICT chỉ ghi "biến thể 儿化 của…" → tra từ gốc
      if (!vi && w.simplified.endsWith('儿') && w.simplified.length > 1) {
        vi = lookup(w.simplified.slice(0, -1), numeric.replace(/\s*\S+$/, ''))
      }
      // Khớp theo pinyin không dấu thanh (khác biệt thanh nhẹ giữa hai nguồn)
      if (!vi) {
        const toneless = cvKey(w.simplified, numeric).replace(/[0-9]/g, '')
        for (const [k, defs] of cvdict) {
          if (k.startsWith(`${w.simplified}|`) && k.replace(/[0-9]/g, '') === toneless && (vi = shortViMeaning(defs))) break
        }
      }
      return vi
    }
    const reading = (f: (typeof forms)[number]) => {
      const cv = viOf(f)
      const manual = cv ? undefined : manualVi[w.simplified]
      if (cv) cvHits++
      return {
        pinyin: f.transcriptions.pinyin,
        pinyinNumeric: f.transcriptions.numeric,
        ...(f.traditional !== w.simplified ? { traditional: f.traditional } : {}),
        meaningEn: f.meaningsAll,
        ...(cv ? { meaningVi: cv, meaningViSource: 'cvdict' as const } : {}),
        ...(manual ? { meaningVi: manual, meaningViSource: 'manual' as const } : {}),
      }
    }
    entries.push({
      id: `zh-${w.simplified}`,
      ...common,
      ...reading(main),
      ...(alt.length
        ? { altReadings: alt.map((f) => ({ pinyin: f.transcriptions.pinyin, meaningEn: f.meaningsAll, ...(viOf(f) ? { meaningVi: viOf(f) } : {}) })) }
        : {}),
    })
    for (const f of separate) {
      entries.push({
        id: `zh-${w.simplified}-${f.transcriptions.numeric.replace(/\s+/g, '').toLowerCase()}`,
        ...common,
        ...reading(f),
        altReadings: [{ pinyin: main.transcriptions.pinyin, meaningEn: main.meaningsAll, ...(viOf(main) ? { meaningVi: viOf(main) } : {}) }],
      })
      splitReport.push(`${w.simplified}: ${main.transcriptions.pinyin} + ${f.transcriptions.pinyin}`)
    }
  }
  log('normalize', `Tiếng Trung: ${entries.length} mục, ${cvHits} có nghĩa tiếng Việt từ CVDICT (${splitReport.length} từ đa âm tách thành mục riêng; bỏ ${oldOnly} từ chỉ có ở HSK 2.0 mà không có trong HSK 3.0)`)
  return { entries, levelOf, splitReport }
}

// ───────────────────────────── CC-CEDICT ─────────────────────────────

async function buildCedict(): Promise<[string, string, string, string][]> {
  const out: [string, string, string, string][] = []
  const re = /^(\S+) (\S+) \[([^\]]*)\] \/(.*)\/$/
  for await (const line of readLines(raw('cedict.txt.gz'))) {
    if (line.startsWith('#')) continue
    const m = re.exec(line)
    if (!m) continue
    const [, trad, simp, py, defs] = m
    const meanings = defs.split('/').filter((d) => d && !/^(old variant of|Japanese variant of|archaic variant of)/.test(d))
    if (!meanings.length) continue
    out.push([simp, trad === simp ? '' : trad, py, meanings.join('/')])
  }
  log('normalize', `CC-CEDICT: ${out.length} mục`)
  return out
}

/** CVDICT gọn để tra nghĩa tiếng Việt offline trong app (bỏ tên riêng viết hoa). */
async function buildCvdictCompact(): Promise<[string, string, string, string][]> {
  const out: [string, string, string, string][] = []
  const re = /^(\S+) (\S+) \[([^\]]*)\] \/(.*)\/$/
  for await (const line of readLines(raw('CVDICT.u8'))) {
    if (line.startsWith('#')) continue
    const m = re.exec(line)
    if (!m) continue
    const [, trad, simp, py, defs] = m
    if (/^[A-Z]/.test(py)) continue
    out.push([simp, trad === simp ? '' : trad, py, defs])
  }
  log('normalize', `CVDICT gọn: ${out.length} mục`)
  return out
}

// ───────────────────────────── Câu ví dụ ứng viên ─────────────────────────────

function buildCandidates(entries: RawEntry[], index: SentenceIndex, levelOf: Record<string, number>) {
  const result: Record<string, TatoebaSentence[]> = {}
  let covered = 0
  for (const e of entries) {
    let found = findSentencesWithWord(index, e.word, e.pos)
    // zh: chỉ giữ câu đọc từ đúng âm của mục này (行 xíng ≠ 行 háng)
    if (e.language === 'zh' && e.pinyin) {
      found = found.filter((s) => syllablesInSentence(s.text, e.word).some((syl) => matchesSourcePinyin(e.pinyin!, syl)))
    }
    const ranked = rankExamples(found, { language: e.language, targetLevel: levelRank(e.level), levelOf: (w) => levelOf[w] }, 5)
    if (ranked.length) {
      result[e.id] = ranked
      covered++
    }
  }
  return { result, covered }
}

// ───────────────────────────── main ─────────────────────────────

async function main() {
  const tatoeba = await loadTatoeba()
  writeJson(out('tatoeba-en.json'), tatoeba.en, false)
  writeJson(out('tatoeba-zh.json'), tatoeba.zh, false)

  const en = buildEnglish(tatoeba)
  const enIndex = buildSentenceIndex('en', tatoeba.en)
  const enCand = buildCandidates(en.entries, enIndex, en.levelOf)

  const hskWords = new Set(
    (JSON.parse(readFileSync(raw('complete-hsk.json'), 'utf8')) as HskWord[]).map((w) => w.simplified),
  )
  const zhIndex = buildSentenceIndex('zh', tatoeba.zh, (t) => hskWords.has(t))
  const zh = buildChinese(zhIndex, await loadCvdict())
  const zhCand = buildCandidates(zh.entries, zhIndex, zh.levelOf)

  for (const e of [...en.entries, ...zh.entries]) RawEntrySchema.parse(e)

  writeJson(out('en.json'), en.entries)
  writeJson(out('zh.json'), zh.entries)
  writeJson(out('levels-en.json'), en.levelOf, false)
  writeJson(out('levels-zh.json'), zh.levelOf, false)
  writeJson(out('candidates-en.json'), enCand.result, false)
  writeJson(out('candidates-zh.json'), zhCand.result, false)
  writeJson(out('zh-split-readings.json'), zh.splitReport)
  writeJson(out('cedict.json'), await buildCedict(), false)
  writeJson(out('cvdict.json'), await buildCvdictCompact(), false)

  const byLevel = (list: RawEntry[]) =>
    Object.entries(list.reduce<Record<string, number>>((m, e) => ((m[e.level] = (m[e.level] ?? 0) + 1), m), {}))
      .map(([k, v]) => `${k}: ${v}`)
      .join(', ')
  console.log('\nKết quả chuẩn hóa:')
  console.log(`  EN  ${byLevel(en.entries)} — có câu Tatoeba: ${enCand.covered}/${en.entries.length}`)
  console.log(`  ZH  ${byLevel(zh.entries)} — có câu Tatoeba: ${zhCand.covered}/${zh.entries.length}`)
  console.log('\nBước tiếp theo: make data-enrich ARGS="--lang en --limit 30"')
}

await main()
