import 'fake-indexeddb/auto'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { aiPatch, emptyDraft, prefillWord } from './prefill'
import { markSuggested } from './store'

const run = { id: 'en-run', language: 'en', word: 'run', level: 'A2', pos: ['verb'], meaningEn: ['move fast'], meaningVi: 'chạy', ipa: '/rʌn/', enriched: true }
const swimming = { ...run, id: 'en-swimming-n', word: 'swimming', pos: ['noun'], meaningVi: 'môn bơi' }
const tatoeba = [{ id: 1, text: 'I like to swim.', vi: 'Tôi thích bơi.' }]

// Từ điển được cache theo module → dùng chung một bộ dữ liệu giả cho cả file
beforeEach(() => {
  vi.stubGlobal('fetch', async (url: string) => ({
    ok: true,
    json: async () => (url.endsWith('en/A2.json') ? [run, swimming] : url.endsWith('tatoeba/en.json') ? tatoeba : []),
  }))
})
afterEach(() => vi.unstubAllGlobals())

describe('prefillWord', () => {
  it('tiếng Anh: dạng biến đổi không có trong bộ thì chuyển về dạng gốc', async () => {
    const { draft } = await prefillWord('running', 'en')
    expect(draft).toMatchObject({ word: 'run', inflectedFrom: 'running', meaningVi: 'chạy', builtinId: 'en-run' })
    expect(draft.suggested).toMatchObject({ meaningVi: 'builtin', ipa: 'builtin' })
  })

  it('dạng bất quy tắc luôn đổi về dạng gốc, kể cả khi dạng gốc không có trong bộ', async () => {
    const { draft } = await prefillWord('children', 'en')
    expect(draft).toMatchObject({ word: 'child', inflectedFrom: 'children', meaningVi: '' })
  })

  it('dạng gõ vào đã có trong bộ thì giữ nguyên, chỉ gợi ý dạng gốc có trong kho câu', async () => {
    const { draft, baseForms } = await prefillWord('swimming', 'en')
    expect(draft).toMatchObject({ word: 'swimming', meaningVi: 'môn bơi' })
    expect(draft.inflectedFrom).toBeUndefined()
    expect(baseForms).toEqual(['swim'])
  })

  it('gõ đúng dạng gốc thì không báo chuyển dạng', async () => {
    const { draft } = await prefillWord('run', 'en')
    expect(draft.word).toBe('run')
    expect(draft.inflectedFrom).toBeUndefined()
  })

  it('lemma: false giữ nguyên từ người dùng gõ', async () => {
    const { draft } = await prefillWord('running', 'en', { lemma: false })
    expect(draft).toMatchObject({ word: 'running', meaningVi: '' })
    expect(draft.inflectedFrom).toBeUndefined()
  })
})

describe('đánh dấu gợi ý', () => {
  it('chỉ ghi nguồn cho trường đang trống', () => {
    const d = { ...emptyDraft('en', 'x'), ipa: '/x/' }
    const patch = markSuggested(d, { ipa: '/y/', meaningVi: 'nghĩa', pos: [] }, 'ai')
    expect(patch.suggested).toEqual({ meaningVi: 'ai' })
  })

  it('AI không đè nội dung đã có', () => {
    const d = { ...emptyDraft('en', 'x'), meaningVi: 'của tôi', suggested: {} }
    const info = { meaningVi: 'AI', meaningEn: 'ai', ipa: '/x/', pos: 'noun', hanViet: '', usageNote: 'ghi chú', emoji: '✨', isAbstract: true, topic: 't', examples: [] }
    const patch = aiPatch(d, info as Parameters<typeof aiPatch>[1])
    expect(patch).toMatchObject({ meaningVi: 'của tôi', ipa: '/x/', pos: ['noun'], usageNote: 'ghi chú', enriched: true })
    expect(patch.suggested).toEqual({ meaningEn: 'ai', ipa: 'ai', pos: 'ai', usageNote: 'ai' })
  })

  it('“Đề xuất của AI” thay mọi trường AI có giá trị, giữ trường AI bỏ trống', () => {
    const d = { ...emptyDraft('zh', '要'), meaningVi: 'từ điển', hanViet: 'YẾU', suggested: { meaningVi: 'dict' as const } }
    const info = { meaningVi: 'muốn; sắp', meaningEn: 'want', ipa: '', pos: 'verb', hanViet: '', usageNote: 'ghi chú', emoji: '🙋', isAbstract: true, topic: 't', examples: [] }
    const patch = aiPatch(d, info as Parameters<typeof aiPatch>[1], { overwrite: true })
    expect({ ...d, ...patch }).toMatchObject({ meaningVi: 'muốn; sắp', hanViet: 'YẾU', pos: ['verb'], usageNote: 'ghi chú', emoji: '🙋' })
    expect(patch.suggested).toMatchObject({ meaningVi: 'ai', pos: 'ai', usageNote: 'ai' })
  })
})
