/** Sửa / xóa thẻ và deck. */
import { db, defaultDeckTitle } from '@/db/db'
import { NEW_STUDY_STATE } from '@/db/cards'
import type { Deck, Language, SentenceCard, WordCard } from '@/db/types'

/** Cập nhật thẻ từ và ghi nhớ các trường người dùng đã sửa. */
export async function updateWord(card: WordCard, patch: Partial<WordCard>) {
  const contentFields = Object.keys(patch).filter((k) => !['suspended', 'knownAt', 'deckId', 'tags', 'flagged', 'flags'].includes(k))
  const userEdited = [...new Set([...(card.userEdited ?? []), ...contentFields])]
  await db.words.update(card.id, { ...patch, userEdited, ...(contentFields.length ? { editedAt: new Date() } : {}), updatedAt: new Date() })
}

/** Cập nhật thẻ câu và ghi nhớ trường nội dung người dùng đã sửa (cập nhật dữ liệu sẽ không ghi đè). */
export async function updateSentence(card: SentenceCard, patch: Partial<SentenceCard>) {
  const contentFields = Object.keys(patch).filter((k) => !['suspended', 'knownAt', 'deckId', 'starred', 'status', 'image', 'mnemonic'].includes(k))
  const userEdited = [...new Set([...(card.userEdited ?? []), ...contentFields])]
  await db.sentences.update(card.id, { ...patch, ...(userEdited.length ? { userEdited } : {}), ...(contentFields.length ? { editedAt: new Date() } : {}), updatedAt: new Date() })
}

/** Học lại từ đầu: xóa lịch FSRS, về bậc 0. */
export async function resetProgress(table: 'words' | 'sentences', id: string) {
  await db[table].update(id, { ...NEW_STUDY_STATE, due: undefined, knownAt: undefined })
}

export async function deleteWord(id: string) {
  await db.transaction('rw', db.words, db.sentences, db.reviews, async () => {
    await db.words.delete(id)
    await db.reviews.where('cardId').equals(id).delete()
    // Gỡ liên kết từ khóa trong các câu
    const linked = await db.sentences.where('keywordIds').equals(id).toArray()
    for (const s of linked) {
      await db.sentences.update(s.id, {
        keywords: s.keywords.map((k) => (k.wordId === id ? { text: k.text, start: k.start, end: k.end } : k)),
        keywordIds: s.keywordIds.filter((x) => x !== id),
      })
    }
  })
}

export async function deleteSentenceCard(id: string) {
  await db.transaction('rw', db.sentences, db.reviews, async () => {
    await db.sentences.delete(id)
    await db.reviews.where('cardId').equals(id).delete()
  })
}

// ───────────────────────────── Deck riêng ─────────────────────────────

export async function createDeck(title: string, language: Language, kind: Deck['kind']): Promise<string> {
  const id = `my-${kind}-${language}-${Date.now().toString(36)}`
  await db.decks.put({ id, title: title.trim(), language, kind, source: 'user', enabled: true, count: 0 })
  return id
}

export async function renameDeck(id: string, title: string) {
  await db.decks.update(id, { title: title.trim() })
}

/** Xóa deck của người dùng. withCards=false → chuyển thẻ về deck mặc định “default (…)”. */
export async function deleteDeck(deck: Deck, withCards: boolean) {
  const table = deck.kind === 'words' ? db.words : db.sentences
  const ids = (await table.where('deckId').equals(deck.id).primaryKeys()) as string[]
  if (withCards) {
    for (const id of ids) {
      if (deck.kind === 'words') await deleteWord(id)
      else await deleteSentenceCard(id)
    }
  } else {
    const fallback = `my-${deck.kind === 'words' ? 'words' : 'sentences'}-${deck.language}`
    if (!(await db.decks.get(fallback)))
      await db.decks.put({ id: fallback, language: deck.language, kind: deck.kind, source: 'user', enabled: true, count: 0, title: defaultDeckTitle(deck.language) })
    if (deck.kind === 'words') await db.words.where('deckId').equals(deck.id).modify({ deckId: fallback })
    else await db.sentences.where('deckId').equals(deck.id).modify({ deckId: fallback })
    await db.decks.update(fallback, { count: await table.where('deckId').equals(fallback).count() })
  }
  await db.decks.delete(deck.id)
}

/** Chuyển thẻ sang deck khác. Ghi 'deckId' vào userEdited để cập nhật bộ dữ liệu không kéo thẻ về bộ cũ. */
export async function moveToDeck(table: 'words' | 'sentences', id: string, _from: string, to: string) {
  await moveCardsToDeck(table, [id], to)
}

/**
 * Chuyển nhiều thẻ (có thể từ nhiều bộ khác nhau) sang bộ `to` trong một lần.
 * Thẻ đã ở sẵn bộ `to` thì bỏ qua. Đếm lại số thẻ của mọi bộ liên quan. Trả số thẻ đã chuyển.
 */
export async function moveCardsToDeck(table: 'words' | 'sentences', ids: readonly string[], to: string): Promise<number> {
  const t = db[table] as unknown as typeof db.words
  let moved = 0
  await db.transaction('rw', t, db.decks, async () => {
    const cards = (await t.bulkGet([...ids])).filter((c): c is WordCard => !!c && c.deckId !== to)
    if (!cards.length) return
    const now = new Date()
    const from = new Set(cards.map((c) => c.deckId))
    await t.bulkPut(cards.map((c) => ({ ...c, deckId: to, userEdited: [...new Set([...(c.userEdited ?? []), 'deckId'])], editedAt: now, updatedAt: now })))
    for (const d of [...from, to]) await db.decks.update(d, { count: await t.where('deckId').equals(d).count() })
    moved = cards.length
  })
  return moved
}
