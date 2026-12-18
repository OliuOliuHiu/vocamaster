import { describe, expect, it } from 'vitest'
import { createEmptyCard } from 'ts-fsrs'
import type { ReviewLog } from '@/db/types'
import { dayKey, dueRecall, forecast, heatmap, isKnownWord, ladderDistribution, retentionRate, reviewsPerDay, speakingTrend, streaks } from './stats'

const at = (s: string) => new Date(`${s}T10:00:00`)
const log = (date: string, over: Partial<ReviewLog> = {}): ReviewLog => ({
  cardId: 'c', cardType: 'word', at: at(date), exercise: 'cloze', rating: 3, correct: true, ladderBefore: 1, ladderAfter: 1, ...over,
})

describe('streaks', () => {
  it('chuỗi hiện tại không đứt khi hôm nay chưa học', () => {
    const days = new Set(['2026-11-01', '2026-10-31', '2026-10-30', '2026-10-27'])
    expect(streaks(days, at('2026-11-02'))).toEqual({ current: 3, longest: 3 })
  })
  it('bỏ trọn một ngày thì chuỗi về 0', () => {
    expect(streaks(new Set(['2026-10-30']), at('2026-11-02')).current).toBe(0)
  })
  it('chuỗi qua tháng', () => {
    expect(streaks(new Set(['2026-10-31', '2026-11-01', '2026-11-02']), at('2026-11-02'))).toEqual({ current: 3, longest: 3 })
  })
})

describe('reviewsPerDay / heatmap', () => {
  it('đếm lượt theo ngày, bỏ lượt ghi thêm cho từ khóa', () => {
    const m = reviewsPerDay([log('2026-11-02'), log('2026-11-02'), log('2026-11-02', { viaSentenceId: 's' }), log('2026-11-01')])
    expect(m.get('2026-11-02')).toBe(2)
    expect(m.get('2026-11-01')).toBe(1)
  })
  it('lưới tuần, ô cuối là hôm nay, mức đậm 0–4', () => {
    const cols = heatmap(new Map([['2026-11-02', 8], ['2026-11-01', 2]]), at('2026-11-02'), 4)
    expect(cols).toHaveLength(4)
    const last = cols.at(-1)!
    expect(last.at(-1)).toMatchObject({ date: '2026-11-02', count: 8, level: 4 })
    expect(cols.flat().find((c) => c.date === '2026-11-01')?.level).toBe(1)
  })
})

describe('forecast', () => {
  it('thẻ quá hạn dồn vào hôm nay, ngoài 7 ngày bị bỏ', () => {
    const f = forecast([at('2026-10-20'), at('2026-11-02'), at('2026-11-03'), at('2026-12-01')], at('2026-11-02'))
    expect(f[0]).toMatchObject({ label: 'Hôm nay', count: 2 })
    expect(f[1]).toMatchObject({ label: 'Mai', count: 1 })
    expect(f.reduce((s, x) => s + x.count, 0)).toBe(3)
  })
})

describe('tỉ lệ nhớ, điểm nói, bậc thang', () => {
  it('tỉ lệ nhớ bỏ lượt làm quen và lượt ghi thêm', () => {
    expect(retentionRate([log('2026-11-02', { rating: 3 }), log('2026-11-02', { rating: 1 }), log('2026-11-02', { exercise: 'intro', rating: 1 })])).toBe(0.5)
    expect(retentionRate([])).toBeNull()
  })
  it('nhớ khi đến hạn: bỏ lần hỏi lại trong buổi, chỉ tính lượt cách lượt trước ≥ 4 giờ', () => {
    const t = (s: string) => new Date(s)
    const L = (id: string, when: string, over: Partial<ReviewLog> = {}) => log('2026-11-01', { cardId: id, at: t(when), ...over })
    const history = [
      L('a', '2026-11-01T22:00:00', { exercise: 'intro' }),
      L('a', '2026-11-01T22:15:00', { rating: 3 }), // hỏi lại trong buổi: không tính
      L('a', '2026-11-03T08:00:00', { rating: 3 }), // đến hạn, nhớ
      L('b', '2026-11-01T22:00:00', { exercise: 'intro' }),
      L('b', '2026-11-02T07:00:00', { rating: 1 }), // sáng hôm sau, quên
      L('b', '2026-11-02T07:02:00', { rating: 3 }), // ôn lại ngay: không tính
      L('c', '2026-11-02T07:00:00', { rating: 3, viaSentenceId: 's' }), // ghi kèm câu: bỏ
    ]
    expect(dueRecall(history, t('2026-11-01T00:00:00'))).toEqual({ rate: 0.5, count: 2 })
    expect(dueRecall(history, t('2026-11-03T00:00:00'))).toEqual({ rate: 1, count: 1 })
    expect(dueRecall([], t('2026-11-01T00:00:00'))).toEqual({ rate: null, count: 0 })
  })
  it('điểm nói trung bình theo tuần', () => {
    const t = speakingTrend([log('2026-11-02', { speechScore: 0.8 }), log('2026-11-03', { speechScore: 1 }), log('2026-10-27', { speechScore: 0.5 })])
    expect(t).toEqual([
      { week: '26/10', score: 50, count: 1 },
      { week: '02/11', score: 90, count: 2 },
    ])
  })
  it('phân bố bậc và "đã biết"', () => {
    const srs = createEmptyCard()
    expect(ladderDistribution([{ ladderLevel: 2, correctStreak: 0, srs }, { ladderLevel: 0, correctStreak: 0, srs: null }])).toEqual({ 0: 0, 1: 0, 2: 1, 3: 0, 4: 0 })
    const base = { mastery: { meaning: false, typed: false, spoken: false }, ladderLevel: 1 as const, srs }
    expect(isKnownWord(base)).toBe(false)
    expect(isKnownWord({ ...base, ladderLevel: 3 })).toBe(true)
    expect(isKnownWord({ ...base, knownAt: new Date() })).toBe(true)
  })
  it('dayKey theo giờ địa phương', () => {
    expect(dayKey(new Date(2026, 0, 5, 23, 30))).toBe('2026-01-05')
  })
})
