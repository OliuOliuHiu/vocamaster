/**
 * Logic thuần của hai game tiếng Trung "Nghe đoán thanh điệu" và "Nối chữ với mèo".
 * Không đụng DB, lịch ôn hay điểm kinh nghiệm.
 */
import type { WordCard } from '@/db/types'
import { splitTone } from '@/lib/chinese'
import { shuffle } from '@/features/study/distractors'

export const ROUND_QUESTIONS = 10

/** ≥90% đúng 3 sao, ≥75% 2 sao, ≥60% 1 sao */
export function roundStars(correct: number, total: number): number {
  const r = total ? correct / total : 0
  return r >= 0.9 ? 3 : r >= 0.75 ? 2 : r >= 0.6 ? 1 : 0
}

export const HSK_LEVELS = ['HSK1', 'HSK2', 'HSK3', 'HSK4'] as const
export type HskLevel = (typeof HSK_LEVELS)[number]

/** Kho từ của một cấp: từ tiếng Trung của cấp đó và các cấp dưới (để nối chữ có đủ từ) */
export function levelPool(words: WordCard[], level: HskLevel): WordCard[] {
  const max = HSK_LEVELS.indexOf(level)
  return words.filter((w) => w.language === 'zh' && !w.inbox && HSK_LEVELS.indexOf(w.level as HskLevel) >= 0 && HSK_LEVELS.indexOf(w.level as HskLevel) <= max)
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

/** Thanh dễ phân biệt nhất với từng thanh (dùng khi chỉ có 2 lựa chọn) */
const CONTRAST: Record<Tone, Tone> = { 1: 4, 2: 4, 3: 1, 4: 1 }

export function toneChoices(tone: Tone, count: number, rng: () => number = Math.random): Tone[] {
  if (count >= 4) return [1, 2, 3, 4]
  const picked = new Set<Tone>([tone, CONTRAST[tone]])
  for (const t of shuffle([1, 2, 3, 4] as Tone[], rng)) if (picked.size < count) picked.add(t)
  return [...picked].sort()
}

/** lists: các nguồn chữ theo thứ tự ưu tiên (vd. từ đã học → từ của cấp → cả kho) */
export function toneQuestions(lists: WordCard[][], n: number, choices = 4, rng: () => number = Math.random): Question[] {
  const out: { word: WordCard; tone: Tone }[] = []
  for (const list of lists) for (const c of shuffle(toneCandidates(list), rng)) if (out.length < n && !out.some((x) => x.word.word === c.word.word)) out.push(c)
  return out.map((c) => ({ kind: 'tone', ...c, choices: toneChoices(c.tone, choices, rng) }))
}

export const MIN_TONES = 3

/** Ván thanh điệu: chỉ từ đang học. Chữ đa âm xét trên cả kho, vì từ đang học có thể chỉ chứa một cách đọc. */
export function toneRound({ picked, learning, all }: { picked: WordCard[]; learning: WordCard[]; all: WordCard[] }, choices: number, rng: () => number = Math.random): Question[] {
  const single = new Set(toneCandidates(all).map((c) => c.word.word))
  const fits = (ws: WordCard[]) => ws.filter((w) => single.has(w.word))
  const round = toneQuestions([fits(picked), fits(learning)], ROUND_QUESTIONS, choices, rng)
  return round.length < MIN_TONES ? [] : round
}

/** Kho để nối chữ: từ đang học, cộng từ không vượt cấp cao nhất đang học (chỉ dùng khi từ đang học không nối được). */
export function chainPool(all: WordCard[]): WordCard[] {
  const learned = all.filter(isLearned)
  const top = Math.max(0, ...learned.map((w) => HSK_LEVELS.indexOf(w.level as HskLevel)))
  const known = new Set(learned)
  return [...learned, ...levelPool(all, HSK_LEVELS[top]).filter((w) => !known.has(w) && !w.suspended)]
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

/** Từ mở đầu cho lượt nối: ưu tiên theo thứ tự nguồn, luôn nối tiếp được */
export function chainStart(lists: WordCard[][], pool: WordCard[], used: ReadonlySet<string> = new Set(), rng: () => number = Math.random, anyWord = true): WordCard | null {
  for (const list of anyWord ? [...lists, pool] : lists) {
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

export const lastChar = last
