/** Đọc/ghi IndexedDB cho phiên học. */
import { db } from '@/db/db'
import { NEW_STUDY_STATE } from '@/db/cards'
import type { CardType, Language, ReviewLog, SentenceCard, WordCard } from '@/db/types'
import { findKeywordSpan } from '@/lib/keywords'
import { levelRank } from '@/lib/data-schema'
import { getSettings, type AppSettings } from '@/lib/settings'
import { applyLadder, type ExerciseKind, type LadderResult, type Rating } from './ladder'
import { reviewCard } from './fsrs'
import { buildQueue, type QueueItem } from './queue'
import { meaningOf, type ExampleRef, type StudyCard } from './spec'

export function startOfToday(now = new Date()): Date {
  const d = new Date(now)
  d.setHours(0, 0, 0, 0)
  return d
}

/** Từ học được khi có nghĩa hoặc có ít nhất một câu ví dụ. */
function isStudyable(w: WordCard) {
  return !!meaningOf(w) || w.examples.length > 0
}

export interface DailyCounts {
  dueWords: number
  dueSentences: number
  newWordsLeft: number
  newSentencesLeft: number
  newWordsToday: number
  newSentencesToday: number
  reviewsToday: number
}

async function enabledDeckIds(deckId?: string): Promise<Set<string>> {
  const decks = await db.decks.toArray()
  return new Set(decks.filter((d) => d.enabled && (!deckId || d.id === deckId)).map((d) => d.id))
}

async function introducedToday(now: Date) {
  const logs = await db.reviews.where('at').aboveOrEqual(startOfToday(now)).toArray()
  const intro = logs.filter((l) => l.exercise === 'intro' && !l.viaSentenceId)
  return {
    words: new Set(intro.filter((l) => l.cardType === 'word').map((l) => l.cardId)).size,
    sentences: new Set(intro.filter((l) => l.cardType === 'sentence').map((l) => l.cardId)).size,
    reviews: logs.filter((l) => !l.viaSentenceId).length,
  }
}

async function dueCards(enabled: Set<string>, now: Date) {
  const words = await db.words.where('due').belowOrEqual(now).filter((w) => enabled.has(w.deckId) && !w.suspended).toArray()
  const sentences = await db.sentences
    .where('due')
    .belowOrEqual(now)
    .filter((s) => enabled.has(s.deckId) && s.status === 'active' && !s.suspended)
    .toArray()
  const byDue = <T extends { due?: Date }>(a: T, b: T) => (a.due?.getTime() ?? 0) - (b.due?.getTime() ?? 0)
  return { words: words.sort(byDue), sentences: sentences.sort(byDue) }
}

async function newCards(enabled: Set<string>, wordLimit: number, sentenceLimit: number) {
  const words: WordCard[] = []
  if (wordLimit > 0) {
    for (const id of enabled) {
      words.push(...(await db.words.where('deckId').equals(id).filter((w) => !w.srs && !w.knownAt && !w.suspended && !w.inbox && isStudyable(w)).toArray()))
    }
    // Lộ trình: cấp thấp trước, trong cấp theo tần suất
    words.sort((a, b) => levelRank(a.level) - levelRank(b.level) || (a.frequencyRank ?? 1e9) - (b.frequencyRank ?? 1e9))
  }
  const sentences: SentenceCard[] = []
  if (sentenceLimit > 0) {
    for (const id of enabled) {
      sentences.push(...(await db.sentences.where('deckId').equals(id).filter((s) => !s.srs && !s.knownAt && s.status === 'active').toArray()))
    }
    sentences.sort((a, b) => a.id.localeCompare(b.id))
  }
  return { words: words.slice(0, wordLimit), sentences: sentences.slice(0, sentenceLimit) }
}

export interface SessionOptions {
  /** Chỉ học một bộ (học theo bộ) — không bị trừ phần từ mới đã học hôm nay */
  deckId?: string
  /** Ôn thẻ hay quên: bỏ qua lịch, lấy thẻ quên nhiều lần nhất */
  leech?: boolean
  /** Học thêm ngoài mục tiêu ngày */
  extra?: boolean
  now?: Date
}

/** Số thẻ mới được lấy: phiên hằng ngày trừ phần đã học hôm nay; học theo bộ/học thêm thì đủ một lượt. */
function newLimits(settings: AppSettings, today: { words: number; sentences: number }, opts: SessionOptions) {
  if (opts.deckId || opts.extra) return { words: settings.newWordsPerDay, sentences: settings.newSentencesPerDay }
  return {
    words: Math.max(0, settings.newWordsPerDay - today.words),
    sentences: Math.max(0, settings.newSentencesPerDay - today.sentences),
  }
}

export async function getDailyCounts(opts: SessionOptions = {}): Promise<DailyCounts> {
  const now = opts.now ?? new Date()
  const settings = await getSettings()
  const enabled = await enabledDeckIds(opts.deckId)
  const today = await introducedToday(now)
  const due = await dueCards(enabled, now)
  const limits = newLimits(settings, today, opts)
  const fresh = await newCards(enabled, limits.words, limits.sentences)
  return {
    dueWords: due.words.length,
    dueSentences: due.sentences.length,
    newWordsLeft: fresh.words.length,
    newSentencesLeft: fresh.sentences.length,
    newWordsToday: today.words,
    newSentencesToday: today.sentences,
    reviewsToday: today.reviews,
  }
}

const MAX_DUE = 200

/** Hàng đợi cho phiên học hằng ngày (hoặc theo một bộ). */
/** Thẻ hay quên (từ và câu, ở bộ đang bật), quên nhiều nhất trước. */
export async function leechCards(limit = 30) {
  const enabled = await enabledDeckIds()
  const pick = <T extends { srs: { lapses: number } | null; deckId: string; suspended?: boolean }>(list: T[]) =>
    list.filter((c) => c.srs && c.srs.lapses >= 2 && enabled.has(c.deckId) && !c.suspended).sort((a, b) => b.srs!.lapses - a.srs!.lapses)
  const words = pick(await db.words.toArray())
  const sentences = pick(await db.sentences.filter((s) => s.status === 'active').toArray())
  return { words: words.slice(0, limit), sentences: sentences.slice(0, limit) }
}

export async function buildSessionQueue(opts: SessionOptions = {}): Promise<QueueItem[]> {
  if (opts.leech) {
    const { words, sentences } = await leechCards()
    return buildQueue({ dueWords: words.map((w) => w.id), dueSentences: sentences.map((s) => s.id), newWords: [], newSentences: [], wordRatio: 0.5 })
  }
  const now = opts.now ?? new Date()
  const settings = await getSettings()
  const enabled = await enabledDeckIds(opts.deckId)
  const today = await introducedToday(now)
  const due = await dueCards(enabled, now)
  const limits = newLimits(settings, today, opts)
  const fresh = await newCards(enabled, limits.words, limits.sentences)
  return buildQueue({
    dueWords: due.words.slice(0, MAX_DUE).map((w) => w.id),
    dueSentences: due.sentences.slice(0, MAX_DUE).map((s) => s.id),
    newWords: fresh.words.map((w) => w.id),
    newSentences: fresh.sentences.map((s) => s.id),
    wordRatio: settings.wordRatio,
  })
}

export async function loadStudyCard(item: Pick<QueueItem, 'cardType' | 'id'>): Promise<StudyCard | undefined> {
  if (item.cardType === 'word') {
    const card = await db.words.get(item.id)
    return card && { cardType: 'word', card }
  }
  const card = await db.sentences.get(item.id)
  return card && { cardType: 'sentence', card }
}

/** Kho từ/câu cùng ngôn ngữ để tạo đáp án nhiễu và tìm câu cho từ. */
export async function loadPools(language: Language) {
  const [words, sentences] = await Promise.all([
    db.words.where('language').equals(language).toArray(),
    db.sentences.where('language').equals(language).filter((s) => s.status === 'active').toArray(),
  ])
  const sentenceByWord = new Map<string, SentenceCard>()
  for (const s of sentences) for (const id of s.keywordIds) if (!sentenceByWord.has(id)) sentenceByWord.set(id, s)
  return { words, sentences, sentenceByWord }
}

/** Câu ví dụ để luyện một từ: câu trong kho có liên kết trước, rồi câu ví dụ của từ. */
export function exampleForWord(w: WordCard, sentenceByWord: Map<string, SentenceCard>): ExampleRef | undefined {
  const linked = sentenceByWord.get(w.id)
  if (linked) return { text: linked.text, vi: linked.translationVi, pinyin: linked.pinyin }
  const ex = w.examples.find((e) => e.vi) ?? w.examples[0]
  if (!ex) return undefined
  return { text: ex.text, vi: ex.vi || (ex.en ? `🇬🇧 ${ex.en}` : ''), pinyin: ex.pinyin }
}

export interface AnswerRecord {
  item: QueueItem
  card: StudyCard
  kind: ExerciseKind
  rating: Rating
  correct: boolean
  ms: number
  speechScore?: number
}

export interface AnswerOutcome {
  ladder: LadderResult
  due: Date
  /** Câu mới đi kèm từ vừa làm quen (đưa ngay vào phiên) */
  companionSentenceId?: string
}

const MEANING_KINDS: ExerciseKind[] = ['choose-meaning', 'listen-choose-meaning', 'choose-word', 'image-choose-word']

/** Ghi một lượt trả lời: cập nhật FSRS + bậc thang + lịch sử ôn. */
export async function recordAnswer(rec: AnswerRecord, settings?: AppSettings): Promise<AnswerOutcome> {
  const s = settings ?? (await getSettings())
  const now = new Date()
  const card = rec.card.card
  const srs = reviewCard(card.srs, rec.rating, now, s.desiredRetention)
  const ladder = applyLadder(card, rec.rating)
  const log: ReviewLog = {
    cardId: card.id,
    cardType: rec.card.cardType,
    at: now,
    exercise: rec.kind,
    rating: rec.rating,
    correct: rec.rating > 1,
    ladderBefore: card.ladderLevel,
    ladderAfter: ladder.ladderLevel,
    durationMs: rec.ms,
    ...(rec.speechScore !== undefined ? { speechScore: rec.speechScore } : {}),
  }
  const base = { srs, due: srs.due, ladderLevel: ladder.ladderLevel, correctStreak: ladder.correctStreak, updatedAt: now }

  let companionSentenceId: string | undefined
  if (rec.card.cardType === 'word') {
    const w = rec.card.card
    const ok = rec.rating > 1 && rec.correct
    const mastery = {
      meaning: w.mastery.meaning || (ok && MEANING_KINDS.includes(rec.kind)),
      typed: w.mastery.typed || (ok && (rec.kind === 'type-word' || rec.kind === 'write-hanzi')),
      spoken: w.mastery.spoken || (ok && rec.kind === 'speak-self'),
    }
    await db.transaction('rw', db.words, db.reviews, async () => {
      await db.words.update(w.id, { ...base, mastery })
      await db.reviews.add(log)
    })
    if (rec.kind === 'intro') companionSentenceId = await ensureCompanionSentence(w, now)
  } else {
    const sent = rec.card.card
    await db.transaction('rw', db.sentences, db.words, db.reviews, async () => {
      await db.sentences.update(sent.id, base)
      await db.reviews.add(log)
      // Ôn câu → ghi thêm một lượt cho các từ khóa (không đổi lịch FSRS của từ)
      const words = (await db.words.bulkGet(sent.keywordIds)).filter((w): w is WordCard => !!w)
      await db.reviews.bulkAdd(
        words.map((w) => ({
          cardId: w.id,
          cardType: 'word' as CardType,
          at: now,
          exercise: rec.kind,
          rating: null,
          correct: rec.rating > 1,
          ladderBefore: w.ladderLevel,
          ladderAfter: w.ladderLevel,
          viaSentenceId: sent.id,
        })),
      )
    })
  }
  return { ladder, due: srs.due, companionSentenceId }
}

/**
 * Học từ mới thì kèm ngay một câu chứa từ đó: dùng câu mới có sẵn trong kho,
 * nếu không có thì tạo thẻ câu từ câu ví dụ của từ.
 */
async function ensureCompanionSentence(w: WordCard, now: Date): Promise<string | undefined> {
  const existing = await db.sentences
    .where('keywordIds')
    .equals(w.id)
    .filter((s) => s.status === 'active' && !s.srs)
    .first()
  if (existing) return existing.id
  const already = await db.sentences.where('keywordIds').equals(w.id).count()
  if (already) return undefined // từ đã có câu đang học
  const ex = w.examples.find((e) => e.vi) ?? w.examples[0]
  if (!ex) return undefined
  const span = findKeywordSpan(ex.text, w.word, w.language)
  const deckId = `examples-${w.language}`
  if (!(await db.decks.get(deckId))) {
    await db.decks.put({
      id: deckId,
      language: w.language,
      kind: 'sentences',
      source: 'builtin',
      title: w.language === 'en' ? 'Câu ví dụ của từ (tiếng Anh)' : 'Câu ví dụ của từ (tiếng Trung)',
      enabled: true,
      count: 0,
    })
  }
  const sentence: SentenceCard = {
    id: `x-${w.id}`,
    language: w.language,
    text: ex.text,
    ...(ex.pinyin ? { pinyin: ex.pinyin } : {}),
    translationVi: ex.vi || (ex.en ? `🇬🇧 ${ex.en}` : ''),
    keywords: span ? [{ text: ex.text.slice(span.start, span.end), ...span, wordId: w.id }] : [],
    keywordIds: [w.id],
    source: ex.tatoebaId ? { kind: 'other', title: 'Tatoeba', url: `https://tatoeba.org/sentences/show/${ex.tatoebaId}` } : { kind: 'other', title: 'Câu ví dụ' },
    level: w.level,
    deckId,
    status: 'active',
    origin: 'builtin',
    ...NEW_STUDY_STATE,
    createdAt: now,
    updatedAt: now,
  }
  await db.sentences.put(sentence)
  await db.decks.update(deckId, { count: await db.sentences.where('deckId').equals(deckId).count() })
  return sentence.id
}
