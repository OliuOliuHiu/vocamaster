import { describe, expect, it } from 'vitest'
import type { SentenceCard } from '@/db/types'
import { buildSentenceIndex } from '@/lib/examples'
import { gatherExamples } from './examples'

const now = new Date()
const s = (id: string, text: string): SentenceCard => ({
  id, language: 'en', text, translationVi: 'vi', keywords: [], keywordIds: [], deckId: 'd', status: 'active',
  origin: 'user', ladderLevel: 0, correctStreak: 0, srs: null, createdAt: now, updatedAt: now,
})

describe('gatherExamples', () => {
  const tatoeba = buildSentenceIndex('en', [
    { id: 1, text: "I can't afford it.", vi: 'Tôi không đủ tiền.' },
    { id: 2, text: 'We could afford a car.', vi: 'Chúng tôi đủ tiền mua xe.' },
    { id: 3, text: 'Nothing here.', vi: 'x' },
  ])
  it('câu của người dùng trước, rồi Tatoeba; bỏ trùng; giới hạn số câu', () => {
    const r = gatherExamples({
      word: 'afford',
      language: 'en',
      pos: ['verb'],
      userSentences: [s('u1', 'I really cannot afford that phone.'), s('u2', "I can't afford it."), s('u3', 'Unrelated.')],
      tatoeba,
      rank: { targetLevel: 3, levelOf: () => undefined },
      limit: 3,
    })
    expect(r.map((x) => x.source)).toEqual(['user', 'user', 'tatoeba'])
    expect(r[0].sentenceId).toBe('u1')
    // "I can't afford it." có ở cả kho người dùng và Tatoeba → chỉ giữ 1
    expect(r.filter((x) => x.text === "I can't afford it.")).toHaveLength(1)
    expect(r).toHaveLength(3)
  })
  it('không có index Tatoeba vẫn chạy', () => {
    expect(gatherExamples({ word: 'x', language: 'en', userSentences: [], tatoeba: null, rank: { targetLevel: 1, levelOf: () => undefined } })).toEqual([])
  })
})
