import { createEmptyCard, fsrs, generatorParameters, type Card, type FSRS, type Grade } from 'ts-fsrs'
import type { Rating } from './ladder'

const schedulers = new Map<number, FSRS>()

/**
 * Bước học ngắn hạn. Từ mới làm quen xong ("Được") hẹn 15 phút: còn học thì hỏi lại trong phiên,
 * nghỉ trước thì để buổi sau (thẻ đến hạn được ôn trước). "Quên" thì quay lại sau ~1 phút.
 */
export const LEARNING_STEPS = ['1m', '15m'] as const
const RELEARNING_STEPS = ['1m', '10m'] as const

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

/** Lịch FSRS mới sau một lượt ôn. Thẻ mới (srs = null) bắt đầu từ thẻ rỗng. */
export function reviewCard(srs: Card | null, rating: Rating, now: Date, retention: number): Card {
  return scheduler(retention).next(srs ?? createEmptyCard(now), now, rating as Grade).card
}

/** Thẻ sẽ đến hạn lại trong phiên này (bước học ngắn hạn) — chèn lại vào hàng đợi. */
export function isShortTerm(card: Card, now: Date, withinMinutes = 20): boolean {
  return card.due.getTime() - now.getTime() <= withinMinutes * 60_000
}
