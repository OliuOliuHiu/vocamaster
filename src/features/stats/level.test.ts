import { describe, expect, it } from 'vitest'
import { levelInfo, totalXp, xpForLevel, xpOf } from './level'

describe('xp', () => {
  it('nhớ được 10, quên 4, lượt ghi nhận kèm 0', () => {
    expect(xpOf({ rating: 3, correct: true })).toBe(10)
    expect(xpOf({ rating: 1, correct: false })).toBe(4)
    expect(xpOf({ rating: null, correct: true })).toBe(0)
    expect(xpOf({ rating: 3, correct: true, viaSentenceId: 's1' })).toBe(0)
    expect(totalXp([{ rating: 4, correct: true }, { rating: 1, correct: false }])).toBe(14)
  })
})

describe('levelInfo', () => {
  it('bắt đầu ở cấp 1, Học trò', () => {
    const l = levelInfo(0)
    expect(l).toMatchObject({ level: 1, into: 0, span: 100, toNext: 100, progress: 0, title: 'Học trò' })
    expect(l.nextRank).toEqual({ title: 'Thư sinh', from: 3 })
  })

  it('lên cấp đúng tại ngưỡng', () => {
    expect(levelInfo(99).level).toBe(1)
    expect(levelInfo(100).level).toBe(2)
    expect(levelInfo(299).level).toBe(2)
    expect(levelInfo(300)).toMatchObject({ level: 3, title: 'Thư sinh', into: 0, span: 300 })
  })

  it('khớp với xpForLevel ở mọi cấp', () => {
    for (let lv = 1; lv <= 60; lv++) {
      expect(levelInfo(xpForLevel(lv)).level).toBe(lv)
      if (lv > 1) expect(levelInfo(xpForLevel(lv) - 1).level).toBe(lv - 1)
    }
  })

  it('Trạng nguyên là danh hiệu cuối', () => {
    const l = levelInfo(xpForLevel(40))
    expect(l.title).toBe('Trạng nguyên')
    expect(l.nextRank).toBeNull()
  })

  it('điểm âm hoặc lẻ không làm hỏng', () => {
    expect(levelInfo(-5).level).toBe(1)
    expect(levelInfo(150.7)).toMatchObject({ level: 2, into: 50 })
  })
})
