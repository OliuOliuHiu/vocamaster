import { describe, expect, it } from 'vitest'
import type { ManifestDeck } from '@/db/importer'
import { levelLadder, starterPlan } from './plan'

const deck = (language: 'en' | 'zh', level: string): ManifestDeck => ({ file: `${level}.json`, language, level, count: 10, enriched: 10 })
const decks = [deck('en', 'B1'), deck('zh', 'HSK2'), deck('en', 'A2'), deck('zh', 'HSK2.0-extra'), deck('zh', 'HSK1'), deck('en', 'C1')]

describe('levelLadder', () => {
  it('xếp từ dễ đến khó, bỏ bộ ngoài thang cấp', () => {
    expect(levelLadder(decks, 'en').map((d) => d.level)).toEqual(['A2', 'B1', 'C1'])
    expect(levelLadder(decks, 'zh').map((d) => d.level)).toEqual(['HSK1', 'HSK2'])
  })
})

describe('starterPlan', () => {
  it('bộ đầu là cấp dễ nhất, kèm cấp kế tiếp', () => {
    const p = starterPlan(decks, 'en')
    expect(p.starter?.level).toBe('A2')
    expect(p.next?.level).toBe('B1')
  })
  it('không có bộ nào thì trả về rỗng', () => {
    expect(starterPlan([], 'zh')).toEqual({ starter: undefined, next: undefined })
  })
})
