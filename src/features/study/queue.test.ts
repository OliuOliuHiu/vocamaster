import { describe, expect, it } from 'vitest'
import { buildQueue, mixByRatio, quickReview, readyQueue, reinsertOffset, type QueueItem } from './queue'

describe('mixByRatio', () => {
  it('50/50 xen kẽ', () => {
    expect(mixByRatio(['w1', 'w2', 'w3'], ['s1', 's2', 's3'], 0.5)).toEqual(['w1', 's1', 'w2', 's2', 'w3', 's3'])
  })
  it('70% từ', () => {
    const out = mixByRatio(Array(7).fill('w'), Array(3).fill('s'), 0.7)
    expect(out.filter((x) => x === 'w')).toHaveLength(7)
    expect(out.slice(0, 4).filter((x) => x === 'w').length).toBeGreaterThanOrEqual(2)
  })
  it('hết một loại thì dùng loại còn lại', () => {
    expect(mixByRatio(['w'], ['s1', 's2', 's3'], 0.5)).toEqual(['w', 's1', 's2', 's3'])
  })
})

describe('buildQueue', () => {
  it('gồm đủ thẻ, đánh dấu thẻ mới', () => {
    const q = buildQueue({ dueWords: ['a'], dueSentences: ['b'], newWords: ['c'], newSentences: [], wordRatio: 0.5 })
    expect(q).toHaveLength(3)
    expect(q.find((x) => x.id === 'c')?.isNew).toBe(true)
    expect(q.find((x) => x.id === 'b')?.cardType).toBe('sentence')
  })

  it('ôn hết thẻ đến hạn trước rồi mới tới thẻ mới', () => {
    const q = buildQueue({ dueWords: ['d1', 'd2', 'd3', 'd4'], dueSentences: [], newWords: ['n1', 'n2', 'n3', 'n4', 'n5'], newSentences: [], wordRatio: 0.5 })
    expect(q.map((x) => x.id)).toEqual(['d1', 'd2', 'd3', 'd4', 'n1', 'n2', 'n3', 'n4', 'n5'])
    const mixed = buildQueue({ dueWords: ['dw'], dueSentences: ['ds'], newWords: ['nw'], newSentences: ['ns'], wordRatio: 0.5 })
    expect(mixed.slice(0, 2).every((x) => !x.isNew)).toBe(true)
    expect(mixed.slice(2).every((x) => x.isNew)).toBe(true)
  })
})

describe('reinsertOffset', () => {
  it('3–6 thẻ sau, không vượt quá cuối hàng', () => {
    expect(reinsertOffset(10, () => 0)).toBe(3)
    expect(reinsertOffset(10, () => 0.99)).toBe(6)
    expect(reinsertOffset(2, () => 0.99)).toBe(2)
  })
})

describe('readyQueue', () => {
  const now = 1_000_000
  const it_ = (id: string, notBefore?: number): QueueItem => ({ cardType: 'word', id, isNew: false, ...(notBefore ? { notBefore } : {}) })

  it('thẻ đã tới giờ (hoặc không hẹn giờ) thì giữ nguyên', () => {
    expect(readyQueue([it_('a'), it_('b')], 0, now)).toBeNull()
    expect(readyQueue([it_('a', now - 1)], 0, now)).toBeNull()
  })
  it('thẻ chưa tới 15 phút: đưa thẻ sẵn sàng phía sau lên trước, giữ thứ tự còn lại', () => {
    const q = [it_('x'), it_('w', now + 60_000), it_('a'), it_('b')]
    expect(readyQueue(q, 1, now)!.map((i) => i.id)).toEqual(['x', 'a', 'w', 'b'])
  })
  it('chỉ còn thẻ đang chờ: thay bằng một lượt ôn nhanh, lượt chấm thật để buổi sau', () => {
    const q = [it_('x'), it_('w1', now + 60_000), it_('w2', now + 120_000)]
    const r = readyQueue(q, 1, now)!
    expect(r.map((i) => i.id)).toEqual(['x', 'w1', 'w2'])
    expect(r.slice(1).every((i) => i.added === 'quick' && i.notBefore === undefined)).toBe(true)
    // Lượt ôn nhanh đã sẵn sàng: không đổi chỗ thêm lần nào nữa
    expect(readyQueue(r, 1, now)).toBeNull()
  })
})

describe('quickReview', () => {
  const now = 1_000_000
  const w = (id: string, notBefore?: number): QueueItem => ({ cardType: 'word', id, isNew: false, added: 'review', ...(notBefore ? { notBefore } : {}) })
  it('chỉ lấy thẻ còn chờ hỏi lại, mỗi thẻ một lần, bỏ thẻ vừa làm', () => {
    const items = [w('a'), w('b', now + 60_000), w('b', now + 90_000), w('c', now + 60_000), w('d', now - 1)]
    expect(quickReview(items, now, 'c')).toEqual([{ cardType: 'word', id: 'b', isNew: false, added: 'quick' }])
  })
})
