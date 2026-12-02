import { describe, expect, it } from 'vitest'
import { bookmarkletCode, captureLanguage, cleanCaptured, isSingleWord, splitSentences } from './capture'

describe('cleanCaptured', () => {
  it('bỏ khoảng trắng thừa và ngoặc kép bao ngoài', () => {
    expect(cleanCaptured('  “I’m on my   way.”\n')).toBe('I’m on my way.')
    expect(cleanCaptured('「你先忙吧。」')).toBe('你先忙吧。')
  })
})

describe('splitSentences', () => {
  it('tiếng Anh, giữ Mr.', () => {
    expect(splitSentences('Hi Mr. Smith. How are you? I am fine!', 'en')).toEqual(['Hi Mr. Smith.', 'How are you?', 'I am fine!'])
  })
  it('tiếng Trung', () => {
    expect(splitSentences('你好！最近怎么样？我觉得还可以。', 'zh')).toEqual(['你好！', '最近怎么样？', '我觉得还可以。'])
  })
  it('xuống dòng là ranh giới, bỏ dòng chỉ có ký hiệu', () => {
    expect(splitSentences('Line one\n---\nLine two', 'en')).toEqual(['Line one', 'Line two'])
  })
})

describe('captureLanguage / bookmarklet', () => {
  it('nhận diện ngôn ngữ', () => {
    expect(captureLanguage('没问题')).toBe('zh')
    expect(captureLanguage('123', 'zh')).toBe('zh')
  })
  it('bookmarklet trỏ về trang chia sẻ', () => {
    const code = bookmarkletCode('https://example.app')
    expect(code.startsWith('javascript:')).toBe(true)
    expect(code).toContain('https://example.app/share?text=')
  })
})

describe('isSingleWord', () => {
  it('một từ thì là thẻ từ, câu thì không', () => {
    expect(isSingleWord('要', 'zh')).toBe(true)
    expect(isSingleWord('我走了', 'zh')).toBe(false)
    expect(isSingleWord('你先忙吧。', 'zh')).toBe(false)
    expect(isSingleWord("don't", 'en')).toBe(true)
    expect(isSingleWord('no cap', 'en')).toBe(false)
  })
})
