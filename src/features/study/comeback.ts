/**
 * "Quay lại nhẹ nhàng": khi bài ôn tồn nhiều hơn một ngày học bình thường làm được
 * (thường do nghỉ vài ngày), không bắt ôn hết một lần:
 * - tạm dừng thẻ mới cho tới khi tồn đọng về mức bình thường;
 * - ôn trước thẻ sắp quên nhất, thẻ đã nhớ chắc lùi lại (trễ vài ngày vẫn ổn);
 * - mỗi ngày chỉ ôn vừa mục tiêu thời gian → phần tồn tự chia ra vài ngày;
 * - hết tồn thì thẻ mới quay lại từ từ (vd. 2 → 3 → 5 từ).
 * Hàm thuần, dễ kiểm thử.
 */
import type { Card } from 'ts-fsrs'
import { cardCosts, type Pace } from './time'

/** Số thẻ ôn một ngày học bình thường làm được: cả mục tiêu thời gian chỉ dành cho ôn. */
export function dailyReviewCapacity(dailyMinutes: number, pace: Pace): number {
  return Math.max(1, Math.floor((Math.max(1, dailyMinutes) * 60) / cardCosts(pace).due))
}

/** Bật chế độ quay lại nhẹ nhàng khi số thẻ cần ôn vượt mức một ngày làm được. */
export function isComeback(dueCount: number, capacity: number): boolean {
  return dueCount > capacity
}

/** Tỉ lệ số thẻ mới mỗi ngày sau khi hết tồn, theo số ngày kể từ ngày cuối còn tồn. */
const RAMP = [0.4, 0.4, 0.6]

/** Hệ số thẻ mới hôm nay (1 = bình thường). lastComebackDay: dayKey của ngày gần nhất còn tồn đọng. */
export function rampFactor(lastComebackDay: string | undefined, now: Date): number {
  if (!lastComebackDay) return 1
  const [y, m, d] = lastComebackDay.split('-').map(Number)
  const last = new Date(y, m - 1, d)
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const days = Math.round((today.getTime() - last.getTime()) / 86_400_000)
  return days >= 0 && days < RAMP.length ? RAMP[days] : 1
}

/** Số thẻ mới sau khi nhân hệ số (0 = tạm dừng); đang tăng dần thì ít nhất 1. */
export function rampLimit(limit: number, factor: number): number {
  if (factor <= 0) return 0
  return factor >= 1 || limit <= 0 ? limit : Math.max(1, Math.round(limit * factor))
}

/**
 * Mức nguy cơ quên: thời gian đã trôi so với độ bền trí nhớ (FSRS stability).
 * Khả năng nhớ giảm dần theo tỉ lệ này, nên tỉ lệ càng lớn càng sắp quên.
 */
export function forgetRisk(srs: Pick<Card, 'stability' | 'last_review'> | null | undefined, now: Date): number {
  if (!srs?.last_review) return Infinity
  const elapsedDays = (now.getTime() - new Date(srs.last_review).getTime()) / 86_400_000
  return elapsedDays / Math.max(srs.stability, 0.01)
}

/** Sắp xếp thẻ đến hạn: sắp quên nhất trước. */
export function byRisk<T extends { srs: Pick<Card, 'stability' | 'last_review'> | null }>(cards: T[], now: Date): T[] {
  return cards
    .map((c) => ({ c, r: forgetRisk(c.srs, now) }))
    .sort((a, b) => b.r - a.r)
    .map((x) => x.c)
}
