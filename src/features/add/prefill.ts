import type { Language } from '@/db/types'
import { findInBuiltinDecks, lookupChinese, type ChineseLookup } from '@/lib/dictionary'
import { shortViMeaning } from '@/lib/cvdict'
import { toPinyin, type WordDraft } from './store'

export const emptyDraft = (language: Language, word: string): WordDraft => ({
  language,
  word,
  pos: [],
  meaningVi: '',
  meaningEn: [],
  isAbstract: false,
})

/** Đọc sẵn dữ liệu cho một từ (bộ có sẵn → từ điển offline). Trả về bản nháp + câu ví dụ gợi ý. */
export async function prefillWord(word: string, language: Language): Promise<{ draft: WordDraft; readings: ChineseLookup[] }> {
  const draft = emptyDraft(language, word)
  let readings: ChineseLookup[] = []
  const [builtin] = await findInBuiltinDecks(language, word)
  if (builtin) {
    Object.assign(draft, {
      builtinId: builtin.id,
      level: builtin.level,
      pos: builtin.pos,
      pinyin: builtin.pinyin,
      ipa: builtin.ipa,
      meaningVi: builtin.meaningVi ?? '',
      meaningEn: builtin.meaningEn,
      hanViet: builtin.hanViet,
      usageNote: builtin.usageNote,
      emoji: builtin.emoji,
      isAbstract: builtin.isAbstract ?? false,
      enriched: builtin.enriched,
    })
  }
  if (language === 'zh') {
    readings = await lookupChinese(word).catch(() => [])
    const r = readings.find((x) => !builtin?.pinyin || x.pinyin.replace(/\s/g, '') === builtin.pinyin.replace(/\s/g, '')) ?? readings[0]
    if (r) {
      draft.pinyin ||= r.pinyin
      draft.meaningVi ||= shortViMeaning(r.meaningVi) ?? ''
      if (!draft.meaningEn.length) draft.meaningEn = r.meaningEn.slice(0, 4)
    }
    draft.pinyin ||= await toPinyin(word)
  }
  return { draft, readings }
}
