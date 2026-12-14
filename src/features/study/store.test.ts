import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it } from 'vitest'
import { db } from '@/db/db'
import { buildWordCard } from '@/db/cards'
import type { WordEntry } from '@/lib/data-schema'
import { buildSessionQueue, getDailyCounts, leechCards, loadStudyCard, promoteCard, recordAnswer } from './store'
import { statsFor, topicOverview } from '@/features/topics/store'
import { createEmptyCard } from 'ts-fsrs'
import { getSettings, saveSettings } from '@/lib/settings'
import { dayKey } from '@/features/stats/stats'

const entry = (i: number, over: Partial<WordEntry> = {}): WordEntry => ({
  id: `en-w${i}-v`,
  language: 'en',
  word: `word${i}`,
  level: 'A2',
  pos: ['verb'],
  meaningEn: [],
  meaningVi: `nghĩa ${i}`,
  frequencyRank: i,
  examples: [{ text: `I like word${i} a lot.`, vi: `Tôi thích từ ${i}.`, source: 'tatoeba', tatoebaId: 100 + i }],
  enriched: true,
  flagged: false,
  flags: [],
  ...over,
})

beforeEach(async () => {
  await db.delete()
  await db.open()
  const now = new Date()
  await db.words.bulkPut(Array.from({ length: 15 }, (_, i) => buildWordCard(entry(i + 1), 'en-A2', undefined, now)))
  await db.decks.put({ id: 'en-A2', language: 'en', kind: 'words', source: 'builtin', title: 'A2', enabled: true, count: 15 })
  // Các phép thử dưới đây giả định giới hạn 10 từ mới mỗi ngày, và đủ thời gian để học hết số đó
  await saveSettings({ newWordsPerDay: 10, dailyMinutes: 30 })
})

describe('phiên học', () => {
  it('lấy đúng số từ mới mỗi ngày, theo tần suất', async () => {
    const q = await buildSessionQueue()
    expect(q).toHaveLength(10)
    expect(q[0]).toMatchObject({ id: 'en-w1-v', isNew: true, cardType: 'word' })
  })

  it('hết giới hạn ngày: phiên hằng ngày không có từ mới, nhưng học thêm / học theo bộ thì có', async () => {
    const q = await buildSessionQueue()
    for (const item of q) {
      await recordAnswer({ item, card: (await loadStudyCard(item))!, kind: 'intro', rating: 3, correct: true, ms: 1 })
    }
    const counts = await getDailyCounts()
    expect(counts.newWordsToday).toBe(10)
    expect(counts.newWordsLeft).toBe(0)
    expect((await getDailyCounts({ extra: true })).newWordsLeft).toBe(5)
    expect((await getDailyCounts({ deckId: 'en-A2' })).newWordsLeft).toBe(5)
  })

  it('ôn thẻ hay quên: lấy thẻ quên ≥ 3 lần, quên nhiều nhất trước, không cần đến hạn', async () => {
    const far = new Date(Date.now() + 30 * 86400_000)
    await db.words.update('en-w1-v', { srs: { ...createEmptyCard(), lapses: 3, due: far }, due: far })
    await db.words.update('en-w2-v', { srs: { ...createEmptyCard(), lapses: 5, due: far }, due: far })
    await db.words.update('en-w3-v', { srs: { ...createEmptyCard(), lapses: 2, due: far }, due: far })
    expect((await leechCards()).words.map((w) => w.id)).toEqual(['en-w2-v', 'en-w1-v'])
    expect((await buildSessionQueue({ leech: true })).map((q) => q.id)).toEqual(['en-w2-v', 'en-w1-v'])
  })

  it('bộ đang tắt không vào phiên học', async () => {
    await db.decks.update('en-A2', { enabled: false })
    expect(await buildSessionQueue()).toHaveLength(0)
  })

  it('làm quen từ mới: vào lịch FSRS, lên bậc 1, tạo câu đi kèm, giảm số từ mới còn lại', async () => {
    const item = { cardType: 'word' as const, id: 'en-w1-v', isNew: true }
    const card = (await loadStudyCard(item))!
    const out = await recordAnswer({ item, card, kind: 'intro', rating: 3, correct: true, ms: 4000 })
    expect(out.ladder.ladderLevel).toBe(1)
    expect(out.companionSentenceId).toBe('x-en-w1-v')

    const saved = await db.words.get('en-w1-v')
    expect(saved?.srs?.reps).toBe(1)
    expect(saved?.due).toBeInstanceOf(Date)
    const companion = await db.sentences.get('x-en-w1-v')
    expect(companion?.keywordIds).toEqual(['en-w1-v'])
    expect(companion?.translationVi).toBe('Tôi thích từ 1.')

    const counts = await getDailyCounts()
    expect(counts.newWordsToday).toBe(1)
    expect(counts.newWordsLeft).toBe(9)
  })

  it('ôn câu ghi thêm lượt cho từ khóa nhưng không đổi lịch của từ', async () => {
    const wItem = { cardType: 'word' as const, id: 'en-w2-v', isNew: true }
    const out = await recordAnswer({ item: wItem, card: (await loadStudyCard(wItem))!, kind: 'intro', rating: 3, correct: true, ms: 1 })
    const before = await db.words.get('en-w2-v')
    const sItem = { cardType: 'sentence' as const, id: out.companionSentenceId!, isNew: true }
    await recordAnswer({ item: sItem, card: (await loadStudyCard(sItem))!, kind: 'intro', rating: 3, correct: true, ms: 1 })
    const after = await db.words.get('en-w2-v')
    expect(after?.srs?.reps).toBe(before?.srs?.reps)
    const via = await db.reviews.where('cardId').equals('en-w2-v').filter((r) => r.viaSentenceId === sItem.id).count()
    expect(via).toBe(1)
  })

  it('đánh dấu kỹ năng "nhớ nghĩa" và "gõ đúng"', async () => {
    const item = { cardType: 'word' as const, id: 'en-w3-v', isNew: false }
    await recordAnswer({ item, card: (await loadStudyCard(item))!, kind: 'choose-meaning', rating: 3, correct: true, ms: 1 })
    await recordAnswer({ item, card: (await loadStudyCard(item))!, kind: 'type-word', rating: 1, correct: false, ms: 1 })
    expect((await db.words.get('en-w3-v'))?.mastery).toEqual({ meaning: true, typed: false, spoken: false })
  })
})

describe('người mới học tiếng Trung', () => {
  const zh = (word: string, rank: number, examples: { text: string; vi: string }[]): WordEntry => ({
    id: `zh-${word}`,
    language: 'zh',
    word,
    level: 'HSK1',
    pos: ['n'],
    meaningEn: [],
    meaningVi: word,
    frequencyRank: rank,
    examples: examples.map((e) => ({ ...e, source: 'tatoeba' as const })),
    enriched: true,
    flagged: false,
    flags: [],
  })

  beforeEach(async () => {
    const now = new Date()
    await db.decks.put({ id: 'zh-HSK1', language: 'zh', kind: 'words', source: 'builtin', title: 'HSK1', enabled: true, count: 3 })
    await db.words.bulkPut([
      buildWordCard(zh('的', 1, [{ text: '汤姆是我朋友的朋友。', vi: 'Tom là bạn của bạn tôi.' }]), 'zh-HSK1', undefined, now),
      buildWordCard(zh('你', 5, [{ text: '你在哪个学校上学？', vi: 'Bạn học trường nào?' }]), 'zh-HSK1', undefined, now),
      buildWordCard(zh('好', 9, [{ text: '你好！', vi: 'Xin chào!' }]), 'zh-HSK1', undefined, now),
    ])
    await db.decks.update('en-A2', { enabled: false })
  })

  it('học 你 trước 的 dù 的 phổ biến hơn', async () => {
    const q = await buildSessionQueue()
    expect(q.map((i) => i.id).indexOf('zh-你')).toBeLessThan(q.map((i) => i.id).indexOf('zh-的'))
  })

  it('không kèm câu toàn chữ lạ; câu dễ (你好) thì kèm khi đã biết 你', async () => {
    const intro = async (id: string) => {
      const item = { cardType: 'word' as const, id, isNew: true }
      return recordAnswer({ item, card: (await loadStudyCard(item))!, kind: 'intro', rating: 3, correct: true, ms: 1 })
    }
    expect((await intro('zh-你')).companionSentenceId).toBeUndefined()
    expect((await intro('zh-好')).companionSentenceId).toBe('x-zh-好')
  })
})

describe('chia phiên theo thời gian', () => {
  const past = new Date(Date.now() - 86400_000)
  const makeDue = async (from: number, to: number) => {
    for (let i = from; i <= to; i++) {
      await db.words.update(`en-w${i}-v`, { srs: { ...createEmptyCard(past), reps: 3, state: 2, due: past }, due: past, ladderLevel: 2 })
    }
  }
  const addWords = async (from: number, to: number) => {
    const now = new Date()
    await db.words.bulkPut(Array.from({ length: to - from + 1 }, (_, k) => buildWordCard(entry(from + k), 'en-A2', undefined, now)))
  }
  const ids = (q: { id: string }[]) => q.map((i) => i.id)

  it('số từ mới mỗi ngày chỉ là mức tối đa: 5 phút thì ít từ mới hơn', async () => {
    await saveSettings({ dailyMinutes: 5 })
    // Mỗi từ mới ≈ 86 giây (làm quen, 2 lượt ôn ngắn, câu đi kèm) → 3 từ vừa 5 phút
    expect(await buildSessionQueue()).toHaveLength(3)
    const counts = await getDailyCounts()
    expect(counts.newWordsLeft).toBe(10)
    expect(counts.plan).toMatchObject({ due: 0, newWords: 3 })
  })

  it('ưu tiên thẻ đến hạn; còn thời gian mới thêm thẻ mới', async () => {
    await addWords(16, 20)
    await makeDue(1, 15)
    await saveSettings({ dailyMinutes: 5 })
    // 15 thẻ ôn ≈ 207 giây, còn ≈ 93 giây: vừa 1 từ mới
    const q = await buildSessionQueue()
    expect(q.filter((i) => !i.isNew)).toHaveLength(15)
    expect(q.filter((i) => i.isNew)).toHaveLength(1)
  })

  it('bài ôn chiếm hết thời gian thì không có từ mới, và thẻ chưa làm giữ nguyên lịch', async () => {
    await makeDue(1, 15)
    await saveSettings({ dailyMinutes: 1 })
    const q = await buildSessionQueue()
    expect(q.every((i) => !i.isNew)).toBe(true)
    expect(q.length).toBeLessThan(15)
    // Làm một thẻ rồi dừng: các thẻ còn lại vẫn đến hạn như cũ, vẫn vào phiên sau
    const first = q[0]
    await recordAnswer({ item: first, card: (await loadStudyCard(first))!, kind: 'choose-meaning', rating: 3, correct: true, ms: 8000 })
    const rest = await db.words.bulkGet(ids(q.slice(1)))
    expect(rest.every((w) => w!.due!.getTime() === past.getTime() && w!.srs!.reps === 3)).toBe(true)
    const counts = await getDailyCounts()
    expect(counts.dueWords).toBe(14)
    expect(ids(await buildSessionQueue())).not.toContain(first.id)
  })

  it('đạt mục tiêu phút được ghi nhận, và "học tiếp" vẫn có bài', async () => {
    await saveSettings({ dailyMinutes: 1 })
    expect((await getDailyCounts()).goal.reached).toBe(false)
    const [first] = await buildSessionQueue()
    await recordAnswer({ item: first, card: (await loadStudyCard(first))!, kind: 'intro', rating: 3, correct: true, ms: 61_000 })
    const counts = await getDailyCounts()
    expect(counts.goal).toMatchObject({ reached: true, remainingSec: 0 })
    // Đã đạt: phiên kế tiếp là một lượt học thêm ngắn, không rỗng
    expect((await buildSessionQueue()).length).toBeGreaterThan(0)
  })

  it('nhận ngân sách thời gian riêng cho phiên (lấy thêm bài giữa chừng)', async () => {
    await saveSettings({ dailyMinutes: 30 })
    expect(await buildSessionQueue({ budgetSec: 100 })).toHaveLength(1)
    expect(await buildSessionQueue({ budgetSec: 1 })).toHaveLength(1)
  })

  it('các chế độ ôn riêng không bị giới hạn thời gian', async () => {
    await saveSettings({ dailyMinutes: 1 })
    const items = Array.from({ length: 12 }, (_, i) => ({ cardType: 'word' as const, id: `en-w${i + 1}-v` }))
    expect(await buildSessionQueue({ items })).toHaveLength(12)
  })
})

describe('quay lại nhẹ nhàng', () => {
  const ago = (days: number) => new Date(Date.now() - days * 86400_000)
  /** Thẻ đến hạn từ hôm qua, độ bền `stability` ngày, ôn lần cuối `lastDays` ngày trước */
  const dueWord = (i: number, stability: number, lastDays: number) =>
    db.words.update(`en-w${i}-v`, { srs: { ...createEmptyCard(ago(lastDays)), reps: 3, state: 2, stability, difficulty: 5, last_review: ago(lastDays), due: ago(1) }, due: ago(1), ladderLevel: 2 })

  it('ít bài tồn (học ngày 1, nghỉ 1 ngày): học bình thường, vẫn có từ mới', async () => {
    await saveSettings({ dailyMinutes: 10, newWordsPerDay: 5 })
    for (let i = 1; i <= 5; i++) await dueWord(i, 1, 2)
    const counts = await getDailyCounts()
    expect(counts.comeback).toBe(false)
    expect(counts.newWordsCap).toBe(5)
    expect(counts.plan.newWords).toBeGreaterThan(0)
  })

  it('tồn nhiều hơn mức một ngày: tạm dừng từ mới, ôn thẻ sắp quên trước, ghi nhận ngày tồn', async () => {
    // 1 phút ≈ 4 thẻ ôn; 8 thẻ đến hạn là quá mức một ngày
    await saveSettings({ dailyMinutes: 1, newWordsPerDay: 5 })
    for (let i = 1; i <= 7; i++) await dueWord(i, 30, 31) // nhớ chắc, trễ 1 ngày
    await dueWord(8, 1, 4) // mới học, trễ 3 ngày → sắp quên nhất
    const counts = await getDailyCounts()
    expect(counts.comeback).toBe(true)
    expect(counts.newWordsLeft).toBe(0)
    expect(counts.plan.newWords).toBe(0)
    expect((await getSettings()).comebackDay).toBeUndefined() // xem số liệu không ghi gì
    const q = await buildSessionQueue()
    expect(q.every((i) => !i.isNew)).toBe(true)
    expect(q[0].id).toBe('en-w8-v')
    expect((await getSettings()).comebackDay).toBe(dayKey(new Date()))
    expect((await getSettings()).comebackSince).toBe(dayKey(new Date()))

    // Ôn 1 thẻ: số "đã ôn kể từ khi quay lại" chỉ tăng, dù vẫn còn tồn
    expect((await getDailyCounts()).reviewedSinceReturn).toBe(0)
    await recordAnswer({ item: q[0], card: (await loadStudyCard(q[0]))!, kind: 'choose-meaning', rating: 3, correct: true, ms: 8000 })
    const after = await getDailyCounts()
    expect(after.comeback).toBe(true)
    expect(after.reviewedSinceReturn).toBe(1)

    // Hết tồn: dựng phiên mới thì đợt quay lại kết thúc
    await saveSettings({ dailyMinutes: 30 })
    await buildSessionQueue()
    expect((await getSettings()).comebackSince).toBeUndefined()
  })

  it('học theo bộ không bị chặn từ mới dù đang tồn', async () => {
    await saveSettings({ dailyMinutes: 1, newWordsPerDay: 5 })
    for (let i = 1; i <= 8; i++) await dueWord(i, 30, 31)
    expect((await getDailyCounts({ deckId: 'en-A2' })).newWordsLeft).toBe(5)
  })

  it('hết tồn: từ mới quay lại từ từ (40% → 60% → bình thường)', async () => {
    const yesterday = dayKey(ago(1))
    await saveSettings({ dailyMinutes: 30, newWordsPerDay: 5, comebackDay: yesterday })
    expect((await getDailyCounts()).newWordsCap).toBe(2)
    expect((await buildSessionQueue()).filter((i) => i.isNew)).toHaveLength(2)
    await saveSettings({ comebackDay: dayKey(ago(2)) })
    expect((await getDailyCounts()).newWordsCap).toBe(3)
    await saveSettings({ comebackDay: dayKey(ago(3)) })
    expect((await getDailyCounts()).newWordsCap).toBe(5)
  })
})

describe('học theo chủ đề', () => {
  const past = new Date(Date.now() - 86400_000)
  const put = async (e: WordEntry, deckId: string) => db.words.put(buildWordCard(e, deckId, undefined, new Date()))
  const food = { theme: 'food' as const, language: 'en' as const, level: 'A2' }

  beforeEach(async () => {
    // en-w1..3: Ăn uống A2; en-w4: Ăn uống B1; en-w5: Gia đình A2; en-w6..15: không nhãn
    for (const i of [1, 2, 3]) await put(entry(i, { topic: 'food-drink' }), 'en-A2')
    await put(entry(4, { topic: 'food-drink', level: 'B1' }), 'en-A2')
    await put(entry(5, { topic: 'family' }), 'en-A2')
    await db.decks.put({ id: 'zh-HSK1', language: 'zh', kind: 'words', source: 'builtin', title: 'HSK1', enabled: true, count: 1 })
    await put({ ...entry(99, { topic: 'food-drink' }), id: 'zh-吃', language: 'zh', word: '吃', level: 'HSK1' }, 'zh-HSK1')
  })

  const ids = (q: { id: string }[]) => q.map((i) => i.id)
  const makeDue = (id: string) => db.words.update(id, { srs: { ...createEmptyCard(past), reps: 2, state: 2, due: past }, due: past, ladderLevel: 2 })

  it('từ mới chỉ lấy đúng chủ đề, ngôn ngữ và cấp', async () => {
    const q = await buildSessionQueue({ topic: food })
    expect(ids(q).sort()).toEqual(['en-w1-v', 'en-w2-v', 'en-w3-v'])
    expect(q.every((i) => i.isNew && i.cardType === 'word')).toBe(true)
    // Bỏ cấp thì lấy cả B1
    expect(ids(await buildSessionQueue({ topic: { theme: 'food', language: 'en' } }))).toContain('en-w4-v')
  })

  it('thẻ ôn lấy mọi thẻ đến hạn cùng ngôn ngữ (cả chủ đề khác), không lấy ngôn ngữ khác', async () => {
    await makeDue('en-w5-v') // Gia đình
    await makeDue('en-w9-v') // không chủ đề
    await makeDue('zh-吃')
    const q = await buildSessionQueue({ topic: food })
    expect(ids(q.filter((i) => !i.isNew)).sort()).toEqual(['en-w5-v', 'en-w9-v'])
    expect(ids(q)).not.toContain('zh-吃')
  })

  it('không đưa lại từ đã học hoặc đã đánh dấu biết', async () => {
    await db.words.update('en-w1-v', { knownAt: new Date() })
    await makeDue('en-w2-v')
    await db.words.update('en-w2-v', { due: new Date(Date.now() + 86400_000) })
    expect(ids(await buildSessionQueue({ topic: food }))).toEqual(['en-w3-v'])
  })

  it('tuân theo giới hạn từ mới và ngân sách thời gian', async () => {
    await saveSettings({ newWordsPerDay: 2 })
    expect(await buildSessionQueue({ topic: food })).toHaveLength(2)
    await saveSettings({ newWordsPerDay: 10, dailyMinutes: 1 })
    // 1 phút chỉ vừa một từ mới
    expect(await buildSessionQueue({ topic: food })).toHaveLength(1)
  })

  it('phân biệt "hết từ mới trong chủ đề" với "đủ từ mới tối đa hôm nay"', async () => {
    await saveSettings({ newWordsPerDay: 1 })
    const [first] = await buildSessionQueue({ topic: food })
    await recordAnswer({ item: first, card: (await loadStudyCard(first))!, kind: 'intro', rating: 3, correct: true, ms: 5000 })
    const limit = await getDailyCounts({ topic: food })
    expect(limit.newWordsLeft).toBe(0)
    expect(limit.newWordsAvailable).toBe(2)
    // Học thêm vẫn chỉ lấy trong chủ đề
    const extra = await buildSessionQueue({ topic: food, extra: true })
    expect(extra.filter((i) => i.isNew).every((i) => ['en-w2-v', 'en-w3-v'].includes(i.id))).toBe(true)

    for (const id of ['en-w2-v', 'en-w3-v']) await db.words.update(id, { knownAt: new Date() })
    const done = await getDailyCounts({ topic: food, extra: true })
    expect(done.newWordsAvailable).toBe(0)
  })

  it('chủ đề rỗng ở cấp đang chọn: không có từ mới, không lấy từ ngoài chủ đề', async () => {
    const q = await buildSessionQueue({ topic: { theme: 'tech', language: 'en', level: 'A2' } })
    expect(q).toHaveLength(0)
    expect((await getDailyCounts({ topic: { theme: 'tech', language: 'en', level: 'A2' } })).newWordsAvailable).toBe(0)
  })

  it('từ thuộc nhiều chủ đề dùng chung một trạng thái ghi nhớ', async () => {
    // zh-食堂 (override: Ăn uống + Học tập) — học ở một chủ đề thì chủ đề kia cũng thấy đang học
    await put({ ...entry(50), id: 'zh-食堂', language: 'zh', word: '食堂', level: 'HSK1', topic: 'places' }, 'zh-HSK1')
    const item = { cardType: 'word' as const, id: 'zh-食堂', isNew: true }
    await recordAnswer({ item, card: (await loadStudyCard(item))!, kind: 'intro', rating: 3, correct: true, ms: 1 })
    const words = await db.words.where('language').equals('zh').toArray()
    expect(statsFor(words, 'food')).toMatchObject({ learning: 1, fresh: 1 })
    expect(statsFor(words, 'study')).toMatchObject({ learning: 1, fresh: 0 })
    expect(await db.words.where('word').equals('食堂').count()).toBe(1)
    expect(ids(await buildSessionQueue({ topic: { theme: 'study', language: 'zh' } }))).not.toContain('zh-食堂')
  })

  it('xem chủ đề không ghi gì vào thẻ; chỉ hiện cấp có dữ liệu', async () => {
    await makeDue('en-w5-v')
    await db.words.update('en-w5-v', { starred: true, knownAt: undefined })
    const before = await db.words.toArray()
    const logs = await db.reviews.count()
    const ov = await topicOverview('en', 'A2')
    expect(ov.levels).toEqual(['A2', 'B1'])
    expect(ov.languages).toEqual(['en', 'zh'])
    expect(ov.themes.find((t) => t.theme === 'food')).toMatchObject({ total: 3, fresh: 3 })
    expect(ov.themes.find((t) => t.theme === 'family')).toMatchObject({ total: 1, learning: 1, due: 1 })
    expect(ov.unclassified).toBe(10)
    expect(await db.words.toArray()).toEqual(before)
    expect(await db.reviews.count()).toBe(logs)
  })

  it('bộ đang tắt không xuất hiện trong chủ đề', async () => {
    await db.decks.update('zh-HSK1', { enabled: false })
    const ov = await topicOverview('en')
    expect(ov.languages).toEqual(['en'])
  })
})

describe('Ôn ngay: nâng bậc khi người dùng xác nhận', () => {
  it('nâng một bậc, giữ nguyên lịch ôn; thẻ chưa học hoặc bậc cao nhất thì không', async () => {
    const due = new Date(Date.now() + 5 * 86400_000)
    await db.words.update('en-w1-v', { srs: { ...createEmptyCard(), due }, due, ladderLevel: 2, correctStreak: 1 })
    expect(await promoteCard('word', 'en-w1-v')).toBe(true)
    const w = await db.words.get('en-w1-v')
    expect(w).toMatchObject({ ladderLevel: 3, correctStreak: 0 })
    expect(w?.due?.getTime()).toBe(due.getTime())
    expect(await promoteCard('word', 'en-w2-v')).toBe(false)
    await db.words.update('en-w3-v', { srs: { ...createEmptyCard(), due }, due, ladderLevel: 4 })
    expect(await promoteCard('word', 'en-w3-v')).toBe(false)
  })
})
