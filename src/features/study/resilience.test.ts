import 'fake-indexeddb/auto'
import { readFileSync } from 'node:fs'
import { beforeEach, describe, expect, it } from 'vitest'
import { db } from '@/db/db'
import { buildWordCard } from '@/db/cards'
import type { WordEntry } from '@/lib/data-schema'
import { saveSettings } from '@/lib/settings'
import { addExtraTime, buildSessionQueue, getDailyCounts, loadStudyCard, recordAnswer } from './store'
import { clearActiveSession, dayOf, loadActiveSession, peekActiveSession, saveActiveSession, sessionScope, stillSuitable } from './resume'
import { deleteWord } from '@/features/manage/store'
import { statsFor, themeState } from '@/features/topics/store'
import { FOUNDATION_IDS, interleaveFoundation } from '@/features/topics/foundation'
import { themesOf } from '@/features/topics/themes'
import { speechOutcome } from '@/features/speaking/SpeechPractice'

const entry = (id: string, word: string, over: Partial<WordEntry> = {}): WordEntry => ({
  id,
  language: 'en',
  word,
  level: 'A2',
  pos: ['n'],
  meaningEn: [],
  meaningVi: `nghĩa ${word}`,
  frequencyRank: 1,
  examples: [{ text: `I like ${word} a lot.`, vi: `Tôi thích ${word}.`, source: 'tatoeba', tatoebaId: 1 }],
  enriched: true,
  flagged: false,
  flags: [],
  ...over,
})
const put = (e: WordEntry) => db.words.put(buildWordCard(e, 'en-A2', undefined, new Date()))
const food = { theme: 'food' as const, language: 'en' as const, level: 'A2' }
const ids = (q: { id: string }[]) => q.map((i) => i.id)

beforeEach(async () => {
  await db.delete()
  await db.open()
  await db.decks.put({ id: 'en-A2', language: 'en', kind: 'words', source: 'builtin', title: 'A2', enabled: true, count: 0 })
  await saveSettings({ newWordsPerDay: 20, dailyMinutes: 60, skipFoundation: false })
  for (let i = 1; i <= 4; i++) await put(entry(`en-food${i}-n`, `food${i}`, { topic: 'food-drink', frequencyRank: i }))
})

describe('trạng thái hoàn thành chủ đề', () => {
  it('từ mới đang tạm ngưng: không phải "đã học hết"', async () => {
    for (const i of [1, 2, 3]) await db.words.update(`en-food${i}-n`, { knownAt: new Date() })
    await db.words.update('en-food4-n', { suspended: true })
    const s = statsFor(await db.words.toArray(), 'food')
    expect(s).toMatchObject({ total: 4, fresh: 0, blocked: 1, known: 3 })
    expect(themeState(s)).toBe('blocked')
    // Bỏ tạm ngưng → lại có từ học được; biết hết → mới là "done"
    await db.words.update('en-food4-n', { suspended: false })
    expect(themeState(statsFor(await db.words.toArray(), 'food'))).toBe('open')
    await db.words.update('en-food4-n', { knownAt: new Date() })
    expect(themeState(statsFor(await db.words.toArray(), 'food'))).toBe('done')
  })

  it('từ thiếu cả nghĩa lẫn câu ví dụ tính là "thiếu điều kiện học", không phải chưa học được đưa vào phiên', async () => {
    await db.words.update('en-food4-n', { meaningVi: undefined, examples: [] })
    const s = statsFor(await db.words.toArray(), 'food')
    expect(s).toMatchObject({ fresh: 3, blocked: 1 })
    expect(ids(await buildSessionQueue({ topic: food }))).not.toContain('en-food4-n')
  })

  it('hết giới hạn từ mới hôm nay khác với chủ đề hết từ', async () => {
    await saveSettings({ newWordsPerDay: 1 })
    const [first] = await buildSessionQueue({ topic: food })
    await recordAnswer({ item: first, card: (await loadStudyCard(first))!, kind: 'intro', rating: 3, correct: true, ms: 5000 })
    const c = await getDailyCounts({ topic: food })
    expect(c.newWordsLeft).toBe(0)
    expect(c.newWordsAvailable).toBe(3)
    expect(themeState(statsFor(await db.words.toArray(), 'food'))).toBe('open')
  })
})

describe('Nền tảng đề xuất', () => {
  const base = (id: string, word: string) => put(entry(id, word, { topic: 'function-words', frequencyRank: 50 }))

  beforeEach(async () => {
    await base('en-without-prep', 'without')
    await base('en-however-adv', 'however')
    await base('en-even-adv', 'even') // hư từ KHÔNG nằm trong danh sách đề xuất
  })

  it('mọi ID có thật trong dữ liệu và không thuộc chủ đề nào (không trùng thẻ chủ đề)', () => {
    const files = ['en/A2', 'zh/hsk1', 'zh/hsk2']
    const data = new Map(files.flatMap((f) => JSON.parse(readFileSync(`public/data/${f}.json`, 'utf8')) as { id: string; topic?: string }[]).map((e) => [e.id, e]))
    expect(new Set(FOUNDATION_IDS).size).toBe(FOUNDATION_IDS.length)
    for (const id of FOUNDATION_IDS) {
      expect(data.has(id), id).toBe(true)
      expect(themesOf(data.get(id)!), id).toEqual([])
    }
  })

  it('xen từ nền vào phiên chủ đề, chỉ từ trong danh sách biên soạn', async () => {
    const q = ids(await buildSessionQueue({ topic: food }))
    expect(q).toContain('en-without-prep')
    expect(q).toContain('en-however-adv')
    expect(q).not.toContain('en-even-adv')
    // Từ nền không làm chủ đề "còn từ mới"
    expect((await getDailyCounts({ topic: food })).newWordsAvailable).toBe(4)
  })

  it('kế thừa tiến độ: từ nền đã học/đã biết ở nơi khác không học lại; dùng chung một thẻ', async () => {
    await db.words.update('en-without-prep', { knownAt: new Date() })
    const item = { cardType: 'word' as const, id: 'en-however-adv', isNew: true }
    await recordAnswer({ item, card: (await loadStudyCard(item))!, kind: 'intro', rating: 3, correct: true, ms: 1 })
    const q = ids(await buildSessionQueue({ topic: food }))
    expect(q.filter((id) => id === 'en-without-prep' || id === 'en-however-adv')).toEqual([])
    expect(await db.words.where('word').equals('however').count()).toBe(1)
  })

  it('bỏ qua gợi ý thì phiên chủ đề chỉ còn từ chủ đề', async () => {
    await saveSettings({ skipFoundation: true })
    expect(ids(await buildSessionQueue({ topic: food })).sort()).toEqual(['en-food1-n', 'en-food2-n', 'en-food3-n', 'en-food4-n'])
  })

  it('xen 1 từ nền sau mỗi 2 từ chủ đề, hết từ chủ đề thì dừng', () => {
    expect(interleaveFoundation(['a', 'b', 'c'], ['X', 'Y', 'Z'])).toEqual(['a', 'b', 'X', 'c'])
    expect(interleaveFoundation([], ['X'])).toEqual([])
  })
})

describe('phiên đang dở', () => {
  const scope = sessionScope({})
  const A = { cardType: 'word' as const, id: 'en-food1-n', isNew: true }
  const B = { cardType: 'word' as const, id: 'en-food2-n', isNew: true }
  const empty = { answered: 0, correct: 0, levelUps: 0, newCards: 0 }
  const state = (over: Partial<Parameters<typeof saveActiveSession>[0]> = {}) => ({
    id: 'phien-1', scope, href: '/learn/session', day: dayOf(new Date()), lastLogId: 0,
    items: [A, B], baseTotal: 2, baseDone: 0, summary: empty, outcomes: [], ...over,
  })
  /** Chấm một thẻ trong phiên (ghi review log) — như app làm trước khi kịp lưu lại trạng thái phiên */
  const answer = async (item: typeof A, rating: 1 | 3 = 3, sessionId: string | null = 'phien-1') =>
    recordAnswer({ item, card: (await loadStudyCard(item))!, kind: 'intro', rating, correct: rating > 1, ms: 1000, sessionId: sessionId ?? undefined })

  it('lưu và lấy lại đúng phạm vi; phạm vi khác thì không', async () => {
    await saveActiveSession(state())
    expect((await loadActiveSession(scope))?.items).toEqual([A, B])
    expect(await loadActiveSession(sessionScope({ topic: food }))).toBeUndefined()
    expect(await peekActiveSession()).toBeDefined()
  })

  it('đóng app sau khi lưu kết quả nhưng trước khi lưu phiên: hàng đợi, tổng kết, tiến độ đều tính lượt đó', async () => {
    await saveActiveSession(state())
    const out = await answer(A)
    const s = (await loadActiveSession(scope))!
    expect(s.items).toEqual([B])
    expect(s.summary).toEqual({ answered: 1, correct: 1, levelUps: 1, newCards: 1 })
    expect(s.baseDone).toBe(1)
    expect(s.outcomes).toEqual([{ cardType: 'word', id: A.id, language: 'en', label: 'food1', meaning: 'nghĩa food1', forgot: false, levelUp: 1 }])
    expect(s.lastLogId).toBe(out.logId)
  })

  it('khôi phục nhiều lần không cộng trùng; không ghi thêm review log', async () => {
    await saveActiveSession(state())
    await answer(A)
    const logs = await db.reviews.count()
    const first = await loadActiveSession(scope)
    const second = await loadActiveSession(scope)
    expect(second).toEqual(first)
    expect(await db.reviews.count()).toBe(logs)
    // Tiếp tục rồi lưu lại trạng thái đã khớp: lần sau không cộng lần nữa
    await saveActiveSession(state({ ...first! }))
    expect((await loadActiveSession(scope))!.summary.answered).toBe(1)
  })

  it('cùng một thẻ nhiều lượt: lượt ôn lại chèn thêm không tính vào tiến độ gốc, không xóa nhầm lượt còn lại', async () => {
    const again = { ...A, isNew: false, added: 'review' as const }
    await saveActiveSession(state({ items: [A, B, again], baseTotal: 2 }))
    await answer(A, 1)
    let s = (await loadActiveSession(scope))!
    expect(s.items).toEqual([B, again])
    expect(s.baseDone).toBe(1)
    expect(s.outcomes[0].forgot).toBe(true)
    await answer(B)
    s = (await loadActiveSession(scope))!
    expect(s.items).toEqual([again])
    expect(s.baseDone).toBe(2)
    expect(s.summary.answered).toBe(2)
  })

  it('lượt học ngoài phiên (phiên khác, chế độ khác) không bị tính vào phiên', async () => {
    await saveActiveSession(state())
    await answer(A, 3, null) // học ngoài phiên (vd. chế độ ôn thẻ ghim)
    await answer(B, 3, 'phien-khac')
    const s = (await loadActiveSession(scope))!
    expect(s.items).toEqual([A, B])
    expect(s.summary.answered).toBe(0)
  })

  it('thẻ cuối cùng đã chấm trước khi đóng app: không còn lời nhắc phiên dở', async () => {
    await saveActiveSession(state({ items: [B], baseDone: 1, baseTotal: 2 }))
    await answer(B)
    expect(await peekActiveSession()).toBeUndefined()
    expect(await loadActiveSession(scope)).toBeUndefined()
    expect(await db.settings.get('active-session')).toBeUndefined()
  })

  it('phiên của hôm trước hoặc lưu theo cấu trúc cũ: bỏ an toàn; kết thúc phiên thì xóa', async () => {
    await saveActiveSession(state({ day: '2000-1-1' }))
    expect(await loadActiveSession(scope)).toBeUndefined()
    expect(await db.settings.get('active-session')).toBeUndefined()
    await db.settings.put({ key: 'active-session', value: { v: 1, scope, day: dayOf(new Date()), items: [A], savedAt: new Date().toISOString() } })
    expect(await peekActiveSession()).toBeUndefined()
    expect(await loadActiveSession(scope)).toBeUndefined()
    await saveActiveSession(state())
    await clearActiveSession()
    expect(await peekActiveSession()).toBeUndefined()
  })

  it('thẻ đã xóa hoặc tạm ngưng sau khi lưu phiên: bị bỏ qua an toàn', async () => {
    await db.words.update(B.id, { suspended: true })
    expect(await stillSuitable((await loadStudyCard(B))!, B)).toBe(false)
    expect(await stillSuitable((await loadStudyCard(A))!, A)).toBe(true)
    await db.words.update(A.id, { knownAt: new Date() })
    expect(await stillSuitable((await loadStudyCard(A))!, A)).toBe(false)
    await deleteWord(A.id)
    await saveActiveSession(state())
    expect((await loadActiveSession(scope))!.items).toEqual([A, B]) // trang phiên học sẽ bỏ qua khi đọc thẻ
  })

  it('các lần lưu chồng nhau: trạng thái mới nhất thắng; xóa phiên thì lần lưu đang chờ không ghi lại', async () => {
    void saveActiveSession(state({ baseDone: 0 }))
    await saveActiveSession(state({ baseDone: 1, items: [B] }))
    expect((await peekActiveSession())!.baseDone).toBe(1)
    void saveActiveSession(state({ baseDone: 2 }))
    await clearActiveSession()
    expect(await db.settings.get('active-session')).toBeUndefined()
  })

  it('tiếp tục không cộng trùng thời gian: các con số chỉ đến từ nhật ký ôn', async () => {
    await saveActiveSession(state())
    await answer(A)
    const before = await getDailyCounts()
    await loadActiveSession(scope)
    await loadActiveSession(scope)
    expect((await getDailyCounts()).goal.studiedSec).toBe(before.goal.studiedSec)
  })
})

describe('thời gian của lượt không ghi nhật ký (Ôn ngay, ôn nhanh, viết chữ)', () => {
  it('cộng vào thời gian hôm nay, không tạo lượt ôn; sang ngày khác thì về 0', async () => {
    await saveSettings({ dailyMinutes: 10 })
    await addExtraTime(6 * 60_000)
    expect((await getDailyCounts()).goal).toMatchObject({ studiedSec: 360, reached: false })
    await addExtraTime(4 * 60_000)
    expect((await getDailyCounts()).goal).toMatchObject({ studiedSec: 600, reached: true })
    expect(await db.reviews.count()).toBe(0)
    expect((await getDailyCounts({ now: new Date(Date.now() + 86400_000) })).goal.studiedSec).toBe(0)
  })
})

describe('luyện nói: lỗi nhận dạng / không tiện nói không thành "Quên"', () => {
  const st = { score: 0.2, passed: false, hintUsed: false, attempts: 1 }

  it('máy nghe sai → tự chấm: bỏ điểm nhận dạng, gợi ý "Được", không gợi ý Quên', () => {
    expect(speechOutcome({ selfRated: true }, st)).toMatchObject({ suggested: 3, score: undefined, passed: true })
  })

  it('không tiện nói: không có kết quả nói, không gợi ý Quên', () => {
    expect(speechOutcome({ unavailable: true }, st)).toMatchObject({ suggested: 3, score: undefined, passed: false, unavailable: true })
  })

  it('chỉ khi người học tự nói "không nhớ" mới gợi ý Quên', () => {
    expect(speechOutcome({ skipped: true }, st).suggested).toBe(1)
  })

  it('bài gõ thay cho bài nói không đánh dấu "nói được" và không lên bậc', async () => {
    await db.words.update('en-food1-n', { ladderLevel: 4, correctStreak: 1, srs: (await db.words.get('en-food1-n'))!.srs })
    const item = { cardType: 'word' as const, id: 'en-food1-n', isNew: false }
    const out = await recordAnswer({ item, card: (await loadStudyCard(item))!, kind: 'type-sentence', rating: 3, correct: true, ms: 1, holdLadder: true })
    expect(out.ladder).toMatchObject({ ladderLevel: 4, correctStreak: 1, change: 'same' })
    const w = await db.words.get('en-food1-n')
    expect(w?.mastery.spoken).toBe(false)
    expect((await db.reviews.where('cardId').equals('en-food1-n').first())?.exercise).toBe('type-sentence')
  })
})
