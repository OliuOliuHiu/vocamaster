import { State, createEmptyCard, fsrs, generatorParameters, type Card, type FSRS, type Grade } from 'ts-fsrs'
import type { Rating } from './ladder'

const schedulers = new Map<number, FSRS>()

/**
 * Bước học ngắn hạn. Từ mới làm quen xong ("Được") hẹn 15 phút: còn học thì hỏi lại trong phiên,
 * nghỉ trước thì để buổi sau (thẻ đến hạn được ôn trước). "Quên" thì quay lại sau ~1 phút.
 */
export const LEARNING_STEPS = ['1m', '15m'] as const
/** Thẻ cũ bị quên: như trước, quay lại sau vài thẻ (không chờ đúng giờ hẹn, xem waitsForDue). */
const RELEARNING_STEPS = ['10m'] as const

function scheduler(retention: number): FSRS {
  let f = schedulers.get(retention)
  if (!f) {
    f = fsrs(
      generatorParameters({
        request_retention: retention,
        enable_fuzz: true,
        enable_short_term: true,
        learning_steps: [...LEARNING_STEPS],
        relearning_steps: [...RELEARNING_STEPS],
      }),
    )
    schedulers.set(retention, f)
  }
  return f
}

/**
 * Từ mới vừa qua bước học ngắn hạn mà trả lời "Khó"/"Được": lần ôn đầu tiên cách tối đa chừng này ngày.
 * (Bỏ lỡ mốc 15 phút, sáng hôm sau mới hỏi lại mà vẫn nhớ, FSRS có thể hẹn ~7 ngày — quá xa với từ mới.)
 */
export const FIRST_REVIEW_MAX_DAYS = 3

/** Lịch FSRS mới sau một lượt ôn. Thẻ mới (srs = null) bắt đầu từ thẻ rỗng. */
export function reviewCard(srs: Card | null, rating: Rating, now: Date, retention: number): Card {
  const card = scheduler(retention).next(srs ?? createEmptyCard(now), now, rating as Grade).card
  const graduating = srs?.state === State.Learning && card.state === State.Review
  if (graduating && (rating === 2 || rating === 3) && card.scheduled_days > FIRST_REVIEW_MAX_DAYS) {
    return { ...card, scheduled_days: FIRST_REVIEW_MAX_DAYS, due: new Date(now.getTime() + FIRST_REVIEW_MAX_DAYS * 86_400_000) }
  }
  return card
}

/**
 * Thẻ đang học lần đầu (từ/câu mới): lần hỏi lại trong phiên phải chờ đúng giờ hẹn.
 * Thẻ cũ bị quên thì không chờ, quay lại sau vài thẻ như trước.
 */
export function waitsForDue(srsBefore: Pick<Card, 'state'> | null | undefined): boolean {
  return !srsBefore || srsBefore.state === State.New || srsBefore.state === State.Learning
}

/** Thẻ sẽ đến hạn lại trong phiên này (bước học ngắn hạn) — chèn lại vào hàng đợi. */
export function isShortTerm(card: Card, now: Date, withinMinutes = 20): boolean {
  return card.due.getTime() - now.getTime() <= withinMinutes * 60_000
}
