import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it } from 'vitest'
import { db } from './db'
import { deckScope } from './deckScope'

const sentence = (id: string, deckId: string, wordId: string) => ({ id, deckId, keywordIds: [wordId] })

beforeEach(async () => {
  await db.delete()
  await db.open()
  await db.decks.bulkPut([
    { id: 'my-words-en-sasuke', language: 'en', kind: 'words', source: 'user', title: 'sasuke', enabled: true, count: 1 },
    { id: 'my-words-en-itachi', language: 'en', kind: 'words', source: 'user', title: 'uchiha itachi', enabled: false, count: 1 },
    // Bộ hệ thống đang tắt: không được ảnh hưởng tới thẻ câu đi kèm
    { id: 'examples-en', language: 'en', kind: 'sentences', source: 'builtin', title: 'Câu ví dụ của từ (tiếng Anh)', enabled: false, count: 2 },
    { id: 'my-sentences-en', language: 'en', kind: 'sentences', source: 'user', title: 'default (Tiếng Anh)', enabled: true, count: 0 },
  ])
  await db.words.bulkPut([
    { id: 'w-incredible', deckId: 'my-words-en-sasuke' },
    { id: 'w-afford', deckId: 'my-words-en-itachi' },
  ] as never)
})

describe('thẻ câu đi kèm theo bộ của từ', () => {
  it('bộ của từ bật → có thẻ câu đi kèm; bộ tắt → không, bất kể cờ của bộ hệ thống', async () => {
    const s = await deckScope()
    expect(s.hasSentence(sentence('x-w-incredible', 'examples-en', 'w-incredible'))).toBe(true)
    expect(s.hasSentence(sentence('x-w-afford', 'examples-en', 'w-afford'))).toBe(false)
    expect(s.hasSentence(sentence('us-1', 'my-sentences-en', 'w-afford'))).toBe(true)
    expect(s.ids.has('examples-en')).toBe(false)
  })
  it('học riêng một bộ → chỉ thẻ câu đi kèm của từ trong bộ đó', async () => {
    const s = await deckScope('my-words-en-itachi')
    expect(s.hasSentence(sentence('x-w-afford', 'examples-en', 'w-afford'))).toBe(true)
    expect(s.hasSentence(sentence('x-w-incredible', 'examples-en', 'w-incredible'))).toBe(false)
    expect(s.hasSentence(sentence('us-1', 'my-sentences-en', 'w-afford'))).toBe(false)
  })
})
