import { describe, expect, it } from 'vitest'
import { FIRST_REVIEW_MAX_DAYS, isShortTerm, reviewCard, waitsForDue } from './fsrs'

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
  it('hỏi lại đúng sau 15 phút → hẹn khoảng 2 ngày', () => {
    const c1 = reviewCard(null, 3, t0, 0.9)
    expect(reviewCard(c1, 3, at(15 * MIN), 0.9).scheduled_days).toBe(2)
  })
  it('bỏ lỡ mốc 15 phút, sáng hôm sau mới hỏi lại mà vẫn nhớ → hẹn đúng 3 ngày', () => {
    const c1 = reviewCard(null, 3, t0, 0.9)
    const morning = at(9 * 60 * MIN)
    const c2 = reviewCard(c1, 3, morning, 0.9)
    expect(c2.scheduled_days).toBe(FIRST_REVIEW_MAX_DAYS)
    expect(c2.due.getTime() - morning.getTime()).toBe(3 * 24 * 60 * MIN)
  })
  it('chỉ áp cho lần ôn đầu của từ mới: các lần sau vẫn theo FSRS', () => {
    const c1 = reviewCard(null, 3, t0, 0.9)
    const c2 = reviewCard(c1, 3, at(9 * 60 * MIN), 0.9)
    const c3 = reviewCard(c2, 3, c2.due, 0.9)
    expect(c3.scheduled_days).toBeGreaterThan(FIRST_REVIEW_MAX_DAYS)
  })
})

describe('thẻ cũ bị quên (giữ như trước)', () => {
  it('quên → hẹn 10 phút, nhưng trong phiên không chờ giờ hẹn, quay lại sau vài thẻ', () => {
    const c1 = reviewCard(null, 3, t0, 0.9)
    const c2 = reviewCard(c1, 3, at(15 * MIN), 0.9)
    expect(waitsForDue(c2)).toBe(false)
    const lapse = at(3 * 24 * 60 * MIN)
    const c3 = reviewCard(c2, 1, lapse, 0.9)
    expect(c3.due.getTime() - lapse.getTime()).toBe(10 * MIN)
  })
  it('từ mới (chưa học / đang học lần đầu) thì chờ đúng giờ hẹn', () => {
    expect(waitsForDue(null)).toBe(true)
    expect(waitsForDue(reviewCard(null, 3, t0, 0.9))).toBe(true)
  })
})
