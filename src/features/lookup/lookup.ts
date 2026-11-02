/** Tra nhanh một từ (offline): thẻ trong kho → từ điển tiếng Trung → bộ dữ liệu có sẵn. */
import type { Language, WordCard } from '@/db/types'
import { englishLemmaCandidates } from '@/lib/english'
import { findInBuiltinDecks, lookupChinese } from '@/lib/dictionary'
import { shortViMeaning } from '@/lib/cvdict'
import { findExistingWord } from '@/features/add/store'

export interface LookupResult {
  text: string
  language: Language
  /** Thẻ đã có trong kho */
  card?: WordCard
  word: string
  pinyin?: string
  ipa?: string
  meaningVi?: string
  meaningEn?: string[]
  level?: string
}

export async function lookupWord(text: string, language: Language): Promise<LookupResult> {
  const t = text.trim()
  const candidates = language === 'en' ? englishLemmaCandidates(t) : [t]
  for (const c of candidates) {
    const card = await findExistingWord(language, c)
    if (card)
      return { text: t, language, card, word: card.word, pinyin: card.pinyin, ipa: card.ipa, meaningVi: card.meaningVi, meaningEn: card.meaningEn, level: card.level }
  }
  for (const c of candidates) {
    const [entry] = await findInBuiltinDecks(language, c)
    if (entry) return { text: t, language, word: entry.word, pinyin: entry.pinyin, ipa: entry.ipa, meaningVi: entry.meaningVi, meaningEn: entry.meaningEn, level: entry.level }
  }
  if (language === 'zh') {
    const [r] = await lookupChinese(t)
    if (r) return { text: t, language, word: r.word, pinyin: r.pinyin, meaningVi: shortViMeaning(r.meaningVi), meaningEn: r.meaningEn.slice(0, 3) }
  }
  return { text: t, language, word: candidates[candidates.length - 1] ?? t }
}
