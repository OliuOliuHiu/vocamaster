import { describe, expect, it } from 'vitest'
import { chooseDistractors, shuffle } from './distractors'

const w = (id: string, meaning: string, level = 'A2', pos = ['verb'], topic?: string) => ({ id, meaning, level, pos, topic })

describe('chooseDistractors', () => {
  const target = w('t', 'đủ khả năng', 'B1', ['verb'], 'shopping-money')
  const pool = [
    target,
    w('a', 'đủ khả năng', 'B1'), // trùng nghĩa → loại
    w('b', 'mua', 'B1', ['verb'], 'shopping-money'),
    w('c', 'bán', 'B1', ['verb']),
    w('d', 'con mèo', 'A2', ['noun']),
    w('e', 'tiền', 'B1', ['noun'], 'shopping-money'),
    w('f', 'trả', 'B1', ['verb'], 'shopping-money'),
    w('g', '', 'B1'),
  ]
  it('không chứa đáp án, không trùng nghĩa, không rỗng', () => {
    for (let i = 0; i < 20; i++) {
      const d = chooseDistractors(target, pool, 3, (x) => x.meaning)
      expect(d).toHaveLength(3)
      const ids = d.map((x) => x.id)
      expect(ids).not.toContain('t')
      expect(ids).not.toContain('a')
      expect(ids).not.toContain('g')
      expect(new Set(d.map((x) => x.meaning)).size).toBe(3)
    }
  })
  it('ưu tiên cùng cấp + cùng loại từ + cùng chủ đề', () => {
    const d = chooseDistractors(target, pool, 1, (x) => x.meaning, () => 0)
    expect(['b', 'f']).toContain(d[0].id)
  })
})

describe('shuffle', () => {
  it('giữ nguyên phần tử', () => {
    expect(shuffle([1, 2, 3, 4]).sort()).toEqual([1, 2, 3, 4])
  })
})
