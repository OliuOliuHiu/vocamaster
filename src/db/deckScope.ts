/**
 * Thẻ nào thuộc các bộ đang học.
 *
 * Thẻ luyện câu tự sinh khi học từ mới (bộ hệ thống examples-<ngôn ngữ>) không có bộ riêng
 * trong mắt người dùng: nó đi theo bộ của từ. Học bộ “sasuke” → có cả thẻ câu của các từ
 * trong sasuke; tắt sasuke → thẻ câu đó cũng tắt. Cờ bật/tắt của bộ examples-* bị bỏ qua.
 */
import { db as defaultDb, type VocaDB } from './db'

export const isCompanionDeck = (deckId: string) => deckId.startsWith('examples-')

export interface DeckScope {
  /** Bộ đang học (không gồm bộ hệ thống examples-*) */
  ids: Set<string>
  /** Bộ hệ thống examples-* hiện có — nơi cất thẻ câu đi kèm */
  companionDecks: string[]
  hasWord: (w: { deckId: string }) => boolean
  hasSentence: (s: { deckId: string; keywordIds: string[] }) => boolean
}

/** deckId: chỉ học một bộ; bỏ trống → mọi bộ đang bật. */
export async function deckScope(deckId?: string, db: VocaDB = defaultDb): Promise<DeckScope> {
  const decks = await db.decks.toArray()
  const ids = new Set(decks.filter((d) => !isCompanionDeck(d.id) && (deckId ? d.id === deckId : d.enabled)).map((d) => d.id))
  const companionDecks = decks.filter((d) => isCompanionDeck(d.id)).map((d) => d.id)
  // Từ thuộc các bộ đang học — để biết thẻ câu đi kèm nào được học
  const wordIds = new Set<string>()
  if (companionDecks.length) for (const id of ids) for (const k of (await db.words.where('deckId').equals(id).primaryKeys()) as string[]) wordIds.add(k)
  return {
    ids,
    companionDecks,
    hasWord: (w) => ids.has(w.deckId),
    hasSentence: (s) => (isCompanionDeck(s.deckId) ? s.keywordIds.some((k) => wordIds.has(k)) : ids.has(s.deckId)),
  }
}
