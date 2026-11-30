import { describe, expect, it } from 'vitest'
import { starterRank } from './starter'

describe('thứ tự cho người mới học tiếng Trung', () => {
  it('chào hỏi trước, trợ từ trừu tượng sau, từ ngoài bộ xếp cuối', () => {
    const r = (word: string) => starterRank({ language: 'zh', word })
    expect(r('你')).toBeLessThan(r('的'))
    expect(r('的')).toBeLessThan(r('就'))
    expect(starterRank({ language: 'en', word: 'last' })).toBe(0)
  })
})
