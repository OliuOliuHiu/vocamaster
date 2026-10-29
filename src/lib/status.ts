/** Trạng thái hiển thị của thẻ (lọc trong Kho, thống kê). Hàm thuần. */
import type { StudyState, WordCard } from '@/db/types'

export type CardStatus = 'new' | 'learning' | 'mastered' | 'known'

export const STATUS_LABEL: Record<CardStatus, string> = {
  new: 'Mới',
  learning: 'Đang học',
  mastered: 'Đã thuộc',
  known: 'Đã biết',
}

/** Số lần quên từ ngưỡng này trở lên → "hay quên". */
export const LEECH_LAPSES = 4

export function wordStatus(card: Pick<WordCard, keyof StudyState | 'mastery'>): CardStatus {
  if (card.knownAt) return 'known'
  if (!card.srs) return 'new'
  const m = card.mastery
  return m.meaning && m.typed && m.spoken ? 'mastered' : 'learning'
}

export function sentenceStatus(card: StudyState): CardStatus {
  if (card.knownAt) return 'known'
  if (!card.srs) return 'new'
  // Câu "Đã thuộc" khi vượt bậc 4 (nói đúng 2 lần liên tiếp ở bậc 4)
  return card.ladderLevel === 4 && card.correctStreak >= 2 ? 'mastered' : 'learning'
}

export function isLeech(card: StudyState): boolean {
  return (card.srs?.lapses ?? 0) >= LEECH_LAPSES
}
