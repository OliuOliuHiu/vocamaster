import { describe, expect, it } from 'vitest'
import { containsChineseWord, countHanzi, normalizePinyin, pinyinToneless, segmentChinese } from './chinese'

describe('segmentChinese', () => {
  it('tách từ và bỏ dấu câu', () => {
    const seg = segmentChinese('我觉得还可以，你先忙吧。')
    expect(seg).toContain('觉得')
    expect(seg).not.toContain('，')
  })
})

describe('containsChineseWord', () => {
  it('từ nhiều chữ', () => {
    expect(containsChineseWord('他很有经验。', '经验')).toBe(true)
    expect(containsChineseWord('他很有经历。', '经验')).toBe(false)
  })
  it('từ một chữ phải là token riêng, trừ token gộp không có trong từ điển', () => {
    const dict = new Set(['目标', '目的'])
    const isWord = (t: string) => dict.has(t)
    expect(containsChineseWord('这是我的书。', '的', isWord)).toBe(true)
    expect(containsChineseWord('你的目标是什么？', '目', isWord)).toBe(false)
    expect(containsChineseWord('他的目的是什么？', '的', isWord)).toBe(true)
    expect(containsChineseWord('目的是什么？', '的', isWord)).toBe(false)
  })
})

describe('pinyin', () => {
  it('bỏ dấu thanh', () => {
    expect(pinyinToneless('Nǐ hǎo')).toBe('nihao')
    expect(pinyinToneless('lǜ sè')).toBe('lvse')
  })
  it('chuẩn hóa giữ dấu', () => {
    expect(normalizePinyin('jīng yàn')).toBe(normalizePinyin('jīngyàn'))
    expect(normalizePinyin("Xī'ān")).toBe('xīān')
  })
  it('đếm chữ Hán', () => {
    expect(countHanzi('我有3个apple。')).toBe(3)
  })
})

describe('thanh điệu', () => {
  it('tách và đặt dấu thanh', async () => {
    const { applyTone, splitTone } = await import('./chinese')
    expect(splitTone('hǎo')).toEqual({ base: 'hao', tone: 3 })
    expect(splitTone('ma')).toEqual({ base: 'ma', tone: 5 })
    expect(applyTone('hao', 3)).toBe('hǎo')
    expect(applyTone('dou', 1)).toBe('dōu')
    expect(applyTone('gui', 4)).toBe('guì')
    expect(applyTone('lü', 4)).toBe('lǜ')
    expect(applyTone('xue', 2)).toBe('xué')
  })
  it('sinh phương án sai thanh, không trùng đáp án', async () => {
    const { toneVariants } = await import('./chinese')
    const v = toneVariants('jīng yàn', 3, () => 0.37)
    expect(v.length).toBeGreaterThan(0)
    expect(v).not.toContain('jīng yàn')
    expect(new Set(v).size).toBe(v.length)
    for (const x of v) expect(x.split(' ')).toHaveLength(2)
  })
})

describe('numericToMarks', () => {
  it('đổi pinyin số sang có dấu', async () => {
    const { numericToMarks } = await import('./chinese')
    expect(numericToMarks('jing1 yan4')).toBe('jīng yàn')
    expect(numericToMarks('lu:4 se4')).toBe('lǜ sè')
    expect(numericToMarks('ma5')).toBe('ma')
    expect(numericToMarks('Bei3 jing1')).toBe('Běi jīng')
  })
})
