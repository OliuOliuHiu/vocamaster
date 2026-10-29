/**
 * Tìm và xếp hạng câu ví dụ chứa một từ (Tatoeba / kho câu người dùng).
 * Hàm thuần — dùng chung cho pipeline dữ liệu và tính năng "Thêm từ của tôi".
 */
import type { Language } from './data-schema'
import { containsEnglishWord, englishMatchPatterns, tokenizeEnglish } from './english'
import { containsChineseWord, countHanzi, isHan, segmentChinese } from './chinese'

export interface ExampleCandidate {
  id: number
  text: string
  vi?: string
  en?: string
}

export interface SentenceIndex {
  language: Language
  sentences: readonly ExampleCandidate[]
  /** en: token → vị trí câu; zh: chữ Hán → vị trí câu */
  postings: Map<string, number[]>
  /** zh: token có phải từ có nghĩa không (xem containsChineseWord) */
  isDictionaryWord?: (token: string) => boolean
}

export const MAX_LENGTH = { en: 15, zh: 20 } as const
const IDEAL_LENGTH = { en: 7, zh: 9 } as const
const MIN_LENGTH = { en: 3, zh: 4 } as const

/** Độ dài câu: số từ (en) hoặc số chữ Hán (zh). */
export function sentenceLength(language: Language, text: string): number {
  return language === 'en' ? tokenizeEnglish(text).length : countHanzi(text)
}

/** Các đơn vị từ vựng của câu để kiểm tra cấp độ. */
export function sentenceWords(language: Language, text: string): string[] {
  return language === 'en' ? tokenizeEnglish(text) : segmentChinese(text)
}

export function buildSentenceIndex(
  language: Language,
  sentences: readonly ExampleCandidate[],
  isDictionaryWord?: (token: string) => boolean,
): SentenceIndex {
  const postings = new Map<string, number[]>()
  sentences.forEach((s, i) => {
    const keys = language === 'en' ? tokenizeEnglish(s.text) : [...s.text].filter(isHan)
    for (const key of new Set(keys)) {
      const list = postings.get(key)
      if (list) list.push(i)
      else postings.set(key, [i])
    }
  })
  return { language, sentences, postings, isDictionaryWord }
}

/** Mọi câu trong index chứa từ (đúng dạng hoặc dạng biến đổi với tiếng Anh). */
export function findSentencesWithWord(index: SentenceIndex, word: string, pos: readonly string[] = []): ExampleCandidate[] {
  const out: ExampleCandidate[] = []
  if (index.language === 'en') {
    const patterns = englishMatchPatterns(word, pos)
    const ids = new Set<number>()
    for (const p of patterns) for (const i of index.postings.get(p[0]) ?? []) ids.add(i)
    for (const i of [...ids].sort((a, b) => a - b)) {
      const s = index.sentences[i]
      if (containsEnglishWord(tokenizeEnglish(s.text), patterns)) out.push(s)
    }
  } else {
    // Lấy danh sách của chữ Hán hiếm nhất trong từ rồi lọc
    const chars = [...word].filter(isHan)
    if (chars.length === 0) return out
    const lists = chars.map((c) => index.postings.get(c) ?? [])
    const shortest = lists.reduce((a, b) => (b.length < a.length ? b : a))
    for (const i of shortest) {
      const s = index.sentences[i]
      if (containsChineseWord(s.text, word, index.isDictionaryWord)) out.push(s)
    }
  }
  return out
}

export interface RankOptions {
  language: Language
  /** Cấp của từ đang học (levelRank) */
  targetLevel: number
  /** Cấp của một từ trong câu, undefined nếu không biết (tên riêng, số…) */
  levelOf: (word: string) => number | undefined
}

/** Điểm phạt của câu: càng thấp càng tốt. Infinity = loại (quá dài). */
export function scoreExample(candidate: ExampleCandidate, opts: RankOptions): number {
  const { language } = opts
  const len = sentenceLength(language, candidate.text)
  if (len > MAX_LENGTH[language]) return Infinity
  let score = Math.abs(len - IDEAL_LENGTH[language])
  if (len < MIN_LENGTH[language]) score += 6
  for (const w of sentenceWords(language, candidate.text)) {
    const lv = opts.levelOf(w)
    if (lv !== undefined && lv > opts.targetLevel + 1) score += 5
  }
  if (!candidate.vi) score += 3
  // Tên riêng kiểu Tatoeba ("Tom", "Mary") ít tự nhiên với người Việt
  if (language === 'en' && /\b(Tom|Mary|John)\b/.test(candidate.text)) score += 1
  // Câu tiếng Trung lẫn chữ Latin (Tom想…, 安装 Linux) khó đọc và khó nói theo
  if (language === 'zh' && /[A-Za-z]/.test(candidate.text)) score += 8
  return score
}

/** Xếp hạng, loại câu quá dài và câu trùng nội dung, lấy tối đa `limit` câu. */
export function rankExamples(candidates: readonly ExampleCandidate[], opts: RankOptions, limit = 5): ExampleCandidate[] {
  const seen = new Set<string>()
  return candidates
    .map((c) => ({ c, score: scoreExample(c, opts) }))
    .filter(({ c, score }) => {
      const key = c.text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '')
      if (!Number.isFinite(score) || seen.has(key)) return false
      seen.add(key)
      return true
    })
    .sort((a, b) => a.score - b.score || a.c.text.length - b.c.text.length)
    .slice(0, limit)
    .map(({ c }) => c)
}
