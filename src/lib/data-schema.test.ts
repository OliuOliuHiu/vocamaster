import { describe, expect, it } from 'vitest'
import { appLevel } from './data-schema'

describe('appLevel', () => {
  it('từ HSK 2.0 cấp 1–4 mà HSK 3.0 xếp lên 5, 6, 7–9 thì gắn theo cấp cũ', () => {
    expect(appLevel({ level: 'HSK7-9', oldHskLevel: 4 })).toBe('HSK4')
    expect(appLevel({ level: 'HSK5', oldHskLevel: 2 })).toBe('HSK2')
    expect(appLevel({ level: 'HSK6', oldHskLevel: 3 })).toBe('HSK3')
  })
  it('giữ nguyên cấp HSK 1–4, cấp tiếng Anh, và cấp cao không có cấp cũ trong 1–4', () => {
    expect(appLevel({ level: 'HSK2', oldHskLevel: 5 })).toBe('HSK2')
    expect(appLevel({ level: 'B1' })).toBe('B1')
    expect(appLevel({ level: 'HSK7-9' })).toBe('HSK7-9')
    expect(appLevel({ level: 'HSK6', oldHskLevel: 6 })).toBe('HSK6')
  })
})
