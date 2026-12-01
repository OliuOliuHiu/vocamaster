import { describe, expect, it } from 'vitest'
import type { SentenceCard, WordCard } from '@/db/types'
import { buildSpec, capabilities, hanVietGuessable, reorderTokens, type ChoiceSpec, type IntroSpec, type SpecContext } from './spec'

const now = new Date()
const word = (id: string, w: string, meaningVi: string | undefined, over: Partial<WordCard> = {}): WordCard => ({
  id, language: 'en', word: w, level: 'A2', pos: ['verb'], meaningEn: [], meaningVi, examples: [],
  enriched: !!meaningVi, flagged: false, flags: [], ladderLevel: 1, correctStreak: 0, srs: null,
  origin: 'builtin', deckId: 'en-A2', tags: [], mastery: { meaning: false, typed: false, spoken: false },
  createdAt: now, updatedAt: now, emoji: '🙂', ...over,
})
const sentence = (id: string, text: string, vi: string): SentenceCard => ({
  id, language: 'en', text, translationVi: vi, keywords: [], keywordIds: [], deckId: 's', status: 'active',
  origin: 'builtin', ladderLevel: 1, correctStreak: 0, srs: null, createdAt: now, updatedAt: now,
})

const pool = [
  word('afford', 'afford', 'đủ khả năng chi trả'),
  word('buy', 'buy', 'mua'),
  word('sell', 'sell', 'bán'),
  word('pay', 'pay', 'trả tiền'),
  word('rent', 'rent', 'thuê'),
]
const ctx = (over: Partial<SpecContext> = {}): SpecContext => ({
  rng: Math.random,
  wordPool: pool,
  sentencePool: [sentence('s1', 'Hi there.', 'Chào bạn.'), sentence('s2', 'See you!', 'Hẹn gặp lại!'), sentence('s3', 'Thanks a lot.', 'Cảm ơn nhiều.'), sentence('s4', 'I am tired.', 'Tôi mệt.')],
  exampleFor: () => ({ text: "I can't afford a new car.", vi: 'Tôi không đủ tiền mua xe mới.' }),
  ...over,
})

describe('buildSpec', () => {
  it('chọn nghĩa: 4 phương án, đúng đáp án, không trùng', () => {
    const spec = buildSpec({ cardType: 'word', card: pool[0] }, 'choose-meaning', ctx()) as ChoiceSpec
    expect(spec.options).toHaveLength(4)
    expect(spec.options[spec.answer].label).toBe('đủ khả năng chi trả')
    expect(new Set(spec.options.map((o) => o.label)).size).toBe(4)
  })
  it('cloze: chỗ trống đúng vị trí từ khóa', () => {
    const spec = buildSpec({ cardType: 'word', card: pool[0] }, 'cloze', ctx()) as ChoiceSpec
    expect(spec.prompt.cloze).toEqual({ before: "I can't ", after: ' a new car.' })
    expect(spec.options[spec.answer].label).toBe('afford')
  })
  it('sắp xếp câu: mảnh xáo trộn gồm đủ từ', () => {
    const spec = buildSpec({ cardType: 'word', card: pool[0] }, 'reorder', ctx())
    if (spec.kind !== 'reorder') throw new Error()
    expect([...spec.tokens].sort()).toEqual([...spec.answer].sort())
    expect(spec.tokens).not.toEqual(spec.answer)
    expect(spec.tail).toBe('.')
  })
  it('làm quen: từ chưa có nghĩa thì câu hỏi nhanh là cloze', () => {
    const spec = buildSpec({ cardType: 'word', card: word('x', 'afford', undefined) }, 'intro', ctx())
    expect(spec.kind === 'intro' && spec.quiz?.kind).toBe('cloze')
  })
  it('ảnh người học chọn: làm đề bài nhìn hình chọn từ, và thay emoji ở bài đọc nghĩa', () => {
    const image = { imageId: 'img1', provider: 'unsplash' as const }
    const bridge = word('bridge', 'bridge', 'cây cầu', { image })
    const look = buildSpec({ cardType: 'word', card: bridge }, 'image-choose-word', ctx()) as ChoiceSpec
    expect(look.prompt).toMatchObject({ image })
    expect(look.prompt.emoji).toBeUndefined()
    const choose = buildSpec({ cardType: 'word', card: bridge }, 'choose-word', ctx()) as ChoiceSpec
    expect(choose.prompt).toMatchObject({ main: 'cây cầu', image })
    // Bài nhìn từ chọn nghĩa không kèm ảnh (ảnh làm lộ đáp án)
    expect((buildSpec({ cardType: 'word', card: bridge }, 'choose-meaning', ctx()) as ChoiceSpec).prompt.image).toBeUndefined()
    // Từ trừu tượng không kèm hình
    expect((buildSpec({ cardType: 'word', card: { ...bridge, isAbstract: true } }, 'choose-word', ctx()) as ChoiceSpec).prompt.image).toBeUndefined()
  })
  it('thẻ câu: chọn nghĩa của câu', () => {
    const s = sentence('s0', 'I am on my way.', 'Mình đang tới đây.')
    const spec = buildSpec({ cardType: 'sentence', card: s }, 'choose-translation', ctx()) as ChoiceSpec
    expect(spec.options[spec.answer].label).toBe('Mình đang tới đây.')
    expect(spec.options).toHaveLength(4)
  })
})

describe('đáp án nhiễu cùng ngôn ngữ', () => {
  it('nghĩa tiếng Việt không trộn với nghĩa tiếng Anh', () => {
    const mixed = [
      ...pool,
      word('en1', 'x1', undefined, { meaningEn: ['to eat'] }),
      word('en2', 'x2', undefined, { meaningEn: ['to drink'] }),
    ]
    for (let i = 0; i < 20; i++) {
      const spec = buildSpec({ cardType: 'word', card: pool[0] }, 'choose-meaning', ctx({ wordPool: mixed })) as ChoiceSpec
      expect(spec.options.map((o) => o.label)).not.toContain('to eat')
      expect(spec.options.map((o) => o.label)).not.toContain('to drink')
    }
    const enWord = mixed[5]
    const spec = buildSpec({ cardType: 'word', card: enWord }, 'choose-meaning', ctx({ wordPool: mixed })) as ChoiceSpec
    expect(spec.options.map((o) => o.label).sort()).toEqual(['to drink', 'to eat'])
  })
  it('bản dịch câu tiếng Việt không trộn với bản dịch tiếng Anh', () => {
    const sp = [...ctx().sentencePool, sentence('e1', '他来了。', '🇬🇧 He came.'), sentence('e2', '我走了。', '🇬🇧 I left.')]
    for (let i = 0; i < 20; i++) {
      const spec = buildSpec({ cardType: 'sentence', card: sentence('s0', 'I am on my way.', 'Mình đang tới đây.') }, 'choose-translation', ctx({ sentencePool: sp })) as ChoiceSpec
      expect(spec.options.some((o) => o.label.startsWith('🇬🇧'))).toBe(false)
    }
  })
})

describe('capabilities', () => {
  it('từ không có câu ví dụ chứa từ → không làm bài dựa trên câu', () => {
    const c = capabilities({ cardType: 'word', card: pool[1] }, ctx())
    expect(c.hasExample).toBe(false)
    expect(c.hasMeaning).toBe(true)
  })
})

describe('reorderTokens', () => {
  it('tiếng Anh tách theo khoảng trắng, giữ dấu câu cuối riêng', () => {
    expect(reorderTokens('en', 'Is this seat taken?')).toEqual({ tokens: ['Is', 'this', 'seat', 'taken'], tail: '?', joiner: ' ' })
  })
  it('tiếng Trung tách từ; câu quá ngắn thì tách theo chữ', () => {
    expect(reorderTokens('zh', '我觉得还可以。').tokens.join('')).toBe('我觉得还可以')
    expect(reorderTokens('zh', '好久不见！').tokens.length).toBeGreaterThanOrEqual(3)
  })
})

describe('đoán nghĩa qua Hán Việt', () => {
  const zh = (w: string, hanViet: string, meaningVi: string) => word(`zh-${w}`, w, meaningVi, { language: 'zh', level: 'HSK3', pinyin: 'x', hanViet })
  const zhPool = [zh('经济', 'kinh tế', 'kinh tế; nền kinh tế'), zh('减', 'giảm', 'giảm; bớt'), zh('散', 'tán', 'tản ra; giải tán'), zh('喜欢', 'hỉ hoan', 'thích'), zh('医院', 'y viện', 'bệnh viện')]

  it('chỉ nhận âm Hán Việt nằm nguyên trong nghĩa', () => {
    expect(zhPool.map(hanVietGuessable)).toEqual([true, true, false, false, false])
    expect(hanVietGuessable(pool[0])).toBe(false)
  })
  it('từ đoán được: có bước đoán, bỏ câu hỏi ngay sau thẻ; tắt Hán Việt thì như cũ', () => {
    const on = buildSpec({ cardType: 'word', card: zhPool[0] }, 'intro', ctx({ wordPool: zhPool, hanViet: true })) as IntroSpec
    // Mọi nghĩa đều chứa âm Hán Việt → giữ nguyên
    expect(on.guess?.options[on.guess.answer].label).toBe('kinh tế; nền kinh tế')
    expect(on.guess?.prompt.note).toContain('kinh tế')
    expect(on.quiz).toBeNull()
    const off = buildSpec({ cardType: 'word', card: zhPool[0] }, 'intro', ctx({ wordPool: zhPool })) as IntroSpec
    expect(off.guess).toBeNull()
    expect(off.quiz).not.toBeNull()
  })
  it('đáp án bỏ phần lặp nguyên âm Hán Việt khi còn nghĩa khác', () => {
    const qg = zh('国家', 'quốc gia', 'quốc gia; đất nước; nhà nước')
    const spec = buildSpec({ cardType: 'word', card: qg }, 'intro', ctx({ wordPool: [qg, ...zhPool], hanViet: true })) as IntroSpec
    expect(spec.guess?.options[spec.guess.answer].label).toBe('đất nước; nhà nước')
  })
})
