/**
 * Hàm thuần cho bài chép chính tả: thời lượng, bài hôm nay, gợi ý đổi cấp, gợi ý chữ.
 */
import type { Language } from '@/lib/data-schema'
import { levelsOf, type DictationLesson, type DictationLevel } from './types'
import { STOP } from './transcript'

export interface LessonResult {
  /** Điểm tốt nhất 0..1 */
  best: number
  /** Điểm lần gần nhất 0..1 */
  last: number
  /** Lần làm gần nhất (ISO) */
  at: string
}

export type ProgressMap = Record<string, LessonResult | undefined>

/** Số chữ Hán (tiếng Trung) hoặc số từ (tiếng Anh) của một câu. */
export function unitsOf(language: Language, text: string): number {
  if (language === 'zh') return [...text].filter((c) => /\p{Script=Han}/u.test(c)).length
  return text.split(/\s+/).filter((w) => /[a-z0-9]/i.test(w)).length
}

/** Ước lượng thời lượng đọc cả bài (giây), gồm nghỉ ngắn giữa các câu. */
export function estimateSeconds(lesson: Pick<DictationLesson, 'language' | 'lines'>): number {
  const perUnit = lesson.language === 'zh' ? 0.3 : 0.38
  const sec = lesson.lines.reduce((s, l) => s + unitsOf(lesson.language, l.text) * perUnit + 0.8, 0)
  return Math.round(sec)
}

export const formatDuration = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.round(sec % 60)).padStart(2, '0')}`

/** Số ngày kể từ mốc cố định, theo giờ địa phương: để "Bài hôm nay" đổi mỗi ngày. */
export function dayNumber(d: Date): number {
  return Math.floor(new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() / 86_400_000)
}

/**
 * Bài hôm nay của một cấp: bài đầu tiên chưa làm (theo thứ tự trong dữ liệu).
 * Làm hết rồi thì xoay vòng theo ngày, ưu tiên bài điểm thấp nhất.
 */
export function todayLesson(lessons: readonly DictationLesson[], progress: ProgressMap, now = new Date()): DictationLesson | undefined {
  if (!lessons.length) return undefined
  const fresh = lessons.find((l) => !progress[l.id])
  if (fresh) return fresh
  const weakest = [...lessons].sort((a, b) => (progress[a.id]!.best - progress[b.id]!.best) || a.id.localeCompare(b.id))
  const pool = weakest.slice(0, Math.max(1, Math.ceil(weakest.length / 2)))
  return pool[dayNumber(now) % pool.length]
}

export type LevelSuggestion = { direction: 'up' | 'down'; level: DictationLevel; average: number }

/**
 * Gợi ý đổi cấp (không tự đổi): 5 bài gần nhất của cấp này trung bình ≥ 90% → lên;
 * 3 bài gần nhất trung bình < 50% → xuống.
 */
export function levelSuggestion(
  language: Language,
  level: DictationLevel,
  lessons: readonly DictationLesson[],
  progress: ProgressMap,
): LevelSuggestion | null {
  const levels = levelsOf(language)
  const i = levels.indexOf(level)
  const done = lessons
    .filter((l) => l.level === level && progress[l.id])
    .map((l) => progress[l.id]!)
    .sort((a, b) => b.at.localeCompare(a.at))
  const avg = (xs: LessonResult[]) => xs.reduce((s, r) => s + r.last, 0) / xs.length
  if (done.length >= 5 && i < levels.length - 1) {
    const a = avg(done.slice(0, 5))
    if (a >= 0.9) return { direction: 'up', level: levels[i + 1], average: a }
  }
  if (done.length >= 3 && i > 0) {
    const a = avg(done.slice(0, 3))
    if (a < 0.5) return { direction: 'down', level: levels[i - 1], average: a }
  }
  return null
}

/** Cấp mặc định: cấp thấp nhất trong các bộ có sẵn đang bật của ngôn ngữ đó, không có thì cấp đầu. */
export function defaultLevel(language: Language, enabledDeckLevels: readonly (string | undefined)[]): DictationLevel {
  const levels = levelsOf(language)
  const hit = levels.find((l) => enabledDeckLevels.includes(l))
  return hit ?? levels[0]
}

/**
 * Gợi ý từng nấc: 1 = số chữ/từ, 2 = chữ cái đầu mỗi từ (tiếng Trung: âm đầu pinyin), 3 = nửa đầu câu.
 */
export function hintText(language: Language, text: string, pinyin: string | undefined, step: number): string {
  if (step <= 0) return ''
  if (language === 'zh') {
    const han = [...text].filter((c) => /\p{Script=Han}/u.test(c))
    if (step === 1) return `${han.length} chữ`
    if (step === 2 && pinyin) return pinyin.split(/\s+/).map((s) => s[0]).join(' ')
    return han.slice(0, Math.ceil(han.length / 2)).join('') + '…'
  }
  const words = text.split(/\s+/).filter(Boolean)
  if (step === 1) return `${words.length} từ`
  if (step === 2) return words.map((w) => w.replace(/^([^A-Za-z0-9]*)([A-Za-z0-9])(.*)$/, (_, p, c, rest: string) => p + c + rest.replace(/[A-Za-z]/g, '·'))).join(' ')
  return words.slice(0, Math.ceil(words.length / 2)).join(' ') + '…'
}

/** Câu ở chế độ điền từ: tách thành phần trước, từ bị che và phần sau. */
export function splitBlank(text: string, blank: string | undefined): { before: string; blank: string; after: string } | null {
  if (!blank) return null
  const i = text.indexOf(blank)
  if (i < 0) return null
  return { before: text.slice(0, i), blank, after: text.slice(i + blank.length) }
}

// ───────────── Điền từ: che ngẫu nhiên 2–3 từ mỗi câu ─────────────

export interface Gap {
  start: number
  end: number
  text: string
}

/** Số ngẫu nhiên có hạt giống: cùng hạt giống thì cùng chỗ che (thoát ra làm tiếp vẫn giữ nguyên) */
function seededRandom(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

let zhSegmenter: Intl.Segmenter | undefined

/** Các từ có thể che, kèm vị trí trong câu */
function gapCandidates(language: Language, text: string): Gap[] {
  if (language === 'zh') {
    zhSegmenter ??= new Intl.Segmenter('zh', { granularity: 'word' })
    const out: Gap[] = []
    for (const s of zhSegmenter.segment(text)) {
      if (s.isWordLike && /^\p{Script=Han}{2,4}$/u.test(s.segment)) out.push({ start: s.index, end: s.index + s.segment.length, text: s.segment })
    }
    return out
  }
  return [...text.matchAll(/[A-Za-z][A-Za-z'’-]*/g)]
    .filter((m) => m[0].length >= 3 && !STOP.has(m[0].toLowerCase().replace(/’/g, "'")))
    .map((m) => ({ start: m.index!, end: m.index! + m[0].length, text: m[0] }))
}

/**
 * Chọn chỗ che cho một câu: 2–3 từ (câu ngắn 1–2), ngẫu nhiên theo hạt giống, không che hai từ liền nhau.
 * Từ soạn sẵn trong bài (blank) luôn được che.
 */
export function pickGaps(language: Language, text: string, curated: string | undefined, seed: number): Gap[] {
  const rand = seededRandom(seed)
  const size = language === 'zh' ? [...text].filter((c) => /\p{Script=Han}/u.test(c)).length : text.split(/\s+/).filter(Boolean).length
  const short = language === 'zh' ? size <= 8 : size <= 5
  const want = short ? 1 + Math.floor(rand() * 2) : 2 + Math.floor(rand() * 2)

  const pool = gapCandidates(language, text)
  const chosen: Gap[] = []
  const at = curated ? text.indexOf(curated) : -1
  if (curated && at >= 0) chosen.push({ start: at, end: at + curated.length, text: curated })
  // Xáo trộn (Fisher–Yates) rồi lấy lần lượt
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  // Hai chỗ che phải cách nhau ít nhất một chữ/từ không bị che
  const apart = (a: Gap, b: Gap) => {
    const [x, y] = a.start < b.start ? [a, b] : [b, a]
    return y.start > x.end && /[\p{L}\p{N}]/u.test(text.slice(x.end, y.start))
  }
  for (const g of pool) {
    if (chosen.length >= want) break
    if (chosen.every((c) => apart(c, g))) chosen.push(g)
  }
  return chosen.sort((a, b) => a.start - b.start)
}

/** Câu chia thành đoạn chữ và chỗ che (gap = số thứ tự chỗ che) */
export function clozeParts(text: string, gaps: Gap[]): { text: string; gap?: number }[] {
  const out: { text: string; gap?: number }[] = []
  let from = 0
  gaps.forEach((g, i) => {
    if (g.start > from) out.push({ text: text.slice(from, g.start) })
    out.push({ text: g.text, gap: i })
    from = g.end
  })
  if (from < text.length) out.push({ text: text.slice(from) })
  return out
}

/** Pinyin của các chỗ che, theo thứ tự (để chấm khi em gõ pinyin) */
export function gapsReading(text: string, pinyin: string | undefined, gaps: Gap[]): string | undefined {
  if (!pinyin) return undefined
  const syl = pinyin.split(/\s+/)
  const han = (s: string) => [...s].filter((c) => /\p{Script=Han}/u.test(c)).length
  return gaps.map((g) => syl.slice(han(text.slice(0, g.start)), han(text.slice(0, g.start)) + han(g.text)).join(' ')).join(' ')
}

/** Hạt giống của một câu trong một lượt làm bài */
export const lineSeed = (seed: number, index: number) => (seed ^ Math.imul(index + 1, 2654435761)) >>> 0
