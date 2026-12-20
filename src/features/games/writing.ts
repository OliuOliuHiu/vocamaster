/** Logic thuần của trang "Luyện viết chữ Hán": nhìn nghĩa tiếng Việt → viết tay. Không đụng DB hay lịch ôn. */
import type { WordCard } from '@/db/types'
import type { Example } from '@/lib/data-schema'
import { meaningOf } from '@/features/study/spec'
import { shuffle } from '@/features/study/distractors'

export const ROUND_SIZE = 10
const MAX_SENTENCE_HAN = 16

const hanCount = (s: string) => [...s].filter((c) => /\p{Script=Han}/u.test(c)).length

export interface WritingItem {
  word: WordCard
  /** Nghĩa tiếng Việt hiện cho người học */
  prompt: string
  /** Chữ cần viết (từ, hoặc cả câu ví dụ ở chế độ nâng cao) */
  target: string
  sentence: boolean
}

/** Câu ví dụ ngắn nhất có bản dịch tiếng Việt và không quá 16 chữ Hán. */
export function exampleFor(w: WordCard): Example | undefined {
  return w.examples
    .filter((e) => e.vi.trim() && hanCount(e.text) > 0 && hanCount(e.text) <= MAX_SENTENCE_HAN)
    .sort((a, b) => hanCount(a.text) - hanCount(b.text))[0]
}

/** Từ luyện viết được: tiếng Trung, có chữ Hán, có nghĩa; bỏ trùng chữ. */
export function writableWords(words: WordCard[]): WordCard[] {
  const seen = new Set<string>()
  return words.filter((w) => w.language === 'zh' && hanCount(w.word) > 0 && !!meaningOf(w) && !seen.has(w.word) && !!seen.add(w.word))
}

export function pickWritingRound(words: WordCard[], advanced: boolean, rng: () => number = Math.random, size = ROUND_SIZE): WritingItem[] {
  return shuffle(writableWords(words), rng)
    .slice(0, size)
    .map((w) => {
      const ex = advanced ? exampleFor(w) : undefined
      return ex
        ? { word: w, prompt: ex.vi.trim(), target: ex.text, sentence: true }
        : { word: w, prompt: meaningOf(w)!.split(';')[0].trim(), target: w.word, sentence: false }
    })
}
