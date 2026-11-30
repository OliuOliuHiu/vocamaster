import { describe, expect, it } from 'vitest'
import type { ReviewLog } from '@/db/types'
import { computeProgress } from './useProgress'
import { reviewsPerDay, streaks } from './stats'
import { levelInfo, totalXp } from './level'

/** Lịch sử lớn, giả lập: `days` ngày, có ngày nghỉ, có lượt ghi kèm từ khóa và lượt không chấm. */
function history(days: number, perDay: number, now: Date): ReviewLog[] {
  const logs: ReviewLog[] = []
  let seed = 7
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
  for (let d = days; d >= 0; d--) {
    if (d % 9 === 4) continue // ngày nghỉ
    for (let i = 0; i < perDay; i++) {
      const at = new Date(now.getFullYear(), now.getMonth(), now.getDate() - d, 8, 0, i)
      const r = rnd()
      logs.push({
        cardId: `c${i}`,
        cardType: 'word',
        at,
        exercise: 'cloze',
        rating: r < 0.05 ? null : r < 0.25 ? 1 : 3,
        correct: r >= 0.25,
        ladderBefore: 1,
        ladderAfter: 1,
        durationMs: 8000,
        ...(r > 0.9 ? { viaSentenceId: 's1' } : {}),
      })
    }
  }
  return logs
}

describe('tiến độ dùng chung (XP, chuỗi ngày)', () => {
  const now = new Date(2026, 10, 15, 20)

  it('một lượt duyệt cho cùng kết quả với các hàm cũ', () => {
    const logs = history(400, 60, now)
    const p = computeProgress(logs, now)
    const old = streaks(new Set(reviewsPerDay(logs).keys()), now)
    const start = new Date(2026, 10, 15)
    expect(p.level).toEqual(levelInfo(totalXp(logs)))
    expect(p.streak).toBe(old.current)
    expect(p.longest).toBe(old.longest)
    expect(p.xpToday).toBe(totalXp(logs.filter((l) => l.at >= start)))
    expect([...p.perDay]).toEqual([...reviewsPerDay(logs)])
    expect(p.studiedToday).toBe(true)
  })

  it('hôm nay chưa học vẫn giữ chuỗi tới hôm qua; lượt ghi kèm không tạo ngày học', () => {
    const y = new Date(2026, 10, 14, 9)
    const logs: ReviewLog[] = [
      { cardId: 'a', cardType: 'word', at: y, exercise: 'cloze', rating: 3, correct: true, ladderBefore: 1, ladderAfter: 1 },
      { cardId: 'a', cardType: 'word', at: now, exercise: 'cloze', rating: null, correct: true, ladderBefore: 1, ladderAfter: 1, viaSentenceId: 's' },
    ]
    const p = computeProgress(logs, now)
    expect(p).toMatchObject({ streak: 1, studiedToday: false, xpToday: 0 })
    expect(p.level.xp).toBe(10)
  })

  it('đo: lịch sử 400 ngày × 250 lượt (≈90.000 log)', () => {
    const logs = history(400, 250, now)
    const t0 = performance.now()
    computeProgress(logs, now)
    const once = performance.now() - t0
    const t1 = performance.now()
    // Cách cũ: Layout + Trang chủ (useProgress) + Trang chủ (tính lại) = 3 lượt đọc và tính
    for (let i = 0; i < 3; i++) {
      totalXp(logs)
      streaks(new Set(reviewsPerDay(logs).keys()), now)
      totalXp(logs.filter((l) => l.at >= new Date(2026, 10, 15)))
    }
    const before = performance.now() - t1
    console.log(`[đo] ${logs.length} log: dùng chung ${once.toFixed(1)} ms, cách cũ (3 nơi) ${before.toFixed(1)} ms (chỉ phần tính, chưa gồm đọc IndexedDB)`)
    expect(once).toBeLessThan(before)
  })
})
