import { describe, expect, it } from 'vitest'
import { matchesSourcePinyin, syllablesInSentence } from './pinyin'
import { erhuaWords, sentencePinyin as sp, syllablesInSentence as syl } from './pinyin'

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

describe('từ nhi hóa', () => {
  const erhua = erhuaWords([{ word: '这儿', pinyin: 'zhè r' }, { word: '一点儿', pinyin: 'yī diǎn r' }, { word: '女儿', pinyin: 'nǚ ér' }])
  it('chỉ lấy từ có pinyin nguồn kết thúc bằng r', () => expect([...erhua].sort()).toEqual(['一点儿', '这儿']))
  it('儿 cuối từ nhi hóa đọc là r, giữ biến điệu; 女儿/儿子 không đổi', () => {
    expect(sp('你在这儿等我一点儿，女儿和儿子呢？', erhua)).toBe('nǐ zài zhè r děng wǒ yì diǎn r, nǚ ér hé ér zi ne?'.replace(',', '，').replace('?', '？'))
    expect(sp('我是Tom。', erhua)).toBe(sp('我是Tom。'))
  })
  it('kiểm tra pinyin nguồn dùng cùng quy tắc', () => expect(syl('你在这儿吗？', '这儿', erhua)).toEqual([['zhè', 'r']]))
})
