/** Gom câu ví dụ cho một từ: kho câu của người dùng → Tatoeba → (AI do giao diện thêm vào). Hàm thuần. */
import type { Language } from '@/lib/data-schema'
import type { SentenceCard } from '@/db/types'
import { findKeywordSpan } from '@/lib/keywords'
import { findSentencesWithWord, rankExamples, type RankOptions, type SentenceIndex } from '@/lib/examples'

export interface ExampleOption {
  key: string
  text: string
  vi: string
  en?: string
  pinyin?: string
  source: 'user' | 'tatoeba' | 'ai'
  tatoebaId?: number
  /** Câu đã có trong kho (chỉ cần liên kết, không tạo mới) */
  sentenceId?: string
}

const norm = (t: string) => t.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '')

export function gatherExamples(input: {
  word: string
  language: Language
  pos?: string[]
  userSentences: readonly SentenceCard[]
  tatoeba: SentenceIndex | null
  rank: Omit<RankOptions, 'language'>
  limit?: number
}): ExampleOption[] {
  const limit = input.limit ?? 5
  const out: ExampleOption[] = []
  const seen = new Set<string>()
  const push = (o: ExampleOption) => {
    const k = norm(o.text)
    if (seen.has(k) || out.length >= limit) return
    seen.add(k)
    out.push(o)
  }
  // a) Kho câu của người dùng có chứa từ này (tối đa 2 để còn chỗ cho câu khác)
  input.userSentences
    .filter((s) => s.language === input.language && findKeywordSpan(s.text, input.word, input.language))
    .slice(0, 2)
    .forEach((s) => push({ key: `s:${s.id}`, text: s.text, vi: s.translationVi, pinyin: s.pinyin, source: 'user', sentenceId: s.id }))
  // b) Tatoeba: câu ngắn, dễ, có bản dịch
  if (input.tatoeba) {
    const found = findSentencesWithWord(input.tatoeba, input.word, input.pos ?? [])
    for (const c of rankExamples(found, { ...input.rank, language: input.language }, limit)) {
      push({ key: `t:${c.id}`, text: c.text, vi: c.vi ?? '', en: c.en, source: 'tatoeba', tatoebaId: c.id })
    }
  }
  return out
}
