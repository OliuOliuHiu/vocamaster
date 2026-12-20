import { describe, expect, it } from 'vitest'
import type { WordCard } from '@/db/types'
import { exampleFor, pickWritingRound } from './writing'

const now = new Date()
const ex = (text: string, vi = 'câu') => ({ text, vi, source: 'user' as const })
const word = (w: string, extra: Partial<WordCard> = {}): WordCard => ({
  id: w, language: 'zh', word: w, level: 'HSK1', pos: ['noun'], meaningEn: [], meaningVi: 'nghĩa một; nghĩa hai', examples: [],
  enriched: true, flagged: false, flags: [], ladderLevel: 1, correctStreak: 0, srs: null,
  origin: 'builtin', deckId: 'zh-HSK1', tags: [], mastery: { meaning: false, typed: false, spoken: false },
  createdAt: now, updatedAt: now, ...extra,
} as WordCard)

describe('pickWritingRound', () => {
  it('chỉ lấy từ tiếng Trung có chữ Hán và có nghĩa, bỏ trùng, tối đa 10', () => {
    const many = Array.from({ length: 15 }, (_, i) => word(String.fromCodePoint(0x4e00 + i)))
    expect(pickWritingRound(many, false)).toHaveLength(10)
    const pool = [word('好'), word('好'), word('abc'), word('猫', { meaningVi: '' }), word('狗', { language: 'en' })]
    expect(pickWritingRound(pool, false).map((i) => i.target)).toEqual(['好'])
    expect(pickWritingRound(many, false, Math.random, 15)).toHaveLength(15)
  })
  it('thường: nhắc bằng nghĩa đầu tiên, viết từ', () => {
    const [item] = pickWritingRound([word('好', { examples: [ex('你好。')] })], false)
    expect(item).toMatchObject({ prompt: 'nghĩa một', target: '好', sentence: false })
  })
  it('nâng cao: câu ví dụ ngắn nhất có nghĩa tiếng Việt', () => {
    const w = word('好', { examples: [ex('今天天气很好。', 'trời đẹp'), ex('很好。', ''), ex('你好！', 'xin chào')] })
    expect(pickWritingRound([w], true)[0]).toMatchObject({ prompt: 'xin chào', target: '你好！', sentence: true })
  })
  it('nâng cao: không có câu hợp lệ (thiếu hoặc quá 16 chữ) thì viết từ', () => {
    const long = '我'.repeat(17)
    expect(exampleFor(word('好', { examples: [ex(long)] }))).toBeUndefined()
    expect(pickWritingRound([word('好')], true)[0]).toMatchObject({ target: '好', sentence: false })
  })
})
