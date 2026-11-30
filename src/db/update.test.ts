/**
 * Cập nhật bộ dữ liệu (importWordDeck) không được làm mất dữ liệu cá nhân,
 * và thẻ câu tự sinh đi kèm từ phải theo câu ví dụ mới (trừ khi người dùng đã sửa).
 * Dùng db mặc định vì recordAnswer/ensureCompanionSentence ghi vào db đó.
 */
import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it } from 'vitest'
import { db } from './db'
import { importWordDeck, type ManifestDeck } from './importer'
import { buildWordCard } from './cards'
import type { WordEntry } from '@/lib/data-schema'
import { loadStudyCard, recordAnswer } from '@/features/study/store'
import { updateSentence } from '@/features/manage/store'
import { saveSettings } from '@/lib/settings'

const meta: ManifestDeck = { file: 'en/A2.json', language: 'en', level: 'A2', count: 2, enriched: 2 }
const zhMeta: ManifestDeck = { file: 'zh/hsk1.json', language: 'zh', level: 'HSK1', count: 1, enriched: 1 }

const apple = (examples: WordEntry['examples'], over: Partial<WordEntry> = {}): WordEntry => ({
  id: 'en-apple-n',
  language: 'en',
  word: 'apple',
  level: 'A2',
  pos: ['n'],
  meaningEn: [],
  meaningVi: 'quả táo',
  frequencyRank: 1,
  examples,
  enriched: true,
  flagged: false,
  flags: [],
  ...over,
})
const pear = (examples: WordEntry['examples']): WordEntry => ({ ...apple(examples), id: 'en-pear-n', word: 'pear', meaningVi: 'quả lê', frequencyRank: 2 })

const A = { text: 'I eat an apple every day.', vi: 'Mình ăn một quả táo mỗi ngày.', source: 'tatoeba' as const, tatoebaId: 11 }
const B = { text: 'This apple is very sweet.', vi: 'Quả táo này ngọt lắm.', source: 'user' as const }
const P = { text: 'This pear is green.', vi: 'Quả lê này màu xanh.', source: 'ai' as const }

const importWith = (entries: WordEntry[], version: string, m = meta) => importWordDeck(m, version, { fetcher: async () => entries })
const learn = async (id: string) => {
  const item = { cardType: 'word' as const, id, isNew: true }
  return recordAnswer({ item, card: (await loadStudyCard(item))!, kind: 'intro', rating: 3, correct: true, ms: 1000 })
}

beforeEach(async () => {
  await db.delete()
  await db.open()
  await saveSettings({ newWordsPerDay: 10, dailyMinutes: 30 })
})

describe('cập nhật bộ từ giữ dữ liệu cá nhân', () => {
  it('giữ dấu ghim, lịch FSRS, tiến độ, đã biết, tạm ngưng, ảnh, mẹo nhớ, tag và trường người dùng sửa', async () => {
    await importWith([apple([A])], 'v1')
    await learn('en-apple-n')
    const before = (await db.words.get('en-apple-n'))!
    const personal = {
      starred: true,
      suspended: true,
      knownAt: new Date(2026, 0, 1),
      image: { imageId: 'img1', provider: 'upload' as const },
      mnemonic: 'táo đỏ',
      tags: ['trái cây'],
      meaningVi: 'táo (mình tự ghi)',
      userEdited: ['meaningVi'],
    }
    await db.words.update('en-apple-n', personal)
    await importWith([apple([B], { meaningVi: 'quả táo (bản mới)' })], 'v2')
    const after = (await db.words.get('en-apple-n'))!
    expect(after).toMatchObject(personal)
    expect(after.srs).toEqual(before.srs)
    expect(after.due).toEqual(before.due)
    expect(after.ladderLevel).toBe(before.ladderLevel)
    expect(after.mastery).toEqual(before.mastery)
    expect(after.createdAt).toEqual(before.createdAt)
    // Nội dung không bị người dùng sửa thì vẫn theo dữ liệu mới
    expect(after.examples.map((e) => e.text)).toEqual([B.text])
  })
})

describe('thẻ câu tự sinh đi kèm từ', () => {
  it('thẻ tự sinh chưa sửa theo câu ví dụ mới; tiến độ câu học lại từ bậc Làm quen, giữ ghim và lịch sử', async () => {
    await importWith([apple([A])], 'v1')
    const out = await learn('en-apple-n')
    expect(out.companionSentenceId).toBe('x-en-apple-n')
    const sItem = { cardType: 'sentence' as const, id: 'x-en-apple-n', isNew: true }
    await recordAnswer({ item: sItem, card: (await loadStudyCard(sItem))!, kind: 'intro', rating: 3, correct: true, ms: 1000 })
    await db.sentences.update('x-en-apple-n', { starred: true })
    const logs = await db.reviews.count()
    const old = (await db.sentences.get('x-en-apple-n'))!
    expect(old.ladderLevel).toBe(1)

    await importWith([apple([B])], 'v2')
    const s = (await db.sentences.get('x-en-apple-n'))!
    expect(s.text).toBe(B.text)
    expect(s.translationVi).toBe(B.vi)
    expect(s.keywords).toEqual([{ text: 'apple', start: 5, end: 10, wordId: 'en-apple-n' }])
    expect(s.keywordIds).toEqual(['en-apple-n'])
    expect(s.source).toEqual({ kind: 'other', title: 'Câu ví dụ' })
    // Câu khác hẳn: không công nhận đã thuộc câu mới, nhưng không xóa lịch sử
    expect(s.ladderLevel).toBe(0)
    expect(s.correctStreak).toBe(0)
    expect(s.srs).not.toBeNull()
    expect(s.contentChangedAt).toBeInstanceOf(Date)
    expect(s.starred).toBe(true)
    expect(await db.reviews.count()).toBe(logs)
    expect(await db.sentences.where('keywordIds').equals('en-apple-n').count()).toBe(1)
  })

  it('chỉ đổi bản dịch: cập nhật bản dịch, giữ nguyên tiến độ', async () => {
    await importWith([apple([A])], 'v1')
    await learn('en-apple-n')
    const before = (await db.sentences.get('x-en-apple-n'))!
    await importWith([apple([{ ...A, vi: 'Ngày nào mình cũng ăn một quả táo.' }])], 'v2')
    const s = (await db.sentences.get('x-en-apple-n'))!
    expect(s.text).toBe(A.text)
    expect(s.translationVi).toBe('Ngày nào mình cũng ăn một quả táo.')
    expect(s.ladderLevel).toBe(before.ladderLevel)
    expect(s.srs).toEqual(before.srs)
    expect(s.contentChangedAt).toBeUndefined()
  })

  it('thẻ người dùng đã sửa được giữ nguyên', async () => {
    await importWith([apple([A])], 'v1')
    await learn('en-apple-n')
    await updateSentence((await db.sentences.get('x-en-apple-n'))!, { translationVi: 'Bản dịch của mình.' })
    await importWith([apple([B])], 'v2')
    const s = (await db.sentences.get('x-en-apple-n'))!
    expect(s.text).toBe(A.text)
    expect(s.translationVi).toBe('Bản dịch của mình.')
  })

  it('thẻ tạo trước khi có thông tin nguồn: chỉ cập nhật khi nội dung còn khớp đúng câu ví dụ cũ', async () => {
    await importWith([apple([A]), pear([P])], 'v1')
    await learn('en-apple-n')
    await learn('en-pear-n')
    // Giả lập thẻ cũ: không có generatedFrom; thẻ lê đã bị sửa chữ trước đây (không có dấu vết userEdited)
    for (const id of ['x-en-apple-n', 'x-en-pear-n']) await db.sentences.update(id, { generatedFrom: undefined })
    await db.sentences.update('x-en-pear-n', { text: 'This pear is green and fresh.' })
    await importWith([apple([B]), pear([{ ...P, text: 'I like this pear.' }])], 'v2')
    expect((await db.sentences.get('x-en-apple-n'))!.text).toBe(B.text)
    expect((await db.sentences.get('x-en-pear-n'))!.text).toBe('This pear is green and fresh.')
  })

  it('không tạo thẻ câu cho từ chưa từng có thẻ đi kèm; không thay bằng nội dung rỗng', async () => {
    await importWith([apple([A]), pear([P])], 'v1')
    await learn('en-apple-n')
    await importWith([apple([]), pear([{ ...P, text: 'I like this pear.' }])], 'v2')
    expect(await db.sentences.get('x-en-pear-n')).toBeUndefined()
    expect((await db.sentences.get('x-en-apple-n'))!.text).toBe(A.text)
    expect(await db.sentences.count()).toBe(1)
  })

  it('cập nhật lại cùng phiên bản không đổi gì thêm', async () => {
    await importWith([apple([A])], 'v1')
    await learn('en-apple-n')
    await importWith([apple([B])], 'v2')
    const words = await db.words.toArray()
    const sentences = await db.sentences.toArray()
    const strip = <T extends { updatedAt: Date }>(xs: T[]) => xs.map(({ updatedAt: _u, ...rest }) => rest)
    await importWith([apple([B])], 'v2')
    expect(strip(await db.sentences.toArray())).toEqual(strip(sentences))
    expect(strip(await db.words.toArray())).toEqual(strip(words))
  })

  it('tiếng Trung: đồng bộ pinyin và vị trí từ khóa', async () => {
    const ni = (examples: WordEntry['examples']): WordEntry => ({ ...apple(examples), id: 'zh-你', language: 'zh', word: '你', level: 'HSK1', pinyin: 'nǐ' })
    await importWith([ni([{ text: '你好。', vi: 'Chào bạn.', pinyin: 'nǐ hǎo。', source: 'ai' }])], 'v1', zhMeta)
    // Câu đi kèm tiếng Trung chỉ tạo khi người học đọc hiểu được (đã biết 好)
    await db.words.put({ ...buildWordCard({ ...ni([]), id: 'zh-好', word: '好' }, 'zh-HSK1', undefined, new Date()), knownAt: new Date() })
    await learn('zh-你')
    expect((await db.sentences.get('x-zh-你'))?.text).toBe('你好。')
    await importWith([ni([{ text: '谢谢你。', vi: 'Cảm ơn bạn.', pinyin: 'xiè xie nǐ。', source: 'ai' }])], 'v2', zhMeta)
    const s = (await db.sentences.get('x-zh-你'))!
    expect(s).toMatchObject({ text: '谢谢你。', pinyin: 'xiè xie nǐ。', translationVi: 'Cảm ơn bạn.', keywordIds: ['zh-你'] })
    expect(s.keywords[0]).toMatchObject({ text: '你', start: 2, end: 3 })
  })
})

describe('cấp HSK hiển thị', () => {
  it('nhập bộ bổ sung: từ HSK 3.0 cấp 7–9 thuộc HSK 2.0 cấp 4 được lưu là HSK4', async () => {
    const key = { ...apple([]), id: 'zh-钥匙', language: 'zh' as const, word: '钥匙', level: 'HSK7-9' as const, oldHskLevel: 4, meaningVi: 'chìa khóa' }
    await importWordDeck({ file: 'zh/hsk-extra.json', language: 'zh', level: 'extra', count: 1, enriched: 1 }, 'v1', { fetcher: async () => [key] })
    expect((await db.words.get('zh-钥匙'))?.level).toBe('HSK4')
  })
})
