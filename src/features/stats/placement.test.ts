import { describe, expect, it } from 'vitest'
import { knownBands, pickPlacementQuestions, wordsInBands } from './placement'

const words = Array.from({ length: 60 }, (_, i) => ({ id: `w${i}`, frequencyRank: i + 1 }))

describe('kiểm tra đầu vào', () => {
  it('30 câu rải đều 6 nhóm tần suất, không trùng', () => {
    const q = pickPlacementQuestions(words)
    expect(q).toHaveLength(30)
    expect(new Set(q.map((x) => x.word.id)).size).toBe(30)
    for (const x of q) expect(Math.floor((x.word.frequencyRank - 1) / 10)).toBe(x.band)
  })
  it('đánh dấu các nhóm dễ liên tiếp đạt ≥ 80%, dừng ở nhóm đầu tiên không đạt', () => {
    const ans = (band: number, right: number) => Array.from({ length: 5 }, (_, i) => ({ band, correct: i < right }))
    expect(knownBands([...ans(0, 5), ...ans(1, 4), ...ans(2, 2), ...ans(3, 5)])).toBe(2)
    expect(knownBands([...ans(0, 3), ...ans(1, 5)])).toBe(0)
  })
  it('đoán mò bị trừ điểm, bấm "Không biết" thì không', () => {
    const mix = (band: number, right: number, wrong: number) =>
      Array.from({ length: 5 }, (_, i) => ({ band, correct: i < right, skipped: i >= right + wrong }))
    // 4 đúng + 1 "Không biết" vẫn qua
    expect(knownBands([...mix(0, 4, 0)])).toBe(1)
    // 3 đúng (có thể nhờ đoán) + 2 sai thì không qua
    expect(knownBands([...mix(0, 3, 2)])).toBe(0)
  })
  it('từ trong các nhóm đã qua', () => {
    expect(wordsInBands(words, 2).map((w) => w.id)).toEqual(words.slice(0, 20).map((w) => w.id))
  })
})
