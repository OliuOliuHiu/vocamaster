import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it } from 'vitest'
import { db } from '@/db/db'
import { buildSessionQueue } from '@/features/study/store'
import { addInboxSentence, approveSentence, knownWordsIn, saveUserWord, userSentenceDeck, userWordDeck, type WordDraft } from './store'

const draft = (over: Partial<WordDraft> = {}): WordDraft => ({
  language: 'en',
  word: 'gaslight',
  pos: ['verb'],
  meaningVi: 'thao túng tâm lý',
  meaningEn: [],
  isAbstract: true,
  ...over,
})

beforeEach(async () => {
  await db.delete()
  await db.open()
})

describe('thêm từ của tôi', () => {
  it('nghĩa AI/từ điển gợi ý mà người dùng chưa sửa thì lưu đúng nguồn', async () => {
    const ai = await saveUserWord(draft({ word: 'burnout', suggested: { meaningVi: 'ai' } }), [])
    const dict = await saveUserWord(draft({ language: 'zh', word: '内卷', suggested: { meaningVi: 'dict' } }), [])
    const mine = await saveUserWord(draft(), [])
    expect((await db.words.get(ai))?.meaningViSource).toBe('ai')
    expect((await db.words.get(dict))?.meaningViSource).toBe('cvdict')
    expect((await db.words.get(mine))?.meaningViSource).toBe('user')
  })

  it('lưu từ + câu ví dụ nằm trong thẻ từ (không tạo thẻ câu riêng), từ vào phiên học như thẻ mới', async () => {
    const id = await saveUserWord(draft(), [
      { key: 't:1', text: 'He tried to gaslight me.', vi: 'Anh ta cố thao túng tâm lý tôi.', source: 'tatoeba', tatoebaId: 1 },
    ])
    const w = await db.words.get(id)
    expect(w).toMatchObject({ origin: 'user', deckId: userWordDeck('en'), ladderLevel: 0, srs: null, meaningVi: 'thao túng tâm lý' })
    expect(w?.examples).toEqual([expect.objectContaining({ text: 'He tried to gaslight me.', vi: 'Anh ta cố thao túng tâm lý tôi.' })])
    expect(await db.sentences.count()).toBe(0)
    expect(await db.decks.get(userSentenceDeck('en'))).toBeUndefined()
    expect((await db.decks.get(userWordDeck('en')))?.enabled).toBe(true)
    const q = await buildSessionQueue()
    expect(q.some((x) => x.id === id && x.isNew)).toBe(true)
  })

  it('từ trong Inbox (thêm hàng loạt) chưa vào phiên học', async () => {
    const id = await saveUserWord(draft({ word: 'vibe' }), [], { inbox: true })
    expect((await db.words.get(id))?.inbox).toBe(true)
    expect((await buildSessionQueue()).some((x) => x.id === id)).toBe(false)
  })
})

describe('bắt câu', () => {
  it('câu vào Inbox, duyệt thì gắn từ khóa và tạo từ mới cho từ khóa chưa có', async () => {
    const existing = await saveUserWord(draft({ word: 'deadline', meaningVi: 'hạn chót' }), [])
    const id = await addInboxSentence('The deadline is tomorrow, no cap.', 'en', { kind: 'movie', title: 'Phim X', timestamp: '00:12:31' })
    expect((await db.sentences.get(id))?.status).toBe('inbox')
    expect((await knownWordsIn('The deadline is tomorrow, no cap.', 'en')).map((k) => k.text)).toEqual(['deadline'])

    const { createdWords } = await approveSentence(
      id,
      { text: 'The deadline is tomorrow, no cap.', translationVi: 'Hạn chót là ngày mai, nói thật đấy.', keywords: ['deadline', 'no cap'] },
      async (kw, language) => draft({ word: kw, language, meaningVi: '' }),
    )
    expect(createdWords).toEqual(['no cap'])
    const s = await db.sentences.get(id)
    expect(s?.status).toBe('active')
    expect(s?.keywordIds).toContain(existing)
    expect(s?.keywords.map((k) => k.text)).toEqual(['deadline', 'no cap'])
    expect(s?.source).toMatchObject({ title: 'Phim X', timestamp: '00:12:31' })
  })

  it('câu tiếng Trung có pinyin tự động', async () => {
    const id = await addInboxSentence('你先忙吧。', 'zh')
    expect((await db.sentences.get(id))?.pinyin).toContain('máng')
  })
})
