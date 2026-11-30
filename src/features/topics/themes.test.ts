import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { LABEL_THEME, THEMES, THEME_IDS, isThemeId, themesOf } from './themes'
import { THEME_OVERRIDES } from './overrides'
import { TOPICS } from '@/lib/data-schema'

const FILES = ['en/A2', 'en/B1', 'en/B2', 'en/C1', 'zh/hsk1', 'zh/hsk2', 'zh/hsk3', 'zh/hsk4', 'zh/hsk-extra']
const data = FILES.flatMap((f) => JSON.parse(readFileSync(`public/data/${f}.json`, 'utf8')) as { id: string; topic?: string; word: string }[])
const byId = new Map(data.map((e) => [e.id, e]))

describe('12 chủ đề', () => {
  it('đủ 12 chủ đề, khóa không trùng', () => {
    expect(THEMES).toHaveLength(12)
    expect(new Set(THEME_IDS).size).toBe(12)
  })

  it('mọi nhãn gốc đều có quy tắc (gom vào một chủ đề hoặc cố ý để trống)', () => {
    expect(Object.keys(LABEL_THEME).sort()).toEqual([...TOPICS].sort())
    for (const t of Object.values(LABEL_THEME)) expect(t === null || isThemeId(t)).toBe(true)
  })

  it('theo nhãn gốc khi không có override', () => {
    expect(themesOf({ id: 'x', topic: 'food-drink' })).toEqual(['food'])
    expect(themesOf({ id: 'x', topic: 'time' })).toEqual(['home'])
    expect(themesOf({ id: 'x', topic: 'science' })).toEqual(['tech'])
  })

  it('nhãn rộng và từ không nhãn không bị gom tùy tiện', () => {
    for (const topic of ['abstract', 'function-words', 'communication', undefined]) expect(themesOf({ id: 'x', topic })).toEqual([])
  })
})

describe('override theo ID', () => {
  it('mọi ID có thật trong dữ liệu, mọi chủ đề hợp lệ, không lặp chủ đề', () => {
    for (const [id, themes] of Object.entries(THEME_OVERRIDES)) {
      expect(byId.has(id), id).toBe(true)
      for (const t of themes) expect(isThemeId(t), `${id}: ${t}`).toBe(true)
      expect(new Set(themes).size, id).toBe(themes.length)
    }
  })

  it('thay nhãn gốc lệch nghĩa: quan hệ (people) → Gia đình & các mối quan hệ', () => {
    expect(byId.get('zh-朋友')?.topic).toBe('people')
    expect(themesOf(byId.get('zh-朋友')!)).toEqual(['family'])
    expect(themesOf(byId.get('en-relationship-n')!)).toEqual(['family'])
    // Nghề nghiệp đang mang nhãn people
    expect(themesOf(byId.get('zh-农民')!)).toEqual(['work'])
  })

  it('một mục từ thuộc nhiều chủ đề khi có căn cứ', () => {
    expect(themesOf(byId.get('zh-图书馆')!)).toEqual(['study', 'travel'])
    expect(themesOf(byId.get('zh-食堂')!)).toEqual(['food', 'study'])
  })

  it('hư từ chỉ vị trí (nhãn places) không bị coi là chủ đề Đi lại', () => {
    expect(byId.get('zh-在')?.topic).toBe('places')
    expect(themesOf(byId.get('zh-在')!)).toEqual([])
    // Còn từ chỉ phương hướng dùng khi hỏi đường thì vẫn ở Đi lại
    expect(themesOf(byId.get('zh-左边')!)).toEqual(['travel'])
  })

  it('cùng mặt chữ khác từ loại là hai mục riêng, phân loại riêng', () => {
    expect(themesOf(byId.get('en-date-v')!)).toEqual(['family'])
    const dateN = byId.get('en-date-n')
    if (dateN) expect(themesOf(dateN)).not.toEqual(['family'])
  })
})

describe('độ phủ dữ liệu', () => {
  it('mỗi cấp có ít nhất 8/12 chủ đề có từ, và đa số từ được phân nhóm', () => {
    const levels = new Map<string, { id: string; topic?: string; level?: string }[]>()
    for (const e of data as { id: string; topic?: string; level?: string }[]) {
      if (!e.level || ['HSK5', 'HSK6', 'HSK7-9'].includes(e.level)) continue
      levels.set(e.level, [...(levels.get(e.level) ?? []), e])
    }
    for (const [level, entries] of levels) {
      const covered = new Set(entries.flatMap((e) => themesOf(e)))
      expect(covered.size, level).toBeGreaterThanOrEqual(8)
      const classified = entries.filter((e) => themesOf(e).length > 0).length
      expect(classified / entries.length, level).toBeGreaterThan(0.6)
    }
  })
})
