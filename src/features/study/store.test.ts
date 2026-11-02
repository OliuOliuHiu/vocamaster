import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it } from 'vitest'
import { db } from '@/db/db'
import { buildWordCard } from '@/db/cards'
import type { WordEntry } from '@/lib/data-schema'
import { buildSessionQueue, getDailyCounts, leechCards, loadStudyCard, recordAnswer } from './store'
import { createEmptyCard } from 'ts-fsrs'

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

  it('ôn thẻ hay quên: lấy thẻ quên ≥ 2 lần, quên nhiều nhất trước, không cần đến hạn', async () => {
    const far = new Date(Date.now() + 30 * 86400_000)
    await db.words.update('en-w1-v', { srs: { ...createEmptyCard(), lapses: 2, due: far }, due: far })
    await db.words.update('en-w2-v', { srs: { ...createEmptyCard(), lapses: 5, due: far }, due: far })
    await db.words.update('en-w3-v', { srs: { ...createEmptyCard(), lapses: 1, due: far }, due: far })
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
