import { describe, expect, it } from 'vitest'
import type { WordCard } from '@/db/types'
import { catReply, chainPool, chainQuestion, chainStart, continuations, levelPool, roundStars, toneCandidates, toneChoices, toneQuestions, toneRound, type Question } from './zhGames'
import { catLine } from './catLines'

const now = new Date()
const w = (word: string, pinyin = 'x', learned = false): WordCard =>
  ({
    id: `zh-${word}-${pinyin}`, language: 'zh', word, pinyin, level: 'HSK1', pos: [], meaningEn: [], meaningVi: 'nghĩa', examples: [],
    enriched: true, flagged: false, flags: [], ladderLevel: 1, correctStreak: 0, srs: null, origin: 'builtin', deckId: 'd', tags: [],
    mastery: { meaning: false, typed: false, spoken: false }, createdAt: now, updatedAt: now,
    ...(learned ? { srs: { due: now } } : {}),
  }) as unknown as WordCard

it('chấm sao', () => {
  expect([roundStars(10, 10), roundStars(8, 10), roundStars(6, 10), roundStars(5, 10)]).toEqual([3, 2, 1, 0])
})

describe('câu hỏi thanh điệu', () => {
  it('chỉ chữ một âm tiết, thanh 1–4, bỏ chữ đa âm và thanh nhẹ', () => {
    const pool = [w('妈', 'mā'), w('马', 'mǎ'), w('行', 'xíng'), w('行', 'háng'), w('的', 'de'), w('你好', 'nǐ hǎo')]
    expect(toneCandidates(pool).map((c) => [c.word.word, c.tone])).toEqual([['妈', 1], ['马', 3]])
  })
  it('nguồn đầu thiếu chữ thì bù bằng cả kho, không trùng', () => {
    const qs = toneQuestions([[w('妈', 'mā')], [w('妈', 'mā'), w('马', 'mǎ'), w('骂', 'mà')]], 10)
    expect(qs).toHaveLength(3)
    expect(new Set(qs.map((q) => q.kind === 'tone' && q.word.word)).size).toBe(3)
  })
})

describe('cấp HSK', () => {
  it('kho một cấp gồm cấp đó và các cấp dưới, bỏ từ trong Inbox và tiếng Anh', () => {
    const at = (word: string, level: string, extra: Partial<WordCard> = {}) => ({ ...w(word), level, ...extra }) as WordCard
    const words = [at('一', 'HSK1'), at('二', 'HSK2'), at('三', 'HSK3'), at('四', 'HSK1', { inbox: true }), at('five', 'A2', { language: 'en' })]
    expect(levelPool(words, 'HSK2').map((x) => x.word)).toEqual(['一', '二'])
  })
})

describe('dễ trước khó sau', () => {
  it('2 lựa chọn thì có đáp án và thanh dễ phân biệt, khó nhất thì đủ 4', () => {
    expect(toneChoices(3, 2)).toEqual([1, 3])
    expect(toneChoices(2, 2)).toEqual([2, 4])
    const three = toneChoices(1, 3)
    expect(three).toHaveLength(3)
    expect(three).toContain(1)
    expect(toneChoices(2, 4)).toEqual([1, 2, 3, 4])
  })
  it('ưu tiên từ đã học: nguồn đứng trước được lấy trước', () => {
    const learned = [w('妈', 'mā', true)]
    const qs = toneQuestions([learned, [w('马', 'mǎ'), w('妈', 'mā', true)]], 1)
    expect(qs.map((q) => q.kind === 'tone' && q.word.word)).toEqual(['妈'])
  })
})

describe('nối chữ', () => {
  const pool = [w('学生'), w('生日'), w('日本'), w('本子'), w('老师'), w('朋友'), w('电话'), w('飞机')]
  it('từ nối tiếp bắt đầu bằng chữ cuối, bỏ từ đã dùng', () => {
    expect(continuations(pool[0], pool).map((x) => x.word)).toEqual(['生日'])
    expect(continuations(pool[0], pool, new Set(['生日']))).toEqual([])
  })
  it('câu hỏi có đúng 1 đáp án nối được trong 4 lựa chọn', () => {
    const q = chainQuestion(pool[0], pool)!
    expect(q.kind).toBe('chain')
    if (q.kind !== 'chain') return
    expect(q.options).toHaveLength(4)
    expect(q.options.filter((o) => o.word.startsWith('生')).map((o) => o.id)).toEqual([q.answerId])
    expect(chainQuestion(w('飞机'), pool)).toBeNull()
  })
  it('từ mở đầu luôn nối được; mèo chỉ đáp từ còn nối tiếp được', () => {
    expect(continuations(chainStart([], pool)!, pool).length).toBeGreaterThan(0)
    // Có từ đã học nối được thì mèo/đáp án ưu tiên từ đó
    const mixed = [w('学生'), w('生日'), w('生活', 'x', true), w('日本'), w('活动'), w('动物'), w('老师'), w('朋友'), w('电话')]
    const q = chainQuestion(mixed[0], mixed) as Extract<Question, { kind: 'chain' }>
    expect(q.options.find((o) => o.word.startsWith('生'))?.word).toBe('生活')
    expect(catReply(pool[0], pool, new Set(['学生']))?.word).toBe('生日')
    expect(catReply(pool[2], pool, new Set(['日本']))).toBeNull()
  })
})

describe('mèo', () => {
  it('có câu cho mọi tình huống', () => {
    for (const e of ['right', 'streak', 'wrong', 'wrongAgain', 'win', 'lose'] as const) {
      expect(catLine(e, true)).toBeTruthy()
      expect(catLine(e, false)).toBeTruthy()
    }
  })
})

describe('từ đang học', () => {
  it('ván thanh điệu chỉ hỏi từ đang học, bỏ chữ đa âm theo cả kho; dưới 3 chữ thì rỗng', () => {
    const learning = [w('妈', 'mā', true), w('马', 'mǎ', true), w('茶', 'chá', true), w('行', 'xíng', true)]
    const all = [...learning, w('行', 'háng'), w('书', 'shū')]
    const asked = toneRound({ picked: learning.slice(0, 1), learning, all }, 4).map((q) => q.kind === 'tone' && q.word.word)
    expect(asked[0]).toBe('妈')
    expect([...asked].sort()).toEqual(['妈', '茶', '马'].sort())
    expect(toneRound({ picked: learning.slice(0, 2), learning: learning.slice(0, 2), all }, 4)).toEqual([])
  })
  it('kho nối chữ không vượt cấp cao nhất đang học', () => {
    const lv = (x: WordCard, level: string) => ({ ...x, level }) as WordCard
    const all = [lv(w('学生', 'x', true), 'HSK2'), lv(w('生日'), 'HSK1'), lv(w('生态'), 'HSK4')]
    expect(chainPool(all).map((x) => x.word)).toEqual(['学生', '生日'])
  })
})
