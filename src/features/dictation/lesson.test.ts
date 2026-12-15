import { describe, expect, it } from 'vitest'
import { defaultLevel, estimateSeconds, hintText, levelSuggestion, splitBlank, todayLesson, type ProgressMap } from './lesson'
import type { DictationLesson } from './types'

const lesson = (id: string, level = 'HSK2'): DictationLesson => ({
  id,
  language: 'zh',
  level: level as DictationLesson['level'],
  theme: 'food',
  kind: 'dialogue',
  title: id,
  titleVi: id,
  vocab: [],
  names: [],
  lines: [{ text: '你好。', pinyin: 'nǐ hǎo', vi: 'Xin chào.' }],
})

const done = (last: number, day: number) => ({ best: last, last, at: new Date(2026, 0, day).toISOString() })

describe('todayLesson', () => {
  const ls = [lesson('a'), lesson('b'), lesson('c')]
  it('lấy bài đầu tiên chưa làm', () => {
    expect(todayLesson(ls, { a: done(1, 1) })?.id).toBe('b')
  })
  it('làm hết rồi thì xoay trong nửa bài điểm thấp nhất', () => {
    const p: ProgressMap = { a: done(0.9, 1), b: done(0.4, 2), c: done(0.7, 3) }
    const picks = new Set([0, 1, 2, 3].map((d) => todayLesson(ls, p, new Date(2026, 5, 1 + d))?.id))
    expect([...picks].sort()).toEqual(['b', 'c'])
  })
  it('không có bài → undefined', () => {
    expect(todayLesson([], {})).toBeUndefined()
  })
})

describe('levelSuggestion', () => {
  const ls = ['a', 'b', 'c', 'd', 'e'].map((id) => lesson(id))
  it('5 bài gần nhất ≥ 90% → gợi ý lên cấp', () => {
    const p = Object.fromEntries(ls.map((l, i) => [l.id, done(0.95, i + 1)]))
    expect(levelSuggestion('zh', 'HSK2', ls, p)).toMatchObject({ direction: 'up', level: 'HSK3' })
  })
  it('3 bài gần nhất < 50% → gợi ý xuống cấp', () => {
    const p = { a: done(0.9, 1), b: done(0.3, 2), c: done(0.4, 3), d: done(0.2, 4) }
    expect(levelSuggestion('zh', 'HSK2', ls, p)).toMatchObject({ direction: 'down', level: 'HSK1' })
  })
  it('chưa đủ bài hoặc ở cấp cao nhất → không gợi ý', () => {
    expect(levelSuggestion('zh', 'HSK2', ls, { a: done(1, 1) })).toBeNull()
    const top = ls.map((l) => ({ ...l, level: 'HSK6' as const }))
    const p = Object.fromEntries(top.map((l, i) => [l.id, done(1, i + 1)]))
    expect(levelSuggestion('zh', 'HSK6', top, p)).toBeNull()
  })
})

describe('tiện ích', () => {
  it('cấp mặc định theo bộ đang bật', () => {
    expect(defaultLevel('zh', ['HSK3', 'HSK2'])).toBe('HSK2')
    expect(defaultLevel('en', [])).toBe('A1')
  })
  it('thời lượng ước lượng tăng theo độ dài', () => {
    expect(estimateSeconds({ language: 'zh', lines: [{ text: '你好。', vi: '' }] })).toBeGreaterThan(0)
  })
  it('gợi ý từng nấc', () => {
    expect(hintText('en', "It's ten minutes late.", undefined, 1)).toBe('4 từ')
    expect(hintText('en', "It's ten minutes late.", undefined, 2)).toBe("I·'· t·· m······ l···.")
    expect(hintText('zh', '你好。', 'nǐ hǎo', 2)).toBe('n h')
  })
  it('tách phần bị che', () => {
    expect(splitBlank('I like tea.', 'tea')).toEqual({ before: 'I like ', blank: 'tea', after: '.' })
    expect(splitBlank('I like tea.', 'coffee')).toBeNull()
  })
})
