import { describe, expect, it } from 'vitest'
import { defaultLanguage } from './useDefaultLanguage'

describe('defaultLanguage', () => {
  it('chỉ một ngôn ngữ có bộ bật → ngôn ngữ đó', () => {
    expect(defaultLanguage([{ language: 'zh', enabled: true }, { language: 'en', enabled: false }])).toBe('zh')
    expect(defaultLanguage([{ language: 'en', enabled: true }], 'zh')).toBe('en')
    expect(defaultLanguage([{ language: 'zh', enabled: true }], 'en')).toBe('zh')
  })
  it('bật cả hai → theo ngôn ngữ vừa thao tác', () => {
    const both = [
      { language: 'en' as const, enabled: true },
      { language: 'zh' as const, enabled: true },
    ]
    expect(defaultLanguage(both, 'zh')).toBe('zh')
    expect(defaultLanguage(both, 'en')).toBe('en')
    expect(defaultLanguage(both)).toBe('en')
  })
  it('chưa bật gì → ngôn ngữ vừa thao tác, không có thì tiếng Anh', () => {
    expect(defaultLanguage([], 'zh')).toBe('zh')
    expect(defaultLanguage([])).toBe('en')
  })
})
