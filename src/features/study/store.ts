/** Đọc/ghi IndexedDB cho phiên học. */
import { db } from '@/db/db'
import { deckScope, type DeckScope } from '@/db/deckScope'
import { NEW_STUDY_STATE, companionContent } from '@/db/cards'
import type { CardType, Language, LadderLevel, ReviewLog, SentenceCard, WordCard } from '@/db/types'
import { levelRank } from '@/lib/data-schema'
import { LEECH_LAPSES } from '@/lib/status'
import { getSettings, saveSettings, type AppSettings } from '@/lib/settings'
import { dayKey } from '@/features/stats/stats'
import { byRisk, dailyReviewCapacity, isComeback, rampFactor, rampLimit } from './comeback'
import { applyLadder, type ExerciseKind, type LadderResult, type Rating } from './ladder'
import { reviewCard } from './fsrs'
import { buildQueue, mixByRatio, type QueueItem } from './queue'
import { countedMs, dailyGoal, paceOf, planByTime, secondsStudied, sessionBudgetSec, type DailyGoal, type Pace } from './time'
import { meaningOf, type ExampleRef, type StudyCard } from './spec'
import { easiest, isComprehensible } from './comprehensible'
import { starterRank } from './starter'
import { inTheme, type ThemeId } from '@/features/topics/themes'
import { foundationFits, interleaveFoundation } from '@/features/topics/foundation'

/** Mặt chữ các từ người học đã học hoặc đã đánh dấu biết (dùng để chọn câu đọc hiểu được). */
export async function knownWords(language: Language): Promise<Set<string>> {
  const words = await db.words.where('language').equals(language).filter((w) => !!w.srs || !!w.knownAt).toArray()
  return new Set(words.map((w) => w.word))
}

export function startOfToday(now = new Date()): Date {
  const d = new Date(now)
  d.setHours(0, 0, 0, 0)
  return d
}

/** Từ học được khi có nghĩa hoặc có ít nhất một câu ví dụ. */
export function isStudyable(w: WordCard) {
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
  /** Số từ mới còn chưa học trong phạm vi (bỏ qua giới hạn mỗi ngày); với chủ đề: số từ chủ đề còn chưa học */
  newWordsAvailable: number
  /** Mục tiêu thời gian hôm nay (tính trên mọi bộ) */
  goal: DailyGoal
  /** Phiên kế tiếp nếu bấm học ngay: lượng bài vừa với thời gian còn lại */
  plan: { due: number; newWords: number; newSentences: number; minutes: number }
  /** Quay lại nhẹ nhàng: bài ôn tồn quá mức một ngày → tạm dừng thẻ mới, ôn thẻ sắp quên trước */
  comeback: boolean
  /** Số lượt ôn kể từ khi quay lại (đợt tồn đọng hiện tại); 0 khi không ở chế độ quay lại */
  reviewedSinceReturn: number
  /** Số từ mới tối đa hôm nay sau khi tăng dần trở lại (bằng newWordsPerDay khi bình thường) */
  newWordsCap: number
}

const enabledDeckIds = (deckId?: string) => deckScope(deckId)

async function introducedToday(now: Date) {
  const logs = await db.reviews.where('at').aboveOrEqual(startOfToday(now)).toArray()
  const intro = logs.filter((l) => l.exercise === 'intro' && !l.viaSentenceId)
  return {
    words: new Set(intro.filter((l) => l.cardType === 'word').map((l) => l.cardId)).size,
    sentences: new Set(intro.filter((l) => l.cardType === 'sentence').map((l) => l.cardId)).size,
    reviews: logs.filter((l) => !l.viaSentenceId).length,
  }
}

async function dueCards(enabled: DeckScope, now: Date, language?: Language) {
  const lang = (c: { language: Language }) => !language || c.language === language
  const words = await db.words.where('due').belowOrEqual(now).filter((w) => enabled.hasWord(w) && !w.suspended && lang(w)).toArray()
  const sentences = await db.sentences
    .where('due')
    .belowOrEqual(now)
    .filter((s) => enabled.hasSentence(s) && s.status === 'active' && !s.suspended && lang(s))
    .toArray()
  const byDue = <T extends { due?: Date }>(a: T, b: T) => (a.due?.getTime() ?? 0) - (b.due?.getTime() ?? 0)
  return { words: words.sort(byDue), sentences: sentences.sort(byDue) }
}

/** Phạm vi từ mới khi học theo chủ đề: một ngôn ngữ, (tùy chọn) một cấp, một chủ đề. */
export interface TopicScope {
  theme: ThemeId
  language: Language
  level?: string
}

/** Từ chưa học (chưa vào lịch, chưa đánh dấu đã biết) có thể đưa vào phiên. */
export function isNewWord(w: WordCard) {
  return !w.srs && !w.knownAt && !w.suspended && !w.inbox && isStudyable(w)
}

function inScope(w: WordCard, scope?: TopicScope) {
  return !scope || (w.language === scope.language && (!scope.level || w.level === scope.level) && inTheme(w, scope.theme))
}

const byRoute = (a: WordCard, b: WordCard) =>
  levelRank(a.level) - levelRank(b.level) || starterRank(a) - starterRank(b) || (a.frequencyRank ?? 1e9) - (b.frequencyRank ?? 1e9)

async function newCards(enabled: DeckScope, wordLimit: number, sentenceLimit: number, scope?: TopicScope, foundation = true) {
  let words: WordCard[] = []
  /** Từ nền đề xuất: cùng ngôn ngữ, không vượt cấp đang học, chưa nằm trong chủ đề này */
  const isBase = (w: WordCard) => !!scope && foundation && w.language === scope.language && foundationFits(w, scope.level) && !inTheme(w, scope.theme)
  // Học theo chủ đề: thẻ mới chỉ là từ của chủ đề (câu tình huống không thuộc chủ đề nào)
  if (scope) sentenceLimit = 0
  // Luôn đếm đủ (kể cả khi đã hết giới hạn hôm nay) để phân biệt "hết từ mới" với "đã đủ số từ mới hôm nay"
  {
    for (const id of enabled.ids) {
      words.push(...(await db.words.where('deckId').equals(id).filter((w) => isNewWord(w) && (inScope(w, scope) || isBase(w))).toArray()))
    }
    // Lộ trình: cấp thấp trước; tiếng Trung đi theo bộ từ khởi đầu (cụ thể, dùng được ngay) rồi mới theo tần suất
    words.sort(byRoute)
  }
  // Chỉ từ của chủ đề mới quyết định chủ đề còn từ mới hay không; từ nền chỉ đi kèm
  let wordsAvailable = words.length
  if (scope) {
    const theme = words.filter((w) => inScope(w, scope))
    wordsAvailable = theme.length
    words = interleaveFoundation(theme, words.filter((w) => !inScope(w, scope)))
  }
  const sentences: SentenceCard[] = []
  if (sentenceLimit > 0) {
    // Bộ đang học + thẻ câu đi kèm của các từ trong những bộ đó
    for (const id of [...enabled.ids, ...enabled.companionDecks]) {
      sentences.push(...(await db.sentences.where('deckId').equals(id).filter((s) => enabled.hasSentence(s) && !s.srs && !s.knownAt && s.status === 'active').toArray()))
    }
    sentences.sort((a, b) => a.id.localeCompare(b.id))
    // Tiếng Trung: chỉ đưa câu mà người học đọc hiểu được (tối đa 1 từ/cụm mới), để người mới bắt đầu không gặp câu toàn chữ lạ
    if (sentences.some((x) => x.language === 'zh')) {
      const known = await knownWords('zh')
      const ok = sentences.filter((x) => x.language !== 'zh' || isComprehensible(x.text, 'zh', known, undefined, 1))
      sentences.length = 0
      sentences.push(...ok)
    }
  }
  return { words: words.slice(0, wordLimit), sentences: sentences.slice(0, sentenceLimit), wordsAvailable }
}

export interface SessionOptions {
  /** Chỉ học một bộ (học theo bộ) — không bị trừ phần từ mới đã học hôm nay */
  deckId?: string
  /** Ôn thẻ hay quên: bỏ qua lịch, lấy thẻ quên nhiều lần nhất */
  leech?: boolean
  /** Học thêm ngoài mục tiêu ngày */
  extra?: boolean
  /** Ôn riêng thẻ đã ghim (gắn sao) */
  starred?: boolean
  /** Ôn lại đúng danh sách thẻ này (vd. thẻ vừa sai ở phiên trước) */
  items?: { cardType: CardType; id: string }[]
  /** Phiên hằng ngày: thời gian dành cho phiên (giây). Bỏ trống = phần còn thiếu tới mục tiêu hôm nay */
  budgetSec?: number
  /** Học theo chủ đề: từ mới lấy trong chủ đề; thẻ ôn lấy mọi thẻ đến hạn cùng ngôn ngữ ở các bộ đang bật */
  topic?: TopicScope
  now?: Date
}

/** Học theo bộ / học thêm là người học chủ động chọn: không áp quay lại nhẹ nhàng. */
const isDailyPlan = (opts: SessionOptions) => !opts.deckId && !opts.extra

/**
 * Trạng thái quay lại nhẹ nhàng của phiên hằng ngày.
 * ramp: hệ số thẻ mới hôm nay (0 = tạm dừng vì còn tồn, <1 = vừa hết tồn nên tăng dần, 1 = bình thường).
 */
async function comebackState(due: Due, pace: Pace, settings: AppSettings, now: Date, opts: SessionOptions, record = false) {
  if (!isDailyPlan(opts)) return { active: false, ramp: 1, reviewedSinceReturn: 0 }
  const active = isComeback(due.words.length + due.sentences.length, dailyReviewCapacity(settings.dailyMinutes, pace))
  const today = dayKey(now)
  // Chỉ ghi khi thật sự dựng phiên: getDailyCounts chạy trong liveQuery (chỉ được đọc)
  if (record && active && (settings.comebackDay !== today || !settings.comebackSince)) {
    await saveSettings({ comebackDay: today, comebackSince: settings.comebackSince ?? today })
  }
  if (record && !active && settings.comebackSince) await saveSettings({ comebackSince: undefined })
  // Số lượt ôn kể từ ngày bắt đầu đợt tồn: chỉ tăng, không bao giờ chạy lùi như "còn X thẻ"
  let reviewedSinceReturn = 0
  if (active && settings.comebackSince) {
    const [y, m, d] = settings.comebackSince.split('-').map(Number)
    const logs = await db.reviews.where('at').aboveOrEqual(new Date(y, m - 1, d)).toArray()
    reviewedSinceReturn = logs.filter((l) => l.exercise !== 'intro' && !l.viaSentenceId).length
  }
  return { active, ramp: active ? 0 : rampFactor(settings.comebackDay, now), reviewedSinceReturn }
}

/** Số thẻ mới được lấy: phiên hằng ngày trừ phần đã học hôm nay; học theo bộ/học thêm thì đủ một lượt. */
function newLimits(settings: AppSettings, today: { words: number; sentences: number }, opts: SessionOptions, ramp = 1) {
  if (!isDailyPlan(opts)) return { words: settings.newWordsPerDay, sentences: settings.newSentencesPerDay }
  return {
    words: Math.max(0, rampLimit(settings.newWordsPerDay, ramp) - today.words),
    sentences: Math.max(0, rampLimit(settings.newSentencesPerDay, ramp) - today.sentences),
  }
}

/** Khóa trong bảng settings: thời gian học hôm nay của các lượt không ghi nhật ký ôn. */
const EXTRA_TIME_KEY = 'extra-study-time'

/**
 * Cộng thời gian của những lượt không ghi vào nhật ký ôn (Ôn ngay, ôn nhanh, viết lại chữ):
 * không đổi lịch ôn hay điểm, nhưng vẫn là thời gian học nên phải tính vào mục tiêu hôm nay.
 */
export async function addExtraTime(ms: number, now = new Date()): Promise<void> {
  if (countedMs(ms) === 0) return
  await db.transaction('rw', db.settings, async () => {
    await db.settings.put({ key: EXTRA_TIME_KEY, value: { day: dayKey(now), ms: (await extraSecToday(now)) * 1000 + countedMs(ms) } })
  })
}

/** Số giây học hôm nay không nằm trong nhật ký ôn. */
export async function extraSecToday(now = new Date()): Promise<number> {
  const v = (await db.settings.get(EXTRA_TIME_KEY))?.value as { day: string; ms: number } | undefined
  return v?.day === dayKey(now) ? v.ms / 1000 : 0
}

/** Thời gian đã học hôm nay và nhịp học (giây/thẻ, tỉ lệ quên) từ lịch sử gần đây. */
export async function studyClock(now = new Date()): Promise<{ studiedSec: number; pace: Pace }> {
  const today = startOfToday(now)
  const [todayLogs, recent, extraSec] = await Promise.all([
    db.reviews.where('at').aboveOrEqual(today).toArray(),
    db.reviews.orderBy('at').reverse().limit(600).toArray(),
    extraSecToday(now),
  ])
  return { studiedSec: secondsStudied(todayLogs, today) + extraSec, pace: paceOf(recent.reverse()) }
}

type Due = Awaited<ReturnType<typeof dueCards>>
type Fresh = Awaited<ReturnType<typeof newCards>>
type Candidate = { cardType: CardType; id: string; due?: Date }

/**
 * Chọn bài vừa với thời gian: thẻ đến hạn (quá hạn lâu nhất trước, cả từ lẫn câu), rồi thẻ mới.
 * riskFirst (quay lại nhẹ nhàng): thẻ sắp quên nhất trước, thẻ đã nhớ chắc để sau.
 */
function planSession(due: Due, fresh: Fresh, budgetSec: number, pace: Pace, wordRatio: number, riskFirst?: Date) {
  const all = [
    ...due.words.map((w) => ({ cardType: 'word' as const, id: w.id, due: w.due, srs: w.srs })),
    ...due.sentences.map((x) => ({ cardType: 'sentence' as const, id: x.id, due: x.due, srs: x.srs })),
  ]
  const dueAll: Candidate[] = (riskFirst ? byRisk(all, riskFirst) : all.sort((a, b) => (a.due?.getTime() ?? 0) - (b.due?.getTime() ?? 0))).map(
    ({ cardType, id, due }) => ({ cardType, id, due }),
  )
  const freshAll = mixByRatio<{ card: Candidate; kind: 'word' | 'sentence' }>(
    fresh.words.map((w) => ({ card: { cardType: 'word' as const, id: w.id } as Candidate, kind: 'word' as const })),
    fresh.sentences.map((x) => ({ card: { cardType: 'sentence' as const, id: x.id } as Candidate, kind: 'sentence' as const })),
    wordRatio,
  )
  return planByTime({ budgetSec, due: dueAll.slice(0, MAX_DUE), fresh: freshAll, pace })
}

export async function getDailyCounts(opts: SessionOptions = {}): Promise<DailyCounts> {
  const now = opts.now ?? new Date()
  const settings = await getSettings()
  const enabled = await enabledDeckIds(opts.deckId)
  const today = await introducedToday(now)
  const due = await dueCards(enabled, now, opts.topic?.language)
  const clock = await studyClock(now)
  const comeback = await comebackState(due, clock.pace, settings, now, opts)
  const limits = newLimits(settings, today, opts, comeback.ramp)
  const fresh = await newCards(enabled, limits.words, limits.sentences, opts.topic, !settings.skipFoundation)
  const goal = dailyGoal(clock.studiedSec, settings.dailyMinutes)
  const plan = planSession(due, fresh, sessionBudgetSec(goal), clock.pace, settings.wordRatio, comeback.active ? now : undefined)
  return {
    comeback: comeback.active,
    reviewedSinceReturn: comeback.reviewedSinceReturn,
    newWordsCap: isDailyPlan(opts) ? rampLimit(settings.newWordsPerDay, comeback.ramp) : settings.newWordsPerDay,
    goal,
    plan: {
      due: plan.due.length,
      newWords: plan.fresh.filter((f) => f.kind === 'word').length,
      newSentences: plan.fresh.filter((f) => f.kind === 'sentence').length,
      minutes: plan.due.length + plan.fresh.length ? Math.max(1, Math.round(plan.seconds / 60)) : 0,
    },
    dueWords: due.words.length,
    dueSentences: due.sentences.length,
    newWordsLeft: fresh.words.length,
    newSentencesLeft: fresh.sentences.length,
    newWordsToday: today.words,
    newSentencesToday: today.sentences,
    reviewsToday: today.reviews,
    newWordsAvailable: fresh.wordsAvailable,
  }
}

const MAX_DUE = 200

/** Thẻ hay quên (quên ≥ LEECH_LAPSES lần, ở bộ đang bật), quên nhiều nhất trước — cùng mức với bộ lọc "Hay quên" trong Kho. */
export async function leechCards(limit = 30) {
  const enabled = await enabledDeckIds()
  const pick = <T extends { srs: { lapses: number } | null; suspended?: boolean }>(list: T[], inScope: (c: T) => boolean) =>
    list.filter((c) => c.srs && c.srs.lapses >= LEECH_LAPSES && inScope(c) && !c.suspended).sort((a, b) => b.srs!.lapses - a.srs!.lapses)
  const words = pick(await db.words.toArray(), enabled.hasWord)
  const sentences = pick(await db.sentences.filter((s) => s.status === 'active').toArray(), enabled.hasSentence)
  return { words: words.slice(0, limit), sentences: sentences.slice(0, limit) }
}

/** Thẻ đã ghim ở bộ đang bật (từ và câu), thẻ đến hạn sớm nhất trước. */
export async function starredCards() {
  const enabled = await enabledDeckIds()
  const pick = <T extends { starred?: boolean; suspended?: boolean; due?: Date }>(list: T[], inScope: (c: T) => boolean) =>
    list.filter((c) => c.starred && inScope(c) && !c.suspended).sort((a, b) => (a.due?.getTime() ?? 0) - (b.due?.getTime() ?? 0))
  const words = pick(await db.words.toArray(), enabled.hasWord)
  const sentences = pick(await db.sentences.filter((s) => s.status === 'active').toArray(), enabled.hasSentence)
  return { words, sentences }
}

export async function buildSessionQueue(opts: SessionOptions = {}): Promise<QueueItem[]> {
  if (opts.items) {
    const ids = (t: CardType) => [...new Set(opts.items!.filter((i) => i.cardType === t).map((i) => i.id))]
    return buildQueue({ dueWords: ids('word'), dueSentences: ids('sentence'), newWords: [], newSentences: [], wordRatio: 0.5 })
  }
  if (opts.starred) {
    const { words, sentences } = await starredCards()
    // Thẻ ghim chưa học lần nào vẫn đi qua bước làm quen như thẻ mới
    return buildQueue({
      dueWords: words.filter((w) => w.srs).map((w) => w.id),
      dueSentences: sentences.filter((x) => x.srs).map((x) => x.id),
      newWords: words.filter((w) => !w.srs).map((w) => w.id),
      newSentences: sentences.filter((x) => !x.srs).map((x) => x.id),
      wordRatio: 0.5,
    })
  }
  if (opts.leech) {
    const { words, sentences } = await leechCards()
    return buildQueue({ dueWords: words.map((w) => w.id), dueSentences: sentences.map((s) => s.id), newWords: [], newSentences: [], wordRatio: 0.5 })
  }
  const now = opts.now ?? new Date()
  const settings = await getSettings()
  const enabled = await enabledDeckIds(opts.deckId)
  const today = await introducedToday(now)
  const due = await dueCards(enabled, now, opts.topic?.language)
  const clock = await studyClock(now)
  const comeback = await comebackState(due, clock.pace, settings, now, opts, true)
  const limits = newLimits(settings, today, opts, comeback.ramp)
  const fresh = await newCards(enabled, limits.words, limits.sentences, opts.topic, !settings.skipFoundation)
  const budget = opts.budgetSec ?? sessionBudgetSec(dailyGoal(clock.studiedSec, settings.dailyMinutes))
  // Số từ/câu mới mỗi ngày chỉ là mức tối đa: lượng bài thật do thời gian quyết định
  const plan = planSession(due, fresh, budget, clock.pace, settings.wordRatio, comeback.active ? now : undefined)
  const ids = (list: Candidate[], t: CardType) => list.filter((c) => c.cardType === t).map((c) => c.id)
  const freshPicked = plan.fresh.map((f) => f.card)
  return buildQueue({
    dueWords: ids(plan.due, 'word'),
    dueSentences: ids(plan.due, 'sentence'),
    newWords: ids(freshPicked, 'word'),
    newSentences: ids(freshPicked, 'sentence'),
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
  const known = new Set(words.filter((w) => !!w.srs || !!w.knownAt).map((w) => w.word))
  return { words, sentences, sentenceByWord, known }
}

/**
 * Câu ví dụ để luyện một từ: câu trong kho có liên kết trước, rồi câu ví dụ của từ.
 * Có `known` (tiếng Trung): chỉ lấy câu mà ngoài từ này người học đã biết hết, chọn câu dễ nhất;
 * không có câu nào như vậy thì không dùng câu (luyện bằng chính từ đó).
 */
export function exampleForWord(w: WordCard, sentenceByWord: Map<string, SentenceCard>, known?: ReadonlySet<string>): ExampleRef | undefined {
  const linked = sentenceByWord.get(w.id)
  const options: ExampleRef[] = [
    ...(linked ? [{ text: linked.text, vi: linked.translationVi, pinyin: linked.pinyin }] : []),
    ...[...w.examples].sort((a, b) => Number(!!b.vi) - Number(!!a.vi)).map((ex) => ({ text: ex.text, vi: ex.vi || (ex.en ? `🇬🇧 ${ex.en}` : ''), pinyin: ex.pinyin })),
  ]
  if (known && w.language === 'zh') {
    return easiest(
      options.filter((o) => isComprehensible(o.text, 'zh', known, w.word)),
      'zh',
      known,
      w.word,
    )
  }
  return options[0]
}

export interface AnswerRecord {
  item: QueueItem
  card: StudyCard
  kind: ExerciseKind
  rating: Rating
  correct: boolean
  ms: number
  speechScore?: number
  /**
   * Bài thay thế cho bài nói (người học không tiện nói): vẫn cập nhật lịch ôn, nhưng trả lời đúng
   * không được tính là tiến bộ ở bậc Nói (không cộng chuỗi đúng, không lên bậc).
   */
  holdLadder?: boolean
  /** Phiên hằng ngày đang ghi lượt này (để khôi phục phiên dở cho đúng) */
  sessionId?: string
}

/**
 * Nâng thẻ lên một bậc khi người dùng tự xác nhận “đã nhớ” sau buổi Ôn ngay.
 * Chỉ đổi bậc (dạng bài khó hơn), không đụng lịch ôn FSRS. Thẻ chưa học hoặc đã ở bậc cao nhất: bỏ qua.
 */
export async function promoteCard(cardType: CardType, id: string): Promise<boolean> {
  const table = cardType === 'word' ? db.words : db.sentences
  const card = await table.get(id)
  if (!card?.srs || card.ladderLevel >= 4) return false
  await table.update(id, { ladderLevel: (card.ladderLevel + 1) as LadderLevel, correctStreak: 0, updatedAt: new Date() })
  return true
}

export interface AnswerOutcome {
  ladder: LadderResult
  due: Date
  /** ID của lượt ôn vừa ghi trong nhật ký */
  logId: number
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
  const ladder: LadderResult =
    rec.holdLadder && rec.rating > 1 ? { ladderLevel: card.ladderLevel, correctStreak: card.correctStreak, change: 'same' } : applyLadder(card, rec.rating)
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
    ...(rec.sessionId ? { sessionId: rec.sessionId } : {}),
  }
  let logId = 0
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
      logId = (await db.reviews.add(log)) as number
    })
    if (rec.kind === 'intro') companionSentenceId = await ensureCompanionSentence(w, now)
  } else {
    const sent = rec.card.card
    await db.transaction('rw', db.sentences, db.words, db.reviews, async () => {
      await db.sentences.update(sent.id, base)
      logId = (await db.reviews.add(log)) as number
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
  return { ladder, due: srs.due, logId, companionSentenceId }
}

/**
 * Học từ mới thì kèm ngay một câu chứa từ đó: dùng câu mới có sẵn trong kho,
 * nếu không có thì tạo thẻ câu từ câu ví dụ của từ.
 */
async function ensureCompanionSentence(w: WordCard, now: Date): Promise<string | undefined> {
  // Tiếng Trung: câu đi kèm phải đọc hiểu được (ngoài từ vừa học, mọi từ khác đã biết)
  const known = w.language === 'zh' ? await knownWords('zh') : undefined
  const readable = (text: string) => !known || isComprehensible(text, 'zh', known, w.word)
  const existing = await db.sentences
    .where('keywordIds')
    .equals(w.id)
    .filter((s) => s.status === 'active' && !s.srs && readable(s.text))
    .first()
  if (existing) return existing.id
  const already = await db.sentences.where('keywordIds').equals(w.id).count()
  if (already) return undefined // từ đã có câu đang học
  const candidates = w.examples.filter((e) => readable(e.text))
  const ex = known ? easiest(candidates, 'zh', known, w.word) : (candidates.find((e) => e.vi) ?? candidates[0])
  if (!ex) return undefined // chưa có câu nào đủ dễ: để sau, khi đã biết thêm từ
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
  const { pinyin, ...content } = companionContent(w, ex)
  const sentence: SentenceCard = {
    id: `x-${w.id}`,
    language: w.language,
    ...content,
    ...(pinyin ? { pinyin } : {}),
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
