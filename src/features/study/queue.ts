/** Xếp hàng đợi thẻ cho một phiên học. Hàm thuần. */
import type { CardType } from '@/db/types'

export interface QueueItem {
  cardType: CardType
  id: string
  isNew: boolean
  /** Thẻ được chèn thêm trong phiên: câu đi kèm từ mới, hoặc thẻ quay lại để ôn ngay */
  added?: 'companion' | 'review'
  /** Thẻ quay lại để ôn ngay: chưa tới giờ này (ms) thì chưa hỏi, để lần hỏi lại có giá trị */
  notBefore?: number
}

/** Trộn thẻ từ và thẻ câu theo tỉ lệ (wordRatio = 0.5 → xen kẽ 1:1). */
export function mixByRatio<T>(words: readonly T[], sentences: readonly T[], wordRatio: number): T[] {
  const out: T[] = []
  let w = 0
  let s = 0
  while (w < words.length || s < sentences.length) {
    const total = w + s
    const wantWord = sentences.length === s || (words.length > w && (total === 0 ? wordRatio >= 0.5 : w / total <= wordRatio))
    out.push(wantWord ? words[w++] : sentences[s++])
  }
  return out
}

export function buildQueue(input: {
  dueWords: string[]
  dueSentences: string[]
  newWords: string[]
  newSentences: string[]
  wordRatio: number
}): QueueItem[] {
  const item = (cardType: CardType, isNew: boolean) => (id: string): QueueItem => ({ cardType, id, isNew })
  // Ôn trước, học mới sau: thẻ đến hạn (từ và câu xen theo tỉ lệ) rồi mới tới thẻ mới
  const due = mixByRatio(input.dueWords.map(item('word', false)), input.dueSentences.map(item('sentence', false)), input.wordRatio)
  const fresh = mixByRatio(input.newWords.map(item('word', true)), input.newSentences.map(item('sentence', true)), input.wordRatio)
  return [...due, ...fresh]
}

/** Vị trí chèn lại thẻ vừa quên/đang học (3–6 thẻ sau, hoặc cuối hàng). */
export function reinsertOffset(remaining: number, rng: () => number = Math.random): number {
  return Math.min(remaining, 3 + Math.floor(rng() * 4))
}

const waiting = (item: QueueItem, now: number) => item.notBefore !== undefined && item.notBefore > now

/**
 * Thẻ ở `pos` chưa tới giờ hỏi lại: đưa thẻ sẵn sàng gần nhất phía sau lên thay (giữ thứ tự còn lại).
 * Không còn thẻ nào sẵn sàng thì bỏ các thẻ đang chờ khỏi phiên: chúng vẫn đến hạn trong lịch,
 * nên sẽ được ôn ở lần lấy thêm bài hoặc buổi sau.
 * Trả về null nếu thẻ ở `pos` đã sẵn sàng (không cần đổi gì).
 */
export function readyQueue(queue: readonly QueueItem[], pos: number, now: number): QueueItem[] | null {
  if (pos >= queue.length || !waiting(queue[pos], now)) return null
  const j = queue.findIndex((q, i) => i > pos && !waiting(q, now))
  if (j === -1) return queue.slice(0, pos)
  const next = [...queue]
  const [ready] = next.splice(j, 1)
  next.splice(pos, 0, ready)
  return next
}
