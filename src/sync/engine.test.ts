import 'fake-indexeddb/auto'
import Dexie, { type Table } from 'dexie'
import { afterEach, describe, expect, it } from 'vitest'
import { VocaDB } from '@/db/db'
import { NEW_STUDY_STATE } from '@/db/cards'
import type { SentenceCard, WordCard } from '@/db/types'
import type { Fetcher } from '@/db/importer'
import type { WordEntry } from '@/lib/data-schema'
import { coalesce } from './coalesce'
import { SyncEngine, type SyncItem } from './engine'
import { missingBuiltinDecks, restoreBuiltinDecks } from './restore'

let n = 0
const opened: Dexie[] = []

function itemsTable(): Table<SyncItem, string> {
  const d = new Dexie(`items-${++n}`)
  d.version(1).stores({ items: 'id, kind, t' })
  opened.push(d)
  return d.table('items')
}

/** Một "thiết bị": DB chính riêng + bộ máy đồng bộ */
function device(items: Table<SyncItem, string>, user = 'u1') {
  const db = new VocaDB(`dev-${++n}`)
  opened.push(db)
  let clock = 1_000
  const engine = new SyncEngine(db, items, user, { debounceMs: 0, now: () => ++clock * 1000 + n })
  engine.listen()
  return { db, engine }
}

/** Đợi các thay đổi vừa ghi được gửi đi (debounce 0 + hàng đợi) */
const settle = async (...devs: { engine: SyncEngine }[]) => {
  await new Promise((r) => setTimeout(r, 5))
  for (const d of devs) await d.engine.flush()
}

const word = (id: string, extra: Partial<WordCard> = {}): WordCard =>
  ({
    id,
    language: 'en',
    word: id,
    pos: 'noun',
    meaningVi: 'nghĩa',
    examples: [],
    level: 'A1',
    ...NEW_STUDY_STATE,
    origin: 'builtin',
    deckId: 'en-A1',
    tags: [],
    mastery: { meaning: false, typed: false, spoken: false },
    createdAt: new Date(0),
    updatedAt: new Date(0),
    ...extra,
  }) as WordCard

const studied = (ladderLevel: 0 | 1 | 2 | 3 | 4, at: number) => ({
  ladderLevel,
  srs: { due: new Date(at + 86400_000), last_review: new Date(at), stability: 1, difficulty: 5, elapsed_days: 0, scheduled_days: 1, reps: 1, lapses: 0, state: 2, learning_steps: 0 } as unknown as WordCard['srs'],
})

afterEach(async () => {
  for (const d of opened.splice(0)) {
    d.close()
    await d.delete()
  }
})

describe('đồng bộ tiến độ giữa hai thiết bị', () => {
  it('học trên điện thoại → laptop thấy tiến độ; thẻ có sẵn chưa học không bị đẩy lên', async () => {
    const items = itemsTable()
    const phone = device(items)
    const laptop = device(items)
    await phone.db.words.bulkPut([word('apple'), word('pear')])
    await laptop.db.words.bulkPut([word('apple'), word('pear')])
    await phone.engine.fullSync()
    await laptop.engine.fullSync()
    expect(await items.count()).toBe(0)

    await phone.db.words.update('apple', studied(3, 5_000_000))
    await settle(phone)
    expect(await items.count()).toBe(1)

    await laptop.engine.pull()
    const a = await laptop.db.words.get('apple')
    expect(a?.ladderLevel).toBe(3)
    expect(a?.srs?.last_review).toEqual(new Date(5_000_000))
    expect((await laptop.db.words.get('pear'))?.ladderLevel).toBe(0)
  })

  it('tiến độ tới trước khi máy kia tải bộ từ: tải xong thì tiến độ được áp vào, không bị ghi đè bằng thẻ mới', async () => {
    const items = itemsTable()
    const phone = device(items)
    const laptop = device(items)
    await phone.db.words.put(word('apple'))
    await phone.engine.fullSync()
    await laptop.engine.fullSync()
    await phone.db.words.update('apple', studied(2, 5_000_000))
    await settle(phone)

    await laptop.engine.pull() // chưa có thẻ: chưa áp được
    expect(await laptop.db.words.get('apple')).toBeUndefined()
    await laptop.db.words.put(word('apple')) // tải bộ có sẵn
    await settle(laptop)
    expect((await laptop.db.words.get('apple'))?.ladderLevel).toBe(2)
    expect((await items.toArray())[0].p.ladderLevel).toBe(2)
  })

  it('học lại từ đầu trên một máy → máy kia cũng về như mới', async () => {
    const items = itemsTable()
    const phone = device(items)
    const laptop = device(items)
    await phone.db.words.put(word('apple', studied(3, 5_000_000)))
    await laptop.db.words.put(word('apple'))
    await phone.engine.fullSync()
    await laptop.engine.fullSync()
    expect((await laptop.db.words.get('apple'))?.ladderLevel).toBe(3)

    await laptop.db.words.update('apple', { ...NEW_STUDY_STATE, due: undefined })
    await settle(laptop)
    expect(await items.count()).toBe(0)
    await phone.engine.pull()
    const a = await phone.db.words.get('apple')
    expect(a?.ladderLevel).toBe(0)
    expect(a?.srs).toBeNull()
  })

  it('hai máy sửa hai trường khác nhau của cùng một thẻ: giữ cả hai', async () => {
    const itemsPhone = itemsTable()
    const itemsLaptop = itemsTable()
    const phone = device(itemsPhone)
    const laptop = device(itemsLaptop)
    const card = word('apple', studied(2, 5_000_000))
    await phone.db.words.put(card)
    await laptop.db.words.put(card)
    await phone.engine.fullSync()
    // "server" chuyển dòng sang laptop
    await itemsLaptop.bulkPut(await itemsPhone.toArray())
    await laptop.engine.fullSync()

    // Cả hai offline: điện thoại học tiếp, laptop ghim sao
    await phone.db.words.update('apple', studied(3, 6_000_000))
    await laptop.db.words.update('apple', { starred: true })
    await settle(phone, laptop)

    // "server" gộp theo từng trường rồi gửi lại cả hai máy
    const [rp, rl] = [(await itemsPhone.toArray())[0], (await itemsLaptop.toArray())[0]]
    const merged = { ...rp, p: { ...rp.p, starred: rl.p.starred }, t: Math.max(rp.t, rl.t) + 1 }
    await itemsPhone.put(merged)
    await itemsLaptop.put(merged)
    await phone.engine.pull()
    await laptop.engine.pull()
    for (const d of [phone, laptop]) {
      const a = await d.db.words.get('apple')
      expect(a?.ladderLevel).toBe(3)
      expect(a?.starred).toBe(true)
    }
  })

  it('đăng nhập lần đầu trên máy đã có dữ liệu: gộp, thẻ nào học gần đây hơn thì thắng', async () => {
    const items = itemsTable()
    const phone = device(items)
    await phone.db.words.bulkPut([word('apple', studied(3, 9_000_000)), word('pear', studied(1, 1_000_000))])
    await phone.engine.fullSync()

    const laptop = device(items)
    await laptop.db.words.bulkPut([word('apple', studied(1, 2_000_000)), word('pear', studied(4, 8_000_000)), word('kiwi', studied(2, 3_000_000))])
    await laptop.engine.fullSync()
    await phone.engine.pull()
    for (const d of [phone, laptop]) {
      expect((await d.db.words.get('apple'))?.ladderLevel).toBe(3)
      expect((await d.db.words.get('pear'))?.ladderLevel).toBe(4)
    }
    expect((await phone.db.words.get('kiwi'))).toBeUndefined() // thẻ có sẵn: chờ máy này tải bộ
    expect((await items.get('u1|w|kiwi'))?.p.ladderLevel).toBe(2)
  })

  it('xóa trống ô đã sửa (cụm từ, ghi chú) → máy kia cũng trống, không quay về nội dung gốc', async () => {
    const items = itemsTable()
    const laptop = device(items)
    const phone = device(items)
    const original = { ...studied(2, 5_000_000), usageNote: 'ghi chú gốc', collocations: [{ text: 'an apple', vi: 'một quả táo' }] }
    for (const d of [laptop, phone]) {
      await d.db.words.put(word('apple', original))
      await d.engine.fullSync()
    }
    await laptop.db.words.update('apple', { usageNote: undefined, collocations: undefined, userEdited: ['usageNote', 'collocations'] })
    await settle(laptop)
    await phone.engine.pull()
    await settle(phone)
    await laptop.engine.pull()
    for (const d of [laptop, phone]) {
      const a = await d.db.words.get('apple')
      expect(a?.usageNote).toBeUndefined()
      expect(a?.collocations).toBeUndefined()
      expect(a?.ladderLevel).toBe(2)
    }
  })

  it('sửa thẻ lúc chưa đăng nhập rồi mới khớp: không mất bản sửa dù máy kia ôn gần đây hơn; cùng một ô thì bản sửa sau thắng', async () => {
    const items = itemsTable()
    const phone = device(items)
    await phone.db.words.bulkPut([
      word('apple', studied(3, 9_000_000)),
      word('pear', { ...studied(3, 9_000_000), meaningVi: 'sửa trước', mnemonic: 'mẹo', userEdited: ['meaningVi', 'mnemonic'], editedAt: new Date(1_000) }),
      word('plum', { ...studied(1, 1_000_000), meaningVi: 'sửa sau', userEdited: ['meaningVi'], editedAt: new Date(2_000) }),
    ])
    await phone.engine.fullSync()

    const laptop = device(items)
    await laptop.db.words.bulkPut([
      word('apple', { ...studied(1, 2_000_000), meaningVi: 'quả táo', userEdited: ['meaningVi'], editedAt: new Date(1_000) }),
      word('pear', { ...studied(1, 2_000_000), meaningVi: 'sửa sau', userEdited: ['meaningVi'], editedAt: new Date(2_000) }),
      word('plum', { ...studied(3, 9_000_000), meaningVi: 'sửa trước', userEdited: ['meaningVi'], editedAt: new Date(1_000) }),
    ])
    await laptop.engine.fullSync()
    await phone.engine.pull()
    for (const d of [phone, laptop]) {
      const [apple, pear, plum] = await d.db.words.bulkGet(['apple', 'pear', 'plum'])
      expect(apple).toMatchObject({ meaningVi: 'quả táo', ladderLevel: 3, userEdited: ['meaningVi'] })
      expect(pear).toMatchObject({ meaningVi: 'sửa sau', mnemonic: 'mẹo', ladderLevel: 3 })
      expect(plum).toMatchObject({ meaningVi: 'sửa sau', ladderLevel: 3 })
    }
  })

  it('từ người dùng tự thêm và bộ thẻ riêng: tạo, sửa, xóa đều sang máy kia', async () => {
    const items = itemsTable()
    const phone = device(items)
    const laptop = device(items)
    await phone.engine.fullSync()
    await laptop.engine.fullSync()

    await phone.db.decks.put({ id: 'my-words-en-x', language: 'en', kind: 'words', source: 'user', title: 'Phim', enabled: true, count: 1 })
    await phone.db.words.put(word('u-en-1', { origin: 'user', word: 'serendipity', deckId: 'my-words-en-x' }))
    await settle(phone)
    await laptop.engine.pull()
    expect((await laptop.db.words.get('u-en-1'))?.word).toBe('serendipity')
    expect((await laptop.db.decks.get('my-words-en-x'))?.count).toBe(1)

    await laptop.db.words.update('u-en-1', { meaningVi: 'sự tình cờ may mắn' })
    await settle(laptop)
    await phone.engine.pull()
    expect((await phone.db.words.get('u-en-1'))?.meaningVi).toBe('sự tình cờ may mắn')

    await phone.db.words.delete('u-en-1')
    await settle(phone)
    await laptop.engine.pull()
    expect(await laptop.db.words.get('u-en-1')).toBeUndefined()
    expect((await laptop.db.decks.get('my-words-en-x'))?.count).toBe(0)
  })

  it('lượt ôn: mỗi lượt có uid, sang máy kia đúng một lần; xóa thẻ thì lượt ôn của nó cũng đi', async () => {
    const items = itemsTable()
    const phone = device(items)
    const laptop = device(items)
    await phone.engine.fullSync()
    await laptop.engine.fullSync()
    const log = { cardId: 'apple', cardType: 'word' as const, at: new Date(5_000), exercise: 'intro', rating: 3 as const, correct: true, ladderBefore: 0 as const, ladderAfter: 1 as const }
    await phone.db.reviews.add({ ...log })
    await laptop.db.reviews.add({ ...log, exercise: 'cloze' })
    await settle(phone, laptop)
    await phone.engine.pull()
    await laptop.engine.pull()
    await laptop.engine.pull()
    expect(await phone.db.reviews.count()).toBe(2)
    expect(await laptop.db.reviews.count()).toBe(2)
    const uids = (await phone.db.reviews.toArray()).map((r) => r.uid).sort()
    expect((await laptop.db.reviews.toArray()).map((r) => r.uid).sort()).toEqual(uids)

    await phone.db.reviews.where('cardId').equals('apple').delete()
    await settle(phone)
    await laptop.engine.pull()
    expect(await laptop.db.reviews.count()).toBe(0)
  })

  it('cài đặt học đồng bộ; lời nhắc chỉ ở máy này; tiến độ viết chữ Hán gộp theo từng chữ', async () => {
    const items = itemsTable()
    const phone = device(items)
    const laptop = device(items)
    await laptop.db.settings.put({ key: 'app', value: { newWordsPerDay: 5 } })
    await phone.engine.fullSync()
    await laptop.engine.fullSync()
    await phone.engine.pull()

    await phone.db.settings.put({ key: 'app', value: { newWordsPerDay: 12, reminder: { enabled: true, time: '07:00' } } })
    await phone.db.settings.put({ key: 'hanzi-progress', value: { 你: { tracedAt: 'a' } } })
    await laptop.db.settings.put({ key: 'hanzi-progress', value: { 好: { writtenAt: 'b' } } })
    await settle(phone, laptop)
    await phone.engine.pull()
    await laptop.engine.pull()

    const app = (await laptop.db.settings.get('app'))?.value as Record<string, unknown>
    expect(app.newWordsPerDay).toBe(12)
    expect(app.reminder).toBeUndefined()
    for (const d of [phone, laptop]) expect((await d.db.settings.get('hanzi-progress'))?.value).toEqual({ 你: { tracedAt: 'a' }, 好: { writtenAt: 'b' } })
  })

  it('API key đồng bộ theo từng key: máy mới có sẵn key, hai máy thêm hai key khác nhau thì giữ cả hai, xóa key thì máy kia cũng xóa', async () => {
    const items = itemsTable()
    const web = device(items)
    const phone = device(items)
    await web.db.settings.put({ key: 'app', value: { newWordsPerDay: 5, apiKeys: { unsplash: 'u-web' } } })
    await web.engine.fullSync()
    await phone.engine.fullSync()
    const keysOf = async (d: typeof web) => ((await d.db.settings.get('app'))?.value as { apiKeys?: Record<string, string> }).apiKeys
    expect(await keysOf(phone)).toEqual({ unsplash: 'u-web' })

    await web.db.settings.put({ key: 'app', value: { newWordsPerDay: 5, apiKeys: { unsplash: 'u-web', pexels: 'p-web' } } })
    await phone.db.settings.put({ key: 'app', value: { newWordsPerDay: 5, apiKeys: { unsplash: 'u-web', claude: 'sk-phone' } } })
    await settle(web, phone)
    await web.engine.pull()
    await phone.engine.pull()
    for (const d of [web, phone]) expect(await keysOf(d)).toEqual({ unsplash: 'u-web', pexels: 'p-web', claude: 'sk-phone' })

    await phone.db.settings.put({ key: 'app', value: { newWordsPerDay: 5, apiKeys: { pexels: 'p-web', claude: 'sk-phone' } } })
    await settle(phone)
    await web.engine.pull()
    expect(await keysOf(web)).toEqual({ pexels: 'p-web', claude: 'sk-phone' })
  })

  it('ảnh không ghi được trên máy nhận (Safari) không chặn cài đặt và API key; lần sau ghi lại được', async () => {
    const items = itemsTable()
    const web = device(items)
    const phone = device(items)
    await web.db.images.put({ id: 'img1', blob: new Blob(['abc'], { type: 'image/png' }), createdAt: new Date(1) })
    await web.db.settings.put({ key: 'app', value: { apiKeys: { unsplash: 'u-web' } } })
    await web.engine.fullSync()

    let broken = true
    phone.db.images.hook('creating', () => {
      if (broken) throw new Error('Error preparing Blob/File data to be stored in object store')
    })
    await phone.engine.fullSync()
    const keys = ((await phone.db.settings.get('app'))?.value as { apiKeys?: Record<string, string> }).apiKeys
    expect(keys).toEqual({ unsplash: 'u-web' })
    expect(await phone.db.images.count()).toBe(0)

    broken = false
    await phone.engine.pull()
    const img = await phone.db.images.get('img1')
    expect(await img?.blob.text()).toBe('abc')
  })

  it('khóa đồng bộ có userId: hai tài khoản trên cùng server không đè lên nhau', async () => {
    const items = itemsTable()
    const a = device(items, 'alice')
    const b = device(items, 'bob')
    await a.db.words.put(word('apple', studied(4, 5_000_000)))
    await b.db.words.put(word('apple', studied(1, 9_000_000)))
    await a.engine.fullSync()
    await b.engine.fullSync()
    await a.engine.pull()
    expect((await a.db.words.get('apple'))?.ladderLevel).toBe(4)
    expect((await items.toCollection().primaryKeys()).sort()).toEqual(['alice|w|apple', 'bob|w|apple'])
  })

  it('câu đi kèm từ (sinh ra lúc học) sang máy kia đầy đủ nội dung', async () => {
    const items = itemsTable()
    const phone = device(items)
    const laptop = device(items)
    await phone.engine.fullSync()
    await laptop.engine.fullSync()
    const companion = {
      id: 'x-apple', language: 'en', text: 'I ate an apple.', translationVi: 'Tôi ăn một quả táo.', keywords: [], keywordIds: ['apple'],
      deckId: 'examples-en', status: 'active', origin: 'builtin', generatedFrom: { wordId: 'apple', text: 'I ate an apple.' },
      ...NEW_STUDY_STATE, createdAt: new Date(1), updatedAt: new Date(1),
    } as SentenceCard
    await phone.db.decks.put({ id: 'examples-en', language: 'en', kind: 'sentences', source: 'builtin', title: 'Câu ví dụ', enabled: true, count: 1 })
    await phone.db.sentences.put(companion)
    await settle(phone)
    await laptop.engine.pull()
    expect((await laptop.db.sentences.get('x-apple'))?.text).toBe('I ate an apple.')
    expect((await laptop.db.decks.get('examples-en'))?.count).toBe(1)
  })

  it('máy mới đăng nhập: tự tải bộ có sẵn tài khoản đang học, rồi áp tiến độ (giữ bộ đã tắt)', async () => {
    const entry = (id: string): WordEntry => ({ id, language: 'en', word: id, level: 'A2', pos: ['noun'], meaningEn: [], examples: [], enriched: false, flagged: false, flags: [] })
    const fetcher: Fetcher = async (path) => {
      if (path === 'manifest.json') return { generatedAt: 'v1', decks: [{ file: 'en/A2.json', language: 'en', level: 'A2', count: 2, enriched: 0 }, { file: 'en/B1.json', language: 'en', level: 'B1', count: 1, enriched: 0 }] }
      if (path === 'en/A2.json') return [entry('apple'), entry('pear')]
      if (path === 'en/B1.json') return [entry('kiwi')]
      throw new Error(path)
    }
    const { importWordDeck } = await import('@/db/importer')
    const items = itemsTable()
    const phone = device(items)
    const manifest = await fetcher('manifest.json') as { generatedAt: string; decks: Parameters<typeof importWordDeck>[0][] }
    for (const m of manifest.decks) await importWordDeck(m, 'v1', { db: phone.db, fetcher })
    await phone.db.decks.update('en-B1', { enabled: false })
    await phone.db.words.update('pear', studied(3, 5_000_000))
    await phone.engine.fullSync()

    const laptop = device(items)
    await laptop.engine.fullSync()
    const missing = await missingBuiltinDecks(laptop.db, items, 'u1')
    expect(missing.map((r) => r.key).sort()).toEqual(['en-A2', 'en-B1'])
    expect(await restoreBuiltinDecks(laptop.db, missing, { fetcher })).toBe(2)
    await settle(laptop)
    expect((await laptop.db.words.get('pear'))?.ladderLevel).toBe(3)
    expect((await laptop.db.decks.get('en-B1'))?.enabled).toBe(false)
    expect(await missingBuiltinDecks(laptop.db, items, 'u1')).toEqual([])
  })
})

describe('đồng bộ chép chính tả', () => {
  const video = (id: string, at: string) => ({
    id, language: 'en', level: 'B1', theme: 'leisure', kind: 'talk', title: id, titleVi: 'Lời tự dán từ video', vocab: [], names: [],
    lines: [{ text: 'Hello there.', vi: '', start: 1, end: 3 }],
    video: { id: 'abc', start: 1, end: 3, createdAt: at },
  })
  const dict = async (db: VocaDB) => (await db.settings.get('dictation'))?.value as Record<string, any>
  const videos = async (db: VocaDB) => ((await db.settings.get('dictation-videos'))?.value as { lessons: { id: string }[] }).lessons.map((l) => l.id)

  it('bài video, điểm, chỗ đang làm dở, giọng và ghim sang máy kia', async () => {
    const items = itemsTable()
    const phone = device(items)
    const laptop = device(items)
    await phone.engine.fullSync()
    await laptop.engine.fullSync()
    await phone.db.settings.put({ key: 'dictation-videos', value: { lessons: [video('yt-b', '2026-02-01'), video('yt-a', '2026-01-01')] } })
    await phone.db.settings.put({
      key: 'dictation',
      value: {
        levels: { en: 'B1' },
        voices: { en: { A: 'Samantha' } },
        pinned: ['yt-a'],
        lessons: { 'en-a1-001': { best: 0.9, last: 0.8, at: '2026-01-02' } },
        progress: { 'yt-b': { mode: 'full', grades: [null], plays: 2, n: 1, at: '2026-01-03' } },
      },
    })
    await settle(phone)
    await laptop.engine.pull()
    const d = await dict(laptop.db)
    expect(d.levels).toEqual({ en: 'B1' })
    expect(d.voices).toEqual({ en: { A: 'Samantha' } })
    expect(d.pinned).toEqual(['yt-a'])
    expect(d.lessons['en-a1-001'].best).toBe(0.9)
    expect(d.progress['yt-b'].plays).toBe(2)
    expect(await videos(laptop.db)).toEqual(['yt-b', 'yt-a'])
  })

  it('hai máy làm hai bài khác nhau thì giữ cả hai; xoá bài video ở một máy thì máy kia cũng xoá', async () => {
    const items = itemsTable()
    const phone = device(items)
    const laptop = device(items)
    await phone.db.settings.put({ key: 'dictation-videos', value: { lessons: [video('yt-a', '2026-01-01')] } })
    await phone.engine.fullSync()
    await laptop.engine.fullSync()
    expect(await videos(laptop.db)).toEqual(['yt-a'])

    await phone.db.settings.put({ key: 'dictation', value: { levels: {}, lessons: { 'en-a1-001': { best: 1, last: 1, at: 'x' } } } })
    await laptop.db.settings.put({ key: 'dictation', value: { levels: {}, lessons: { 'zh-hsk1-001': { best: 0.5, last: 0.5, at: 'y' } } } })
    await settle(phone, laptop)
    await phone.engine.pull()
    await laptop.engine.pull()
    for (const dev of [phone, laptop]) expect(Object.keys((await dict(dev.db)).lessons).sort()).toEqual(['en-a1-001', 'zh-hsk1-001'])

    await laptop.db.settings.put({ key: 'dictation-videos', value: { lessons: [] } })
    await settle(laptop)
    await phone.engine.pull()
    expect(await videos(phone.db)).toEqual([])
  })
})

describe('đồng bộ không bỏ sót thay đổi', () => {
  it('máy khác sửa trường khác nhưng `t` của dòng vẫn là của máy này: vẫn nhận được', async () => {
    const items = itemsTable()
    const a = device(items)
    await a.db.words.add(word('apple', { starred: true }))
    await a.engine.fullSync()
    await a.db.words.update('apple', studied(2, 5_000))
    await settle(a)
    // Máy khác gửi trước, máy này gửi sau: server giữ mnemonic của máy kia và `t` của máy này
    await items.update('u1|w|apple', { 'p.mnemonic': 'quả táo' } as never)
    await a.engine.pull()
    const got = await a.db.words.get('apple')
    expect(got?.mnemonic).toBe('quả táo')
    expect(got?.ladderLevel).toBe(2)
  })

  it('gửi lỗi một lần: tự gửi lại, không mất thay đổi', async () => {
    const items = itemsTable()
    const db = new VocaDB(`dev-${++n}`)
    opened.push(db)
    const engine = new SyncEngine(db, items, 'u1', { debounceMs: 0, retryMs: 5, onError: () => {} })
    engine.listen()
    await db.words.add(word('apple'))
    await engine.fullSync()
    const real = items.bulkPut
    let failed = 0
    items.bulkPut = (() => {
      failed++
      items.bulkPut = real
      return Promise.reject(new Error('lỗi tạm thời'))
    }) as never
    await db.words.update('apple', { starred: true })
    await expect.poll(async () => (await items.get('u1|w|apple'))?.p.starred, { timeout: 1000 }).toBe(true)
    expect(failed).toBe(1)
    engine.stop()
  })

  it('coalesce: tín hiệu tới giữa lúc đang chạy thì chạy lại sau đó, không chồng lên nhau', async () => {
    let runs = 0
    let active = 0
    let release = () => {}
    const run = coalesce(async () => {
      expect(++active).toBe(1)
      if (++runs === 1) await new Promise<void>((r) => (release = r))
      active--
    })
    const first = run()
    void run()
    void run()
    release()
    await first
    expect(runs).toBe(2)
  })
})
