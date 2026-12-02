import Dexie, { type EntityTable } from 'dexie'
import { appLevel, ZH_EXTRA_LEVELS } from '@/lib/data-schema'
import { captureMiddleware, newUid } from '@/sync/capture'
import type { Deck, Dialogue, Language, ReviewLog, SentenceCard, Setting, StoredImage, SyncSeen, WordCard } from './types'

/** Tên bộ mặc định (cả bộ từ lẫn bộ câu) — nơi thẻ rơi vào khi không chọn bộ riêng. */
export const defaultDeckTitle = (l: Language) => `default (${l === 'en' ? 'Tiếng Anh' : 'Tiếng Trung'})`

export class VocaDB extends Dexie {
  words!: EntityTable<WordCard, 'id'>
  sentences!: EntityTable<SentenceCard, 'id'>
  decks!: EntityTable<Deck, 'id'>
  reviews!: EntityTable<ReviewLog, 'id'>
  dialogues!: EntityTable<Dialogue, 'id'>
  images!: EntityTable<StoredImage, 'id'>
  settings!: EntityTable<Setting, 'key'>
  /** Chỉ trên máy này: trạng thái đã khớp với bản đồng bộ của từng mục (xem src/sync/engine.ts) */
  syncSeen!: EntityTable<SyncSeen, 'id'>

  constructor(name = 'vocamaster') {
    super(name)
    this.use(captureMiddleware)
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
    // v2: bộ từ mặc định đổi tên “Từ của tôi (…)” → “default (…)” (bỏ qua bộ người dùng đã tự đổi tên)
    this.version(2)
      .stores({})
      .upgrade((tx) =>
        tx
          .table('decks')
          .where('id')
          .anyOf('my-words-en', 'my-words-zh')
          .modify((d: Deck) => {
            if (d.title === `Từ của tôi (${d.language === 'en' ? 'tiếng Anh' : 'tiếng Trung'})`) d.title = defaultDeckTitle(d.language)
          }),
      )
    // v3: bộ câu mặc định “Câu của tôi (…)” → “default (…)” — câu từ OCR, phụ đề, tab Câu
    this.version(3)
      .stores({})
      .upgrade((tx) =>
        tx
          .table('decks')
          .where('id')
          .anyOf('my-sentences-en', 'my-sentences-zh')
          .modify((d: Deck) => {
            if (d.title === `Câu của tôi (${d.language === 'en' ? 'tiếng Anh' : 'tiếng Trung'})`) d.title = defaultDeckTitle(d.language)
          }),
      )
    // v4: câu ví dụ chọn khi “Thêm từ” trước đây bị tạo thành thẻ câu riêng trong bộ câu default.
    // Câu đó đã được lưu sẵn trong thẻ từ → xóa thẻ câu thừa nếu chưa học, chưa ghim, chưa sửa.
    this.version(4)
      .stores({})
      .upgrade(async (tx) => {
        const words = new Map((await tx.table('words').toArray()).map((w: WordCard) => [w.id, w]))
        const removed = new Map<string, number>()
        await tx
          .table('sentences')
          .filter((s: SentenceCard) => {
            const w = s.keywordIds.length === 1 ? words.get(s.keywordIds[0]) : undefined
            const auto = s.origin === 'user' && !s.generatedFrom && ['AI tạo', 'Câu ví dụ', 'Tatoeba'].includes(s.source?.title ?? '')
            const untouched = !s.srs && !s.knownAt && !s.starred && !s.userEdited?.length && !s.image && !s.mnemonic
            const hit = auto && untouched && !!w?.examples.some((e) => e.text === s.text)
            if (hit) removed.set(s.deckId, (removed.get(s.deckId) ?? 0) + 1)
            return hit
          })
          .delete()
        for (const [deckId, n] of removed) await tx.table('decks').where('id').equals(deckId).modify((d: Deck) => void (d.count = Math.max(0, d.count - n)))
      })
    // v5: app chỉ dạy HSK 1–4 → từ đã lưu nhãn HSK 3.0 cấp 5/6/7–9 (HSK 2.0 cấp 1–4) gắn lại theo cấp cũ.
    // Từ tự thêm trước đây không lưu cấp cũ → HSK4 (cấp cao nhất app dạy; đúng cho mọi từ HSK 3.0 cấp 7–9).
    this.version(5)
      .stores({})
      .upgrade(async (tx) => {
        await tx
          .table('words')
          .filter((w: WordCard) => w.language === 'zh')
          .modify((w: WordCard) => {
            const level = appLevel(w)
            w.level = (ZH_EXTRA_LEVELS as readonly string[]).includes(level) ? 'HSK4' : level
          })
      })
    // v6: đồng bộ giữa các thiết bị — lượt ôn có uid ổn định; bảng syncSeen ghi trạng thái đã khớp
    this.version(6)
      .stores({ reviews: '++id, cardId, cardType, at, uid', syncSeen: 'id, t' })
      .upgrade((tx) =>
        tx
          .table('reviews')
          .toCollection()
          .modify((r: ReviewLog) => {
            if (!r.uid) r.uid = newUid()
          }),
      )
  }
}

export const db = new VocaDB()
