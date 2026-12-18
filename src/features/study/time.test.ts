import { describe, expect, it } from 'vitest'
import { EXTRA_ROUND_SEC, countedMs, dailyGoal, estimateSessionMinutes, forgetRate, minutesStudied, newCardsForMinutes, planByTime, secondsPerCard, secondsStudied, sessionBudgetSec } from './time'

const at = new Date('2026-11-04T10:00:00')
const log = (exercise: string, durationMs?: number, extra: object = {}) => ({ at, exercise, durationMs, ...extra })

describe('secondsPerCard', () => {
  it('dùng mặc định khi chưa có lịch sử', () => {
    expect(secondsPerCard([])).toEqual({ intro: 25, review: 12 })
  })
  it('lấy trung vị, tách thẻ làm quen và thẻ ôn', () => {
    const logs = [log('intro', 20_000), log('intro', 30_000), log('cloze', 6_000), log('cloze', 8_000), log('cloze', 10_000)]
    expect(secondsPerCard(logs)).toEqual({ intro: 25, review: 8 })
  })
  it('cắt lượt quá dài và bỏ lượt ghi kèm từ khóa', () => {
    const logs = [log('cloze', 10 * 60_000), log('cloze', 5_000, { viaSentenceId: 's1' })]
    expect(secondsPerCard(logs).review).toBe(90)
  })
})

describe('estimateSessionMinutes', () => {
  it('0 thẻ thì 0 phút', () => {
    expect(estimateSessionMinutes(0, 0, [])).toBe(0)
  })
  it('thẻ mới tốn thời gian hơn thẻ ôn', () => {
    // 10 thẻ mới × (25 + 2×12) giây = 490 giây ≈ 8 phút
    expect(estimateSessionMinutes(0, 10, [])).toBe(8)
    // 30 thẻ ôn × 12 giây = 6 phút
    expect(estimateSessionMinutes(30, 0, [])).toBe(6)
  })
  it('ít nhất 1 phút', () => {
    expect(estimateSessionMinutes(1, 0, [])).toBe(1)
  })
  it('tính cả câu đi kèm của từ mới', () => {
    // 10 thẻ mới (490 giây) + 10 câu đi kèm × (25 + 12) giây = 860 giây ≈ 14 phút
    expect(estimateSessionMinutes(0, 10, [], 10)).toBe(14)
  })
})

describe('newCardsForMinutes', () => {
  it('số thẻ mới khớp lại với số phút ước lượng', () => {
    for (const m of [5, 10, 15, 20]) {
      const { words, sentences } = newCardsForMinutes(m)
      const est = estimateSessionMinutes(0, words + sentences, [], words)
      expect(Math.abs(est - m)).toBeLessThanOrEqual(2)
    }
  })
})

describe('minutesStudied', () => {
  it('chỉ cộng lượt từ mốc thời gian', () => {
    const old = { at: new Date('2026-11-03T10:00:00'), exercise: 'cloze', durationMs: 600_000 }
    const logs = [old, log('cloze', 60_000), log('intro', 90_000), log('cloze', 30_000)]
    expect(minutesStudied(logs, new Date('2026-11-04T00:00:00'))).toBe(3)
  })
})

describe('mục tiêu thời gian hôm nay', () => {
  it('đạt khi đủ số phút, còn thiếu bao nhiêu giây', () => {
    expect(dailyGoal(599, 10)).toMatchObject({ goalSec: 600, reached: false, remainingSec: 1 })
    expect(dailyGoal(600, 10)).toMatchObject({ reached: true, remainingSec: 0 })
  })
  it('khớp với minutesStudied (làm tròn xuống)', () => {
    const since = new Date('2026-11-04T00:00:00')
    const logs = [log('cloze', 50_000), log('intro', 70_000)]
    expect(secondsStudied(logs, since)).toBe(120)
    expect(minutesStudied(logs, since)).toBe(2)
    expect(dailyGoal(secondsStudied(logs, since), 2).reached).toBe(true)
  })
  it('thẻ làm quen có tập tô chữ được tính đủ thời gian, không bị cắt ở 90 giây', () => {
    // 2 từ mới, mỗi từ ~4 phút (đoán nghĩa, xem ví dụ, tô chữ, câu hỏi) + 2 phút ôn = 10 phút thật
    const since = new Date('2026-11-04T00:00:00')
    const logs = [log('intro', 240_000), log('intro', 240_000), log('cloze', 60_000), log('choice', 60_000)]
    expect(secondsStudied(logs, since)).toBe(600)
    expect(dailyGoal(secondsStudied(logs, since), 10).reached).toBe(true)
  })
  it('một lượt vẫn có chặn trên an toàn (10 phút)', () => {
    expect(countedMs(240_000)).toBe(240_000)
    expect(countedMs(60 * 60_000)).toBe(10 * 60_000)
    expect(countedMs(undefined)).toBe(0)
  })
  it('ngân sách phiên: phần còn thiếu; đã đạt thì một lượt học thêm', () => {
    expect(sessionBudgetSec(dailyGoal(200, 10))).toBe(400)
    expect(sessionBudgetSec(dailyGoal(900, 10))).toBe(EXTRA_ROUND_SEC)
  })
})

describe('forgetRate', () => {
  it('mặc định 15% khi ít dữ liệu, bỏ lượt làm quen', () => {
    expect(forgetRate([log('intro', 1000, { rating: 1 })])).toBe(0.15)
  })
  it('tính tỉ lệ quên ở thẻ ôn, kẹp trong 5–50%', () => {
    const logs = Array.from({ length: 20 }, (_, i) => log('cloze', 1000, { rating: i < 5 ? 1 : 3 }))
    expect(forgetRate(logs)).toBe(0.25)
    expect(forgetRate(logs.map((l) => ({ ...l, rating: 3 as const })))).toBe(0.05)
  })
})

describe('planByTime', () => {
  const pace = { intro: 25, review: 12, forget: 0 }
  const fresh = (n: number, kind: 'word' | 'sentence' = 'word') => Array.from({ length: n }, (_, i) => ({ card: `${kind}${i}`, kind }))

  it('thẻ đến hạn trước, thẻ mới lấp phần còn lại', () => {
    // 10 thẻ ôn = 120 giây; còn 180 giây: 2 từ mới (86 giây/từ)
    const p = planByTime({ budgetSec: 300, due: Array.from({ length: 10 }, (_, i) => `d${i}`), fresh: fresh(5), pace })
    expect(p.due).toHaveLength(10)
    expect(p.fresh).toHaveLength(2)
    expect(p.seconds).toBe(120 + 2 * 86)
  })
  it('bài ôn vượt thời gian thì cắt bớt và không thêm bài mới', () => {
    const p = planByTime({ budgetSec: 60, due: Array.from({ length: 50 }, (_, i) => `d${i}`), fresh: fresh(5), pace })
    expect(p.due).toHaveLength(5)
    expect(p.fresh).toHaveLength(0)
  })
  it('tính chi phí lượt ôn lại khi quên', () => {
    const p = planByTime({ budgetSec: 60, due: Array.from({ length: 50 }, (_, i) => `d${i}`), fresh: [], pace: { ...pace, forget: 0.25 } })
    expect(p.due).toHaveLength(4) // 15 giây/thẻ
  })
  it('từ mới không vừa thì vẫn lấy câu mới rẻ hơn', () => {
    // còn 60 giây: từ mới (86) không vừa, câu mới (49) vừa
    const p = planByTime({ budgetSec: 60 + 86, due: [], fresh: [...fresh(2), ...fresh(1, 'sentence')], pace })
    expect(p.fresh.map((f) => f.kind)).toEqual(['word', 'sentence'])
  })
  it('luôn có ít nhất một thẻ nếu còn bài', () => {
    expect(planByTime({ budgetSec: 0, due: [], fresh: fresh(3), pace }).fresh).toHaveLength(1)
    expect(planByTime({ budgetSec: 0, due: [], fresh: [], pace }).seconds).toBe(0)
  })
})
