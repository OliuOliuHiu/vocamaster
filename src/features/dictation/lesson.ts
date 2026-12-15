/**
 * Hàm thuần cho bài chép chính tả: thời lượng, bài hôm nay, gợi ý đổi cấp, gợi ý chữ.
 */
import type { Language } from '@/lib/data-schema'
import { levelsOf, type DictationLesson, type DictationLevel } from './types'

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
