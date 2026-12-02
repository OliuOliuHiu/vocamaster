import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it } from 'vitest'
import { db } from '@/db/db'
import { buildWordCard } from '@/db/cards'
import { addInboxSentence, saveUserWord, userWordDeck } from '@/features/add/store'
import { createDeck, deleteDeck, deleteWord, moveCardsToDeck, moveToDeck, resetProgress, updateWord } from './store'

beforeEach(async () => {
  await db.delete()
  await db.open()
})

const draft = { language: 'en' as const, word: 'vibe', pos: ['noun'], meaningVi: 'không khí', meaningEn: [], isAbstract: true }

describe('quản lý thẻ', () => {
  it('sửa thẻ ghi nhớ trường đã sửa; học lại từ đầu', async () => {
    const id = await saveUserWord(draft, [{ key: 'a', text: 'Good vibe here.', vi: 'Không khí ở đây vui.', source: 'ai' }])
    await updateWord((await db.words.get(id))!, { meaningVi: 'cảm giác, không khí', suspended: true })
    const w = await db.words.get(id)
    expect(w?.userEdited).toEqual(['meaningVi'])
    expect(w?.suspended).toBe(true)
    await db.words.update(id, { ladderLevel: 3 })
    await resetProgress('words', id)
    expect((await db.words.get(id))?.ladderLevel).toBe(0)
  })
  it('xóa từ gỡ liên kết trong câu', async () => {
    // Câu chọn từ kho câu của bạn (đã là thẻ câu) → được gắn liên kết với từ
    const sid = await addInboxSentence('Good vibe here.', 'en')
    await db.sentences.update(sid, { status: 'active' })
    const id = await saveUserWord(draft, [{ key: 'a', text: 'Good vibe here.', vi: 'v', source: 'user', sentenceId: sid }])
    const [s] = await db.sentences.where('keywordIds').equals(id).toArray()
    await deleteWord(id)
    const after = await db.sentences.get(s.id)
    expect(after?.keywordIds).toEqual([])
    expect(after?.keywords[0].wordId).toBeUndefined()
  })
  it('từ có trong bộ dữ liệu: thêm vào deck riêng và giữ nguyên khi cập nhật bộ', async () => {
    const entry = { id: 'en-afford', language: 'en' as const, word: 'afford', level: 'B1' as const, pos: ['verb'], meaningEn: ['have enough money for'], examples: [], isAbstract: true, enriched: false, flagged: false, flags: [] }
    await db.words.put(buildWordCard(entry, 'en-B1', undefined, new Date()))
    const deck = await createDeck('Từ của em', 'en', 'words')
    await saveUserWord({ ...draft, word: 'afford', builtinId: 'en-afford' }, [], { deckId: deck })
    expect((await db.words.get('en-afford'))?.deckId).toBe(deck)
    expect((await db.decks.get(deck))?.count).toBe(1)
    // Cập nhật lại bộ dữ liệu không kéo từ về bộ cũ
    const rebuilt = buildWordCard(entry, 'en-B1', await db.words.get('en-afford'), new Date())
    expect(rebuilt.deckId).toBe(deck)
  })
  it('chuyển thẻ bộ dữ liệu sang deck riêng được giữ khi cập nhật bộ', async () => {
    const entry = { id: 'en-commute', language: 'en' as const, word: 'commute', level: 'B1' as const, pos: ['verb'], meaningEn: ['travel to work'], examples: [], isAbstract: true, enriched: false, flagged: false, flags: [] }
    await db.words.put(buildWordCard(entry, 'en-B1', undefined, new Date()))
    const deck = await createDeck('Từ của em', 'en', 'words')
    await moveToDeck('words', 'en-commute', 'en-B1', deck)
    expect(buildWordCard(entry, 'en-B1', await db.words.get('en-commute'), new Date()).deckId).toBe(deck)
  })
  it('deck riêng: tạo, chuyển thẻ, xóa deck giữ thẻ', async () => {
    const id = await saveUserWord(draft, [])
    const deck = await createDeck('Từ lóng', 'en', 'words')
    await moveToDeck('words', id, userWordDeck('en'), deck)
    expect((await db.decks.get(deck))?.count).toBe(1)
    await deleteDeck((await db.decks.get(deck))!, false)
    expect(await db.decks.get(deck)).toBeUndefined()
    expect((await db.words.get(id))?.deckId).toBe(userWordDeck('en'))
  })
  it('chuyển nhiều thẻ một lúc (từ nhiều bộ), đếm lại số thẻ, giữ bộ mới khi cập nhật dữ liệu', async () => {
    const mk = (id: string, deckId: string) =>
      buildWordCard({ id, language: 'en', word: id, level: 'B1', pos: ['noun'], meaningEn: [], examples: [], isAbstract: true, enriched: false, flagged: false, flags: [] }, deckId, undefined, new Date())
    await db.decks.put({ id: 'en-B1', language: 'en', kind: 'words', source: 'builtin', title: 'B1', enabled: true, count: 2 })
    await db.words.bulkPut([mk('w1', 'en-B1'), mk('w2', 'en-B1')])
    const mine = await saveUserWord(draft, [])
    const target = await createDeck('Ôn thi', 'en', 'words')
    await db.words.update('w2', { ladderLevel: 3 })

    expect(await moveCardsToDeck('words', ['w1', 'w2', mine], target)).toBe(3)
    expect((await db.decks.get(target))?.count).toBe(3)
    expect((await db.decks.get('en-B1'))?.count).toBe(0)
    expect((await db.decks.get(userWordDeck('en')))?.count).toBe(0)
    expect((await db.words.get('w2'))?.ladderLevel).toBe(3) // giữ tiến độ
    expect(buildWordCard(mk('w1', 'en-B1'), 'en-B1', await db.words.get('w1'), new Date()).deckId).toBe(target)
    // Chuyển lại: thẻ đã ở bộ đích thì bỏ qua
    expect(await moveCardsToDeck('words', ['w1'], target)).toBe(0)
  })
})
