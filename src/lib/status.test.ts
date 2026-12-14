import { describe, expect, it } from 'vitest'
import { createEmptyCard } from 'ts-fsrs'
import { isLeech, sentenceStatus, wordStatus } from './status'

const base = { ladderLevel: 0 as const, correctStreak: 0, srs: null, mastery: { meaning: false, typed: false, spoken: false } }

describe('wordStatus', () => {
  it('mới → đang học → đã thuộc', () => {
    expect(wordStatus(base)).toBe('new')
    const learning = { ...base, srs: createEmptyCard() }
    expect(wordStatus(learning)).toBe('learning')
    expect(wordStatus({ ...learning, mastery: { meaning: true, typed: true, spoken: true } })).toBe('mastered')
  })
  it('đánh dấu đã biết qua kiểm tra đầu vào', () => {
    expect(wordStatus({ ...base, knownAt: new Date() })).toBe('known')
  })
})

describe('sentenceStatus', () => {
  it('đã thuộc khi vượt bậc 4', () => {
    const s = { ...base, srs: createEmptyCard() }
    expect(sentenceStatus({ ...s, ladderLevel: 4, correctStreak: 1 })).toBe('learning')
    expect(sentenceStatus({ ...s, ladderLevel: 4, correctStreak: 2 })).toBe('mastered')
  })
})

describe('isLeech', () => {
  it('hay quên khi lapses ≥ 3', () => {
    expect(isLeech({ ...base, srs: { ...createEmptyCard(), lapses: 3 } })).toBe(true)
    expect(isLeech({ ...base, srs: { ...createEmptyCard(), lapses: 2 } })).toBe(false)
    expect(isLeech(base)).toBe(false)
  })
})
