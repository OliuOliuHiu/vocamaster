/** Xếp hàng đợi thẻ cho một phiên học. Hàm thuần. */
import type { CardType } from '@/db/types'

export interface QueueItem {
  cardType: CardType
  id: string
  isNew: boolean
  /** Thẻ được chèn thêm trong phiên: câu đi kèm từ mới, hoặc thẻ quay lại để ôn ngay */
  added?: 'companion' | 'review'
}

/** Rải đều `inserts` vào giữa `base` (thẻ mới xen giữa thẻ ôn). */
export function spread<T>(base: readonly T[], inserts: readonly T[]): T[] {
  if (!base.length) return [...inserts]
  if (!inserts.length) return [...base]
  const out: T[] = []
  const step = (base.length + inserts.length) / inserts.length
  let next = step / 2
  let b = 0
  let n = 0
  for (let i = 0; i < base.length + inserts.length; i++) {
    if (n < inserts.length && (i >= next - 1 || b >= base.length)) {
      out.push(inserts[n++])
      next += step
    } else out.push(base[b++])
  }
  return out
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
  const words = spread(input.dueWords.map(item('word', false)), input.newWords.map(item('word', true)))
  const sentences = spread(input.dueSentences.map(item('sentence', false)), input.newSentences.map(item('sentence', true)))
  return mixByRatio(words, sentences, input.wordRatio)
}

/** Vị trí chèn lại thẻ vừa quên/đang học (3–6 thẻ sau, hoặc cuối hàng). */
export function reinsertOffset(remaining: number, rng: () => number = Math.random): number {
  return Math.min(remaining, 3 + Math.floor(rng() * 4))
}
