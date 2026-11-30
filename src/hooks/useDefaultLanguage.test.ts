import { describe, expect, it } from 'vitest'
import { defaultLanguage } from './useDefaultLanguage'

describe('defaultLanguage', () => {
  it('chọn tiếng Trung khi chỉ bật bộ tiếng Trung', () => {
    expect(defaultLanguage([{ language: 'zh', enabled: true }, { language: 'en', enabled: false }])).toBe('zh')
  })
  it('giữ tiếng Anh khi bật tiếng Anh, bật cả hai, hoặc chưa bật gì', () => {
    expect(defaultLanguage([{ language: 'en', enabled: true }])).toBe('en')
    expect(defaultLanguage([{ language: 'en', enabled: true }, { language: 'zh', enabled: true }])).toBe('en')
    expect(defaultLanguage([])).toBe('en')
  })
})
