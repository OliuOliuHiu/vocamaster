import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it } from 'vitest'
import { db } from '@/db/db'
import { saveUserWord, userWordDeck } from '@/features/add/store'
import { createDeck, deleteDeck, deleteWord, moveToDeck, resetProgress, updateWord } from './store'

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
    const id = await saveUserWord(draft, [{ key: 'a', text: 'Good vibe here.', vi: 'v', source: 'ai' }])
    const [s] = await db.sentences.where('keywordIds').equals(id).toArray()
    await deleteWord(id)
    const after = await db.sentences.get(s.id)
    expect(after?.keywordIds).toEqual([])
    expect(after?.keywords[0].wordId).toBeUndefined()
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
})
