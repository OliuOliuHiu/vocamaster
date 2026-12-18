import { describe, expect, it } from 'vitest'
import { isShortTerm, reviewCard } from './fsrs'

const MIN = 60_000
const t0 = new Date('2026-12-17T22:00:00')
const at = (ms: number) => new Date(t0.getTime() + ms)

describe('bước học từ mới', () => {
  it('làm quen "Được" → hẹn hỏi lại sau 15 phút, vẫn trong phiên', () => {
    const c = reviewCard(null, 3, t0, 0.9)
    expect(c.due.getTime() - t0.getTime()).toBe(15 * MIN)
    expect(isShortTerm(c, t0)).toBe(true)
  })
  it('"Quên" → quay lại sau khoảng 1 phút', () => {
    const c = reviewCard(null, 1, t0, 0.9)
    expect(c.due.getTime() - t0.getTime()).toBe(1 * MIN)
  })
  it('hỏi lại đúng sau 15 phút → rời phiên, hẹn ngày', () => {
    const c1 = reviewCard(null, 3, t0, 0.9)
    const c2 = reviewCard(c1, 3, at(15 * MIN), 0.9)
    expect(isShortTerm(c2, at(15 * MIN))).toBe(false)
  })
  it('bỏ lỡ mốc 15 phút, sáng hôm sau mới hỏi lại mà vẫn nhớ → hẹn xa hơn', () => {
    const c1 = reviewCard(null, 3, t0, 0.9)
    const soon = reviewCard(c1, 3, at(15 * MIN), 0.9)
    const nextDay = reviewCard(c1, 3, at(9 * 60 * MIN), 0.9)
    expect(nextDay.scheduled_days).toBeGreaterThan(soon.scheduled_days)
  })
})
