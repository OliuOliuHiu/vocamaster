import { describe, expect, it } from 'vitest'
import { matchesSourcePinyin, syllablesInSentence } from './pinyin'

describe('matchesSourcePinyin', () => {
  it('khớp chính xác', () => {
    expect(matchesSourcePinyin('jīng yàn', ['jīng', 'yàn'])).toBe(true)
  })
  it('thanh nhẹ ở nguồn khớp mọi thanh', () => {
    expect(matchesSourcePinyin('ài ren', ['ài', 'rén'])).toBe(true)
    expect(matchesSourcePinyin('bù kè qi', ['bù', 'kè', 'qì'])).toBe(true)
  })
  it('khác âm đọc thì không khớp', () => {
    expect(matchesSourcePinyin('háng', ['xíng'])).toBe(false)
  })
})

describe('syllablesInSentence', () => {
  it('lấy âm tiết của từ trong câu', () => {
    expect(syllablesInSentence('他很有经验。', '经验')).toEqual([['jīng', 'yàn']])
  })
})
