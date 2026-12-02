import 'fake-indexeddb/auto'
import Dexie from 'dexie'
import { describe, expect, it } from 'vitest'
import { VocaDB } from './db'

describe('nâng cấp DB v2', () => {
  it('đổi tên bộ mặc định “Từ/Câu của tôi” → “default”, giữ tên người dùng tự đặt', async () => {
    const old = new Dexie('upgrade-test')
    old.version(1).stores({ words: 'id', sentences: 'id', decks: 'id, language, kind', reviews: '++id', dialogues: 'id', images: 'id', settings: 'key' })
    await old.table('decks').bulkPut([
      { id: 'my-words-en', language: 'en', kind: 'words', source: 'user', title: 'Từ của tôi (tiếng Anh)', enabled: true, count: 3 },
      { id: 'my-words-zh', language: 'zh', kind: 'words', source: 'user', title: 'Hán tự yêu thích', enabled: true, count: 1 },
      { id: 'my-sentences-en', language: 'en', kind: 'sentences', source: 'user', title: 'Câu của tôi (tiếng Anh)', enabled: true, count: 0 },
    ])
    old.close()
    const db = new VocaDB('upgrade-test')
    expect((await db.decks.get('my-words-en'))?.title).toBe('default (Tiếng Anh)')
    expect((await db.decks.get('my-words-zh'))?.title).toBe('Hán tự yêu thích')
    expect((await db.decks.get('my-sentences-en'))?.title).toBe('default (Tiếng Anh)')
    db.close()
  })
  it('v4: xóa thẻ câu tự tạo từ câu ví dụ khi chưa học; giữ thẻ đã học và câu bạn tự bắt', async () => {
    const old = new Dexie('upgrade-test-4')
    old.version(3).stores({ words: 'id', sentences: 'id, deckId', decks: 'id, language, kind', reviews: '++id', dialogues: 'id', images: 'id', settings: 'key' })
    await old.table('words').put({ id: 'u-en-1', language: 'en', word: 'incredible', deckId: 'my-words-en-sasuke', examples: [{ text: 'It was incredible.', vi: 'Thật khó tin.' }, { text: 'An incredible view.', vi: 'Cảnh tuyệt vời.' }] })
    const base = { language: 'en', keywordIds: ['u-en-1'], keywords: [], deckId: 'my-sentences-en', status: 'active', origin: 'user', srs: null }
    await old.table('sentences').bulkPut([
      { ...base, id: 's1', text: 'It was incredible.', source: { kind: 'other', title: 'AI tạo' } },
      { ...base, id: 's2', text: 'An incredible view.', source: { kind: 'url', title: 'Tatoeba' }, srs: { lapses: 0 } },
      { ...base, id: 's3', text: 'It was incredible.', source: { kind: 'other', title: 'Netflix' } },
    ])
    await old.table('decks').put({ id: 'my-sentences-en', language: 'en', kind: 'sentences', source: 'user', title: 'default (Tiếng Anh)', enabled: true, count: 3 })
    old.close()
    const db = new VocaDB('upgrade-test-4')
    expect((await db.sentences.toArray()).map((x) => x.id).sort()).toEqual(['s2', 's3'])
    expect((await db.decks.get('my-sentences-en'))?.count).toBe(2)
    db.close()
  })
  it('v5: từ tiếng Trung đã lưu nhãn HSK 5/6/7–9 được gắn lại theo cấp HSK 2.0 cũ, không rõ cấp cũ thì HSK4', async () => {
    const old = new Dexie('upgrade-test-5')
    old.version(4).stores({ words: 'id', sentences: 'id, deckId', decks: 'id, language, kind', reviews: '++id', dialogues: 'id', images: 'id', settings: 'key' })
    await old.table('words').bulkPut([
      { id: 'zh-钥匙', language: 'zh', word: '钥匙', level: 'HSK7-9', oldHskLevel: 4, origin: 'builtin' },
      { id: 'zh-孤单', language: 'zh', word: '孤单', level: 'HSK7-9', origin: 'user' },
      { id: 'zh-你', language: 'zh', word: '你', level: 'HSK1', oldHskLevel: 1, origin: 'builtin' },
      { id: 'u-zh-2', language: 'zh', word: '某', level: 'HSK6', origin: 'user' },
      { id: 'u-zh-3', language: 'zh', word: '某某', origin: 'user' },
    ])
    old.close()
    const db = new VocaDB('upgrade-test-5')
    expect((await db.words.get('zh-钥匙'))?.level).toBe('HSK4')
    expect((await db.words.get('zh-孤单'))?.level).toBe('HSK4')
    expect((await db.words.get('zh-你'))?.level).toBe('HSK1')
    expect((await db.words.get('u-zh-2'))?.level).toBe('HSK4')
    expect((await db.words.get('u-zh-3'))?.level).toBeUndefined()
    db.close()
  })
  it('v6: lượt ôn cũ được gắn uid (để đồng bộ giữa các thiết bị), lượt mới tự có uid', async () => {
    const old = new Dexie('upgrade-test-6')
    old.version(5).stores({ words: 'id', sentences: 'id', decks: 'id', reviews: '++id, cardId, cardType, at', dialogues: 'id', images: 'id', settings: 'key' })
    await old.table('reviews').bulkAdd([{ cardId: 'a', at: new Date() }, { cardId: 'b', at: new Date() }])
    old.close()
    const db = new VocaDB('upgrade-test-6')
    const uids = (await db.reviews.toArray()).map((r) => r.uid)
    expect(uids.every(Boolean)).toBe(true)
    expect(new Set(uids).size).toBe(2)
    const id = await db.reviews.add({ cardId: 'c', cardType: 'word', at: new Date(), exercise: 'intro', rating: 3, correct: true, ladderBefore: 0, ladderAfter: 1 })
    expect((await db.reviews.get(id))?.uid).toBeTruthy()
    db.close()
  })
})
