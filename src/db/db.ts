import Dexie, { type EntityTable } from 'dexie'
import type { Deck, Dialogue, ReviewLog, SentenceCard, Setting, StoredImage, WordCard } from './types'

export class VocaDB extends Dexie {
  words!: EntityTable<WordCard, 'id'>
  sentences!: EntityTable<SentenceCard, 'id'>
  decks!: EntityTable<Deck, 'id'>
  reviews!: EntityTable<ReviewLog, 'id'>
  dialogues!: EntityTable<Dialogue, 'id'>
  images!: EntityTable<StoredImage, 'id'>
  settings!: EntityTable<Setting, 'key'>

  constructor(name = 'vocamaster') {
    super(name)
    // Lưu ý: IndexedDB không đánh chỉ mục được giá trị boolean → lọc trong bộ nhớ
    this.version(1).stores({
      words: 'id, language, deckId, origin, word, level, topic, due, ladderLevel, [language+level]',
      sentences: 'id, language, deckId, status, situation, origin, due, ladderLevel, *keywordIds',
      decks: 'id, language, kind',
      reviews: '++id, cardId, cardType, at',
      dialogues: 'id, language, situation',
      images: 'id',
      settings: 'key',
    })
  }
}

export const db = new VocaDB()
