import { describe, expect, it } from 'vitest'
import { byRisk, dailyReviewCapacity, forgetRisk, isComeback, rampFactor, rampLimit } from './comeback'

const pace = { intro: 25, review: 12, forget: 0.15 }
const now = new Date('2026-12-14T09:00:00')
const daysAgo = (n: number) => new Date(now.getTime() - n * 86_400_000)

describe('dailyReviewCapacity / isComeback', () => {
  it('10 phút ôn được khoảng 43 thẻ', () => {
    expect(dailyReviewCapacity(10, pace)).toBe(43)
  })
  it('chỉ bật khi tồn nhiều hơn mức một ngày', () => {
    const cap = dailyReviewCapacity(10, pace)
    expect(isComeback(10, cap)).toBe(false) // học ngày 1, nghỉ 1 ngày
    expect(isComeback(cap, cap)).toBe(false)
    expect(isComeback(55, cap)).toBe(true) // học 1 tuần, nghỉ 4 ngày
  })
})

describe('rampFactor / rampLimit', () => {
  it('thẻ mới tăng dần 2 → 3 → 5 sau khi hết tồn', () => {
    const last = '2026-12-13'
    const on = (d: string) => rampLimit(5, rampFactor(last, new Date(`${d}T09:00:00`)))
    expect(on('2026-12-13')).toBe(2)
    expect(on('2026-12-14')).toBe(2)
    expect(on('2026-12-15')).toBe(3)
    expect(on('2026-12-16')).toBe(5)
  })
  it('chưa từng tồn đọng thì bình thường; giới hạn 0 vẫn là 0', () => {
    expect(rampFactor(undefined, now)).toBe(1)
    expect(rampLimit(0, 0.4)).toBe(0)
    expect(rampLimit(1, 0.4)).toBe(1)
    expect(rampLimit(5, 0)).toBe(0) // đang tồn: tạm dừng hẳn
  })
})

describe('byRisk', () => {
  it('thẻ sắp quên nhất (trôi lâu so với độ bền) lên trước', () => {
    const fragile = { id: 'fragile', srs: { stability: 1, last_review: daysAgo(4) } }
    const solid = { id: 'solid', srs: { stability: 30, last_review: daysAgo(20) } }
    const mid = { id: 'mid', srs: { stability: 5, last_review: daysAgo(6) } }
    expect(byRisk([solid, mid, fragile], now).map((c) => c.id)).toEqual(['fragile', 'mid', 'solid'])
    expect(forgetRisk(null, now)).toBe(Infinity)
  })
})
