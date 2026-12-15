import { describe, expect, it } from 'vitest'
import { alignTokens, alignmentScore, checkSentence, checkWord, normalizeEnglishWords } from './answers'

describe('normalizeEnglishWords', () => {
  it('mở rộng viết tắt, bỏ dấu câu', () => {
    expect(normalizeEnglishWords("I'm on my way! Let's go.")).toEqual(['i', 'am', 'on', 'my', 'way', 'let', 'us', 'go'])
    expect(normalizeEnglishWords("I can't")).toEqual(normalizeEnglishWords('I cannot'))
    expect(normalizeEnglishWords('Don’t worry')).toEqual(['do', 'not', 'worry'])
  })
})

describe('alignTokens', () => {
  it('đánh dấu đúng / sai / thiếu / thừa', () => {
    const ops = alignTokens(['i', 'am', 'very', 'tired'], ['i', 'is', 'tired', 'today'])
    const count = (t: string) => ops.filter((o) => o.type === t).length
    expect([count('match'), count('sub'), count('missing'), count('extra')]).toEqual([2, 1, 1, 1])
    expect(ops[0]).toMatchObject({ type: 'match', expected: 'i' })
    expect(ops[ops.length - 1]).toMatchObject({ type: 'extra', actual: 'today' })
    expect(alignmentScore(ops)).toBeCloseTo(2 / 5)
  })
  it('câu giống hệt → điểm 1', () => {
    const ops = alignTokens(['a', 'b'], ['a', 'b'])
    expect(alignmentScore(ops)).toBe(1)
  })
})

describe('checkSentence', () => {
  it('tiếng Anh: bỏ qua hoa thường, dấu câu, viết tắt', () => {
    expect(checkSentence('en', "I'm on my way.", 'i am on my way').score).toBe(1)
  })
  it('tiếng Anh: chấp nhận lỗi chính tả rất nhỏ', () => {
    const r = checkSentence('en', 'It is a bit too spicy.', 'it is a bit too spicey')
    expect(r.score).toBe(1)
    expect(r.ops.some((o) => o.type === 'match' && o.near)).toBe(true)
  })
  it('tiếng Trung: so theo chữ', () => {
    expect(checkSentence('zh', '我觉得还可以。', '我觉得还可以').score).toBe(1)
    expect(checkSentence('zh', '我觉得还可以。', '我觉得可以').score).toBeCloseTo(5 / 6)
  })
  it('tiếng Trung: chấp nhận gõ pinyin không dấu', () => {
    const toPinyin = () => 'wǒ jué de hái kě yǐ'
    expect(checkSentence('zh', '我觉得还可以。', 'wo juede hai keyi', toPinyin).score).toBe(1)
  })
})

describe('checkWord', () => {
  it('tiếng Anh: đúng, biến thể, lỗi nhỏ', () => {
    expect(checkWord('en', { word: 'afford' }, ' Afford ')).toEqual({ correct: true, near: false })
    expect(checkWord('en', { word: 'adviser', variants: ['advisor'] }, 'advisor').correct).toBe(true)
    expect(checkWord('en', { word: 'afford' }, 'aford')).toEqual({ correct: true, near: true })
    expect(checkWord('en', { word: 'cat' }, 'cut').correct).toBe(false)
  })
  it('tiếng Trung: chữ Hán, pinyin có dấu, không dấu', () => {
    const t = { word: '经验', pinyin: 'jīng yàn' }
    expect(checkWord('zh', t, '经验').correct).toBe(true)
    expect(checkWord('zh', t, 'jingyan').correct).toBe(true)
    expect(checkWord('zh', t, 'jīng yàn').correct).toBe(true)
    expect(checkWord('zh', t, '经历').correct).toBe(false)
  })
})

describe('splitJoinedPinyin', () => {
  it('tách cụm pinyin gõ liền theo âm tiết của câu đúng', async () => {
    const { splitJoinedPinyin } = await import('./answers')
    expect(splitJoinedPinyin(['nizhege', 'zhoumo'], ['ni', 'zhe', 'ge', 'zhou', 'mo'])).toEqual(['ni', 'zhe', 'ge', 'zhou', 'mo'])
    expect(splitJoinedPinyin(['ni', 'hao'], ['ni', 'hao'])).toEqual(['ni', 'hao'])
    expect(splitJoinedPinyin(['nixiang'], ['ni', 'hao'])).toEqual(['ni', 'xiang'])
  })
})
