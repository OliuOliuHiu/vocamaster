import { describe, expect, it } from 'vitest'
import { findKeywordSpan, splitBySpans } from './keywords'

describe('findKeywordSpan', () => {
  it('khớp nguyên văn, không phân biệt hoa thường', () => {
    expect(findKeywordSpan('Long time no see!', 'long time no see', 'en')).toEqual({ start: 0, end: 16 })
  })
  it('tiếng Anh: khớp dạng biến đổi và trọn từ', () => {
    const text = "I couldn't afford it."
    expect(findKeywordSpan(text, 'afford', 'en')).toEqual({ start: 11, end: 17 })
    expect(findKeywordSpan('She was proud of you.', 'be', 'en')).toEqual({ start: 4, end: 7 })
    expect(findKeywordSpan('That was affordable.', 'afford', 'en')).toBeNull()
  })
  it('tiếng Trung: khớp chuỗi con', () => {
    expect(findKeywordSpan('我觉得还可以。', '还可以', 'zh')).toEqual({ start: 3, end: 6 })
    expect(findKeywordSpan('我觉得还可以。', '经验', 'zh')).toBeNull()
  })
})

describe('splitBySpans', () => {
  it('chia đoạn và bỏ span chồng nhau', () => {
    const parts = splitBySpans('abcdef', [
      { start: 1, end: 3 },
      { start: 2, end: 4 },
      { start: 4, end: 6 },
    ])
    expect(parts.map((p) => [p.text, !!p.span])).toEqual([
      ['a', false],
      ['bc', true],
      ['d', false],
      ['ef', true],
    ])
  })
})
