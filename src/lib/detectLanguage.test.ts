import { describe, expect, it } from 'vitest'
import { detectLanguage } from './detectLanguage'

describe('detectLanguage', () => {
  it('nhận diện tiếng Anh', () => {
    expect(detectLanguage('afford')).toBe('en')
    expect(detectLanguage("  I'm on my way!  ")).toBe('en')
  })

  it('nhận diện tiếng Trung, kể cả khi lẫn chữ Latin', () => {
    expect(detectLanguage('经验')).toBe('zh')
    expect(detectLanguage('我们去打 call 吧')).toBe('zh')
  })

  it('trả về unknown khi rỗng hoặc chỉ có ký hiệu', () => {
    expect(detectLanguage('')).toBe('unknown')
    expect(detectLanguage('   ')).toBe('unknown')
    expect(detectLanguage('123 !?')).toBe('unknown')
  })
})
