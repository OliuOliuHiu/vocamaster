import { describe, expect, it } from 'vitest'
import { buildSentenceIndex, findSentencesWithWord, rankExamples, scoreExample, type RankOptions } from './examples'

const EN = [
  { id: 1, text: "I can't afford a new car.", vi: 'Tôi không đủ tiền mua xe mới.' },
  { id: 2, text: 'We could not afford to wait any longer for the consequences of the very difficult decision.', vi: 'x' },
  { id: 3, text: 'That is affordable.', vi: 'Cái đó vừa túi tiền.' },
  { id: 4, text: 'They afforded it easily.' },
  { id: 5, text: 'I CAN\'T AFFORD A NEW CAR!', vi: 'Trùng câu 1' },
]

const ZH = [
  { id: 10, text: '他很有经验。', vi: 'Anh ấy rất có kinh nghiệm.' },
  { id: 11, text: '这是我的书。', en: 'This is my book.' },
  { id: 12, text: '你的目标是什么？', vi: 'Mục tiêu của bạn là gì?' },
]

const levels: Record<string, number> = { consequences: 5, decision: 3 }
const opts = (language: 'en' | 'zh', targetLevel = 2): RankOptions => ({
  language,
  targetLevel,
  levelOf: (w) => levels[w],
})

describe('findSentencesWithWord', () => {
  it('tiếng Anh: khớp dạng biến đổi, không khớp từ phái sinh', () => {
    const idx = buildSentenceIndex('en', EN)
    expect(findSentencesWithWord(idx, 'afford', ['verb']).map((s) => s.id)).toEqual([1, 2, 4, 5])
  })
  it('tiếng Trung: từ một chữ phải là token riêng', () => {
    const idx = buildSentenceIndex('zh', ZH, (t) => t === '目标')
    expect(findSentencesWithWord(idx, '经验').map((s) => s.id)).toEqual([10])
    expect(findSentencesWithWord(idx, '的').map((s) => s.id)).toEqual([11, 12])
    expect(findSentencesWithWord(idx, '目')).toEqual([])
  })
})

describe('rankExamples', () => {
  it('loại câu quá dài (> 15 từ)', () => {
    expect(scoreExample(EN[1], opts('en'))).toBe(Infinity)
  })
  it('ưu tiên câu ngắn vừa, có bản dịch tiếng Việt, bỏ câu trùng', () => {
    const ranked = rankExamples([EN[3], EN[0], EN[4], EN[1]], opts('en'))
    expect(ranked.map((s) => s.id)).toEqual([1, 4])
  })
  it('phạt từ vượt cấp quá 1 bậc', () => {
    const easy = { id: 1, text: 'I made a decision today.', vi: 'v' }
    const hard = { id: 2, text: 'I fear the consequences today.', vi: 'v' }
    expect(scoreExample(hard, opts('en'))).toBeGreaterThan(scoreExample(easy, opts('en')))
  })
  it('tiếng Trung: phạt câu lẫn chữ Latin', () => {
    const plain = { id: 1, text: '他想去北京玩。', vi: 'v' }
    const latin = { id: 2, text: 'Tom想去北京玩。', vi: 'v' }
    expect(scoreExample(latin, opts('zh'))).toBeGreaterThan(scoreExample(plain, opts('zh')))
  })
  it('giới hạn số câu', () => {
    const many = Array.from({ length: 10 }, (_, i) => ({ id: i, text: `I can afford item ${i} now.`, vi: 'v' }))
    expect(rankExamples(many, opts('en'), 3)).toHaveLength(3)
  })
})
