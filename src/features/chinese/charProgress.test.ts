import { describe, expect, it } from 'vitest'
import { hanChars, handwritingOn, untraced, unwritten } from './charProgress'

describe('tiến độ chữ Hán', () => {
  const p = { 我: { tracedAt: '2026-11-10' }, 你: { tracedAt: '2026-11-10', writtenAt: '2026-11-10' } }
  it('tách chữ không trùng, bỏ ký tự không phải chữ Hán', () => {
    expect(hanChars('谢谢！')).toEqual(['谢'])
  })
  it('học 我们 sau 我: chỉ cần tô 们, nhưng cả hai chữ vẫn chưa tự viết', () => {
    expect(untraced('我们', p)).toEqual(['们'])
    expect(unwritten('我们', p)).toEqual(['我', '们'])
    expect(unwritten('你', p)).toEqual([])
  })
  it('mặc định chỉ luyện viết HSK 1–2', () => {
    expect(handwritingOn('hsk12', 'HSK1')).toBe(true)
    expect(handwritingOn('hsk12', 'HSK3')).toBe(false)
    expect(handwritingOn('all', 'HSK4')).toBe(true)
    expect(handwritingOn('off', 'HSK1')).toBe(false)
  })
})
