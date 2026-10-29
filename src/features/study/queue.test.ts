import { describe, expect, it } from 'vitest'
import { buildQueue, mixByRatio, reinsertOffset, spread } from './queue'

describe('spread', () => {
  it('rải thẻ mới đều giữa thẻ ôn', () => {
    expect(spread([1, 2, 3, 4], ['a', 'b'] as unknown as number[])).toEqual([1, 'a', 2, 3, 'b', 4])
    expect(spread([], [1, 2])).toEqual([1, 2])
    expect(spread([1, 2], [])).toEqual([1, 2])
  })
})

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
})

describe('reinsertOffset', () => {
  it('3–6 thẻ sau, không vượt quá cuối hàng', () => {
    expect(reinsertOffset(10, () => 0)).toBe(3)
    expect(reinsertOffset(10, () => 0.99)).toBe(6)
    expect(reinsertOffset(2, () => 0.99)).toBe(2)
  })
})
