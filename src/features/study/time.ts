/**
 * Thời gian học: phút đã học hôm nay và ước lượng độ dài một phiên.
 * Hàm thuần, dựa trên durationMs của lịch sử ôn.
 */
import type { ReviewLog } from '@/db/types'

/**
 * Ước lượng nhịp học: một lượt dài hơn mức này chỉ tính chừng này, để vài thẻ dài
 * không làm lệch số giây trung vị mỗi thẻ.
 */
const PACE_CAP_MS = 90_000
/**
 * Thời gian học thực: ActiveClock đã không tính lúc ẩn tab và cắt từng quãng không thao tác,
 * nên ở đây chỉ chặn trên cho an toàn (một thẻ làm quen có tập tô vài chữ có thể mất vài phút).
 */
const MAX_COUNTED_MS = 10 * 60_000
const DEFAULT_REVIEW_SEC = 12
const DEFAULT_INTRO_SEC = 25

type Log = Pick<ReviewLog, 'at' | 'exercise' | 'durationMs' | 'viaSentenceId'>

const counted = (l: Log) => !l.viaSentenceId && typeof l.durationMs === 'number' && l.durationMs > 0

function median(xs: number[]): number | null {
  if (!xs.length) return null
  const s = [...xs].sort((a, b) => a - b)
  const m = Math.floor(s.length / 2)
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2
}

/** Số giây trung vị mỗi lượt (thẻ làm quen và thẻ ôn tính riêng), lấy từ 300 lượt gần nhất. */
export function secondsPerCard(logs: readonly Log[]): { intro: number; review: number } {
  const recent = logs.filter(counted).slice(-300)
  const sec = (l: Log) => Math.min(l.durationMs!, PACE_CAP_MS) / 1000
  const intro = median(recent.filter((l) => l.exercise === 'intro').map(sec))
  const review = median(recent.filter((l) => l.exercise !== 'intro').map(sec))
  return {
    intro: Math.max(5, intro ?? DEFAULT_INTRO_SEC),
    review: Math.max(3, review ?? DEFAULT_REVIEW_SEC),
  }
}

/**
 * Ước lượng số phút của phiên học: thẻ đến hạn ôn một lượt; thẻ mới gồm lượt làm quen
 * cộng khoảng 2 lượt ôn lại ngay trong phiên (bước học ngắn).
 */
export function estimateSessionMinutes(due: number, fresh: number, logs: readonly Log[], freshWords = 0): number {
  if (due + fresh === 0) return 0
  const { intro, review } = secondsPerCard(logs)
  // Mỗi từ mới kéo theo một câu đi kèm (làm quen + một lượt ôn)
  const seconds = due * review + fresh * (intro + 2 * review) + freshWords * (intro + review)
  return Math.max(1, Math.round(seconds / 60))
}

/**
 * Số từ mới và câu mới mỗi ngày vừa với `minutes` phút, theo nhịp mặc định
 * (≈ 3/4 thời gian cho từ kèm câu đi kèm, 1/4 cho câu tình huống).
 */
export function newCardsForMinutes(minutes: number): { words: number; sentences: number } {
  const intro = DEFAULT_INTRO_SEC
  const review = DEFAULT_REVIEW_SEC
  const perWord = intro + 2 * review + (intro + review)
  const perSentence = intro + 2 * review
  const total = minutes * 60
  return {
    words: Math.max(2, Math.round((total * 0.75) / perWord)),
    sentences: Math.max(1, Math.round((total * 0.25) / perSentence)),
  }
}

/** Thời lượng một lượt được tính vào thời gian học (lượt quá dài bị cắt). */
export function countedMs(ms: number | undefined): number {
  return typeof ms === 'number' && ms > 0 ? Math.min(ms, MAX_COUNTED_MS) : 0
}

/** Số giây đã học kể từ `since` (thường là 0 giờ hôm nay). */
export function secondsStudied(logs: readonly Log[], since: Date): number {
  let ms = 0
  for (const l of logs) if (l.at >= since && counted(l)) ms += countedMs(l.durationMs)
  return ms / 1000
}

/** Số phút đã học kể từ `since` (thường là 0 giờ hôm nay). */
export function minutesStudied(logs: readonly Log[], since: Date): number {
  return Math.floor(secondsStudied(logs, since) / 60)
}

/** Học tiếp sau khi đã đạt mục tiêu: mỗi lượt học thêm khoảng chừng này. */
export const EXTRA_ROUND_SEC = 5 * 60

export interface DailyGoal {
  studiedSec: number
  goalSec: number
  /** Đã học đủ số phút mục tiêu hôm nay */
  reached: boolean
  /** Số giây còn thiếu (0 khi đã đạt) */
  remainingSec: number
}

/** Mục tiêu thời gian hôm nay: định nghĩa duy nhất, dùng chung cho mọi màn hình. */
export function dailyGoal(studiedSec: number, dailyMinutes: number): DailyGoal {
  const goalSec = Math.max(1, dailyMinutes) * 60
  return { studiedSec, goalSec, reached: studiedSec >= goalSec, remainingSec: Math.max(0, goalSec - studiedSec) }
}

/**
 * Ngân sách thời gian cho một phiên hằng ngày: phần còn thiếu tới mục tiêu;
 * đã đạt mục tiêu thì một lượt học thêm ngắn (để "Học tiếp" luôn có bài).
 */
export function sessionBudgetSec(goal: DailyGoal): number {
  return goal.reached ? EXTRA_ROUND_SEC : goal.remainingSec
}

type RatedLog = Log & { rating?: 1 | 2 | 3 | 4 | null }

/** Tỉ lệ quên ở thẻ ôn (không tính làm quen), từ 300 lượt gần nhất. Chưa có lịch sử thì 15%. */
export function forgetRate(logs: readonly RatedLog[]): number {
  const rated = logs.filter((l) => !l.viaSentenceId && l.exercise !== 'intro' && typeof l.rating === 'number').slice(-300)
  if (rated.length < 10) return 0.15
  const r = rated.filter((l) => l.rating === 1).length / rated.length
  return Math.min(0.5, Math.max(0.05, r))
}

export interface Pace {
  intro: number
  review: number
  forget: number
}

export function paceOf(logs: readonly RatedLog[]): Pace {
  return { ...secondsPerCard(logs), forget: forgetRate(logs) }
}

/**
 * Chi phí dự kiến (giây) của từng loại thẻ, gồm cả phần phát sinh trong phiên:
 * - thẻ đến hạn: một lượt, cộng lượt ôn lại ngay nếu quên;
 * - từ mới: làm quen + ~2 lượt ôn ngắn + câu đi kèm (làm quen + một lượt);
 * - câu mới: làm quen + ~2 lượt ôn ngắn.
 */
export function cardCosts(p: Pace) {
  return {
    due: p.review * (1 + p.forget),
    newWord: p.intro + 2 * p.review + (p.intro + p.review),
    newSentence: p.intro + 2 * p.review,
  }
}

export interface PlanInput<T> {
  budgetSec: number
  /** Thẻ đến hạn, theo thứ tự ưu tiên (quá hạn lâu nhất trước) */
  due: readonly T[]
  /** Thẻ mới đã trộn theo tỉ lệ từ/câu, theo thứ tự ưu tiên; đã giới hạn theo số tối đa mỗi ngày */
  fresh: readonly { card: T; kind: 'word' | 'sentence' }[]
  pace: Pace
}

export interface Plan<T> {
  due: T[]
  fresh: { card: T; kind: 'word' | 'sentence' }[]
  /** Tổng thời gian dự kiến (giây) */
  seconds: number
}

/**
 * Chọn bài cho phiên vừa với `budgetSec`: thẻ đến hạn trước, còn thời gian mới thêm thẻ mới.
 * Luôn lấy ít nhất một thẻ nếu có bài, để phiên không bao giờ rỗng khi vẫn còn bài.
 * Chỉ là ước lượng: phiên thực tế có thể ngắn hoặc dài hơn chút ít.
 */
export function planByTime<T>({ budgetSec, due, fresh, pace }: PlanInput<T>): Plan<T> {
  const cost = cardCosts(pace)
  const out: Plan<T> = { due: [], fresh: [], seconds: 0 }
  const fits = (c: number) => out.due.length + out.fresh.length === 0 || out.seconds + c <= budgetSec
  for (const card of due) {
    if (!fits(cost.due)) break
    out.due.push(card)
    out.seconds += cost.due
  }
  for (const f of fresh) {
    const c = f.kind === 'word' ? cost.newWord : cost.newSentence
    // Từ mới không vừa thì vẫn thử câu mới (rẻ hơn) phía sau
    if (!fits(c)) continue
    out.fresh.push(f)
    out.seconds += c
  }
  return out
}
