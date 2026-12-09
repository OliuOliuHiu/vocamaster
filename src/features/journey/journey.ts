/**
 * Hành trình (tiếng Trung): bản đồ 19 vùng theo chủ đề, mỗi vùng vài màn mini-game + trùm cuối.
 * Logic thuần: mở khóa, chấm sao, sinh câu hỏi. Không đụng lịch ôn — chơi cho vui.
 */
import type { WordCard } from '@/db/types'
import { THEME_IDS, type ThemeId } from '@/features/topics/themes'
import { splitTone } from '@/lib/chinese'
import { shuffle } from '@/features/study/distractors'

export type StageKind = 'preview' | 'lesson' | 'tone' | 'chain' | 'boss'
/** Các màn trong một vùng, theo thứ tự; màn cuối luôn là trùm */
export const REGION_STAGES: readonly StageKind[] = ['tone', 'chain', 'tone', 'chain', 'boss']
/** Mỗi vùng mở bằng màn xem thẻ từ của vùng; vùng đầu thêm màn dạy thanh điệu. Hai màn này không chấm điểm. */
const FIRST_REGION: readonly StageKind[] = ['lesson', 'preview', ...REGION_STAGES]
const OTHER_REGION: readonly StageKind[] = ['preview', ...REGION_STAGES]
export const stagesOf = (regionIdx: number) => (regionIdx === 0 ? FIRST_REGION : OTHER_REGION)
export const isScored = (k: StageKind) => k !== 'lesson' && k !== 'preview'
export const STAGE_QUESTIONS = 10
export const PLAYER_HP = 5

/** Số sao (1–3) đã đạt theo khóa "vùng:màn"; chưa qua = không có khóa */
export type Progress = Record<string, number>
export const stageKey = (region: ThemeId, stage: number) => `${region}:${stage}`

export function isUnlocked(progress: Progress, regionIdx: number, stageIdx: number): boolean {
  if (regionIdx === 0 && stageIdx === 0) return true
  const [r, s] = stageIdx > 0 ? [regionIdx, stageIdx - 1] : [regionIdx - 1, stagesOf(regionIdx - 1).length - 1]
  return (progress[stageKey(THEME_IDS[r], s)] ?? 0) > 0
}

/** Màn xa nhất đang mở (để mèo đứng trên bản đồ) */
export function frontier(progress: Progress): { region: number; stage: number } {
  let last = { region: 0, stage: 0 }
  THEME_IDS.forEach((_, r) => stagesOf(r).forEach((__, s) => isUnlocked(progress, r, s) && (last = { region: r, stage: s })))
  return last
}

/** Màn thường: ≥90% đúng 3 sao, ≥75% 2 sao, ≥60% 1 sao, dưới đó chưa qua */
export function stageStars(correct: number, total: number): number {
  const r = total ? correct / total : 0
  return r >= 0.9 ? 3 : r >= 0.75 ? 2 : r >= 0.6 ? 1 : 0
}

/** Trùm: thắng mà còn nguyên máu 3 sao, còn ≥ nửa 2 sao, còn lại 1 sao */
export function bossStars(won: boolean, hpLeft: number): number {
  if (!won) return 0
  return hpLeft >= PLAYER_HP ? 3 : hpLeft * 2 >= PLAYER_HP ? 2 : 1
}

export const bossHp = (regionIdx: number) => 5 + Math.floor(regionIdx / 4)

/** Mỗi cấp HSK là một hành trình riêng, tiến độ riêng */
export const JOURNEY_LEVELS = ['HSK1', 'HSK2', 'HSK3', 'HSK4'] as const
export type JourneyLevel = (typeof JOURNEY_LEVELS)[number]
const LEVEL_KEY = 'vm-journey-level'
const progressKey = (level: JourneyLevel) => `vm-journey-progress:${level}`

// shortcut: tiến độ chỉ lưu trên máy này (localStorage), chưa đồng bộ; chuyển vào db.settings nếu cần đồng bộ
function readJson<T>(key: string, fallback: T): T {
  try {
    return (JSON.parse(localStorage.getItem(key) ?? 'null') as T) ?? fallback
  } catch {
    return fallback
  }
}
function writeJson(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* không lưu được thì vẫn chơi được */
  }
}
export const loadProgress = (level: JourneyLevel): Progress => readJson(progressKey(level), {})
export const storeProgress = (level: JourneyLevel, p: Progress) => writeJson(progressKey(level), p)
export function loadLevel(): JourneyLevel {
  const l = readJson<string>(LEVEL_KEY, 'HSK1')
  return (JOURNEY_LEVELS as readonly string[]).includes(l) ? (l as JourneyLevel) : 'HSK1'
}
export const storeLevel = (level: JourneyLevel) => writeJson(LEVEL_KEY, level)

/** Kho từ cho hành trình một cấp: từ tiếng Trung của cấp đó và các cấp dưới (để nối chữ có đủ từ) */
export function levelPool(words: WordCard[], level: JourneyLevel): WordCard[] {
  const max = JOURNEY_LEVELS.indexOf(level)
  return words.filter((w) => w.language === 'zh' && !w.inbox && JOURNEY_LEVELS.indexOf(w.level as JourneyLevel) >= 0 && JOURNEY_LEVELS.indexOf(w.level as JourneyLevel) <= max)
}

/** Thẻ xem trước của một vùng: từ chưa học trước, từ phổ biến trước */
export function previewWords(regionWords: WordCard[], n = 12): WordCard[] {
  const rank = (w: WordCard) => (w.srs ? 1 : 0) * 1e9 + (w.frequencyRank ?? 1e8)
  return [...regionWords].sort((a, b) => rank(a) - rank(b)).slice(0, n)
}

/** Từ đã học (đã vào lịch ôn) được ưu tiên; thiếu thì bù từ chưa học */
export const isLearned = (w: WordCard) => !!w.srs
const preferLearned = (ws: WordCard[]) => (ws.some(isLearned) ? ws.filter(isLearned) : ws)

// ───────────── Câu hỏi ─────────────

export type Tone = 1 | 2 | 3 | 4
export type Question =
  | { kind: 'tone'; word: WordCard; tone: Tone; choices: Tone[] }
  | { kind: 'chain'; from: WordCard; options: WordCard[]; answerId: string }

const han = (s: string) => [...s].filter((c) => /\p{Script=Han}/u.test(c))
const first = (w: WordCard) => han(w.word)[0]
const last = (w: WordCard) => han(w.word).at(-1)

/**
 * Chữ một âm tiết, thanh 1–4, đọc duy nhất trong kho (chữ đa âm như 行 bị bỏ vì giọng máy có thể đọc âm khác).
 */
export function toneCandidates(pool: WordCard[]): { word: WordCard; tone: Tone }[] {
  const readings = new Map<string, Set<string>>()
  for (const w of pool) if (han(w.word).length === 1 && w.pinyin) readings.set(w.word, (readings.get(w.word) ?? new Set()).add(w.pinyin.trim()))
  const seen = new Set<string>()
  const out: { word: WordCard; tone: Tone }[] = []
  for (const w of pool) {
    const py = w.pinyin?.trim()
    if (han(w.word).length !== 1 || !py || /\s/.test(py) || readings.get(w.word)!.size > 1 || seen.has(w.word)) continue
    const { tone } = splitTone(py)
    if (tone >= 1 && tone <= 4) {
      seen.add(w.word)
      out.push({ word: w, tone: tone as Tone })
    }
  }
  return out
}

/** Dễ trước khó sau: 2 vùng đầu chọn 1 trong 2 thanh, 2 vùng sau 1 trong 3, từ đó đủ 4 */
export const choiceCount = (regionIdx: number) => (regionIdx < 2 ? 2 : regionIdx < 4 ? 3 : 4)
/** Thanh dễ phân biệt nhất với từng thanh (dùng khi chỉ có 2 lựa chọn) */
const CONTRAST: Record<Tone, Tone> = { 1: 4, 2: 4, 3: 1, 4: 1 }

export function toneChoices(tone: Tone, count: number, rng: () => number = Math.random): Tone[] {
  if (count >= 4) return [1, 2, 3, 4]
  const picked = new Set<Tone>([tone, CONTRAST[tone]])
  for (const t of shuffle([1, 2, 3, 4] as Tone[], rng)) if (picked.size < count) picked.add(t)
  return [...picked].sort()
}

/** lists: các nguồn chữ theo thứ tự ưu tiên (vd. từ đã học của vùng → từ đã học → cả vùng → cả kho) */
export function toneQuestions(lists: WordCard[][], n: number, choices = 4, rng: () => number = Math.random): Question[] {
  const out: { word: WordCard; tone: Tone }[] = []
  for (const list of lists) for (const c of shuffle(toneCandidates(list), rng)) if (out.length < n && !out.some((x) => x.word.word === c.word.word)) out.push(c)
  return out.map((c) => ({ kind: 'tone', ...c, choices: toneChoices(c.tone, choices, rng) }))
}

/** Các từ nối được sau `from` (bắt đầu bằng chữ cuối của nó), khác mặt chữ, chưa dùng */
export function continuations(from: WordCard, pool: WordCard[], used: ReadonlySet<string> = new Set()): WordCard[] {
  const c = last(from)
  const seen = new Set<string>()
  return pool.filter((w) => han(w.word).length > 1 && first(w) === c && w.word !== from.word && !used.has(w.word) && !seen.has(w.word) && !!seen.add(w.word))
}

/** Câu hỏi nối chữ: 1 đáp án nối được + 3 từ không bắt đầu bằng chữ đó. null nếu không nối được. */
export function chainQuestion(from: WordCard, pool: WordCard[], used: ReadonlySet<string> = new Set(), rng: () => number = Math.random): Question | null {
  const nexts = preferLearned(continuations(from, pool, used))
  if (!nexts.length) return null
  const answer = nexts[Math.floor(rng() * nexts.length)]
  const c = last(from)
  const seen = new Set([answer.word])
  const wrong = shuffle(
    pool.filter((w) => han(w.word).length > 1 && first(w) !== c && !seen.has(w.word) && !!seen.add(w.word)),
    rng,
  ).slice(0, 3)
  if (wrong.length < 3) return null
  return { kind: 'chain', from, options: shuffle([answer, ...wrong], rng), answerId: answer.id }
}

/** Từ mở đầu cho lượt nối: ưu tiên từ của vùng có thể nối tiếp */
export function chainStart(lists: WordCard[][], pool: WordCard[], used: ReadonlySet<string> = new Set(), rng: () => number = Math.random): WordCard | null {
  for (const list of [...lists, pool]) {
    const ok = shuffle(list.filter((w) => han(w.word).length > 1 && !used.has(w.word)), rng).find((w) => continuations(w, pool, used).length > 0)
    if (ok) return ok
  }
  return null
}

/** Lượt của mèo: nối tiếp từ người chơi vừa chọn; null = mèo bí */
export function catReply(word: WordCard, pool: WordCard[], used: ReadonlySet<string>, rng: () => number = Math.random): WordCard | null {
  const nexts = preferLearned(continuations(word, pool, used).filter((w) => continuations(w, pool, new Set([...used, w.word, word.word])).length > 0))
  return nexts.length ? nexts[Math.floor(rng() * nexts.length)] : null
}

export const firstChar = first
export const lastChar = last
