/** Logic thuần của game "Mèo leo thang" (hangman tiếng Anh). Không đụng DB, lịch ôn hay điểm kinh nghiệm. */
import type { WordCard } from '@/db/types'
import { meaningOf } from '@/features/study/spec'
import { shuffle } from '@/features/study/distractors'

export const MAX_LIVES = 6
export const ROUND_SIZE = 6
export const MIN_ROUND = 3
export const HINT_COST = { audio: 20, ipa: 15, example: 25 } as const
export type Hint = keyof typeof HINT_COST

const SHAPE = /^[a-z][a-z' -]*$/i
const isLetter = (c: string) => /[a-z]/i.test(c)
const letterCount = (s: string) => [...s].filter(isLetter).length

export function isHangmanWord(w: Pick<WordCard, 'word' | 'meaningVi' | 'meaningEn'>): boolean {
  const n = letterCount(w.word)
  return SHAPE.test(w.word) && n >= 3 && n <= 14 && !!meaningOf(w)
}

export function pickRound(words: WordCard[], rng: () => number = Math.random): WordCard[] {
  // Một chữ có thể có nhiều mục (across giới từ / trạng từ): mỗi cách viết chỉ lấy một lần
  const seen = new Set<string>()
  const ok = shuffle(words.filter(isHangmanWord), rng).filter((w) => {
    const key = w.word.toLowerCase()
    return !seen.has(key) && !!seen.add(key)
  })
  return ok.length < MIN_ROUND ? [] : ok.slice(0, ROUND_SIZE)
}

export interface WordState {
  answer: string
  guessed: string[]
  lives: number
  hints: Hint[]
  status: 'playing' | 'won' | 'lost'
  /** Số chữ cái còn che khi đoán đúng cả từ (0 nếu thắng bằng đoán từng chữ) */
  solvedByWordHidden: number
}

export function newWordState(answer: string): WordState {
  return { answer, guessed: [], lives: MAX_LIVES, hints: [], status: 'playing', solvedByWordHidden: 0 }
}

export function masked(s: WordState): string[] {
  return [...s.answer].map((c) => (!isLetter(c) ? c : s.guessed.includes(c.toLowerCase()) ? c.toLowerCase() : ''))
}

const allRevealed = (s: WordState) => [...s.answer].every((c) => !isLetter(c) || s.guessed.includes(c.toLowerCase()))

export function guessLetter(s: WordState, letter: string): WordState {
  const l = letter.toLowerCase()
  if (s.status !== 'playing' || !/^[a-z]$/.test(l) || s.guessed.includes(l)) return s
  const guessed = [...s.guessed, l]
  const hit = s.answer.toLowerCase().includes(l)
  const lives = hit ? s.lives : s.lives - 1
  const next = { ...s, guessed, lives }
  return { ...next, status: allRevealed(next) ? 'won' : lives <= 0 ? 'lost' : 'playing' }
}

export function guessWord(s: WordState, text: string): WordState {
  if (s.status !== 'playing' || !text.trim()) return s
  if (text.trim().toLowerCase() === s.answer.toLowerCase()) {
    return { ...s, status: 'won', solvedByWordHidden: masked(s).filter((c, i) => c === '' && isLetter(s.answer[i])).length }
  }
  const lives = Math.max(0, s.lives - 2)
  return { ...s, lives, status: lives === 0 ? 'lost' : 'playing' }
}

export function takeHint(s: WordState, hint: Hint): WordState {
  return s.hints.includes(hint) ? s : { ...s, hints: [...s.hints, hint] }
}

export function wordScore(s: WordState): number {
  if (s.status !== 'won') return 0
  const cost = s.hints.reduce((sum, h) => sum + HINT_COST[h], 0)
  return Math.max(10, 100 + 10 * s.lives + 5 * s.solvedByWordHidden - cost)
}

/** `streak`: số từ thắng liên tiếp, tính cả từ này (1 = từ đầu tiên). */
export function comboMultiplier(streak: number): number {
  return streak >= 5 ? 2 : streak >= 3 ? 1.5 : 1
}
