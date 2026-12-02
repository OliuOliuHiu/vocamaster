import type { Language, SentenceSource } from '@/db/types'
import { addInboxSentence, findExistingWordOrLemma, saveUserWord } from '@/features/add/store'
import { prefillWord } from '@/features/add/prefill'
import { isSingleWord } from '@/lib/capture'

/**
 * Lưu đoạn bắt được vào Inbox: một từ → thẻ từ chờ duyệt (điền sẵn nghĩa/pinyin từ từ điển offline),
 * còn lại → thẻ câu. Từ đã có trong kho thì không thêm trùng.
 */
export async function addCaptured(text: string, language: Language, source?: SentenceSource): Promise<'word' | 'sentence' | 'exists'> {
  if (!isSingleWord(text, language)) return addInboxSentence(text, language, source).then(() => 'sentence')
  if (await findExistingWordOrLemma(language, text)) return 'exists'
  const { draft } = await prefillWord(text, language)
  if (draft.inflectedFrom && (await findExistingWordOrLemma(language, draft.word))) return 'exists'
  await saveUserWord(draft, [], { inbox: true })
  return 'word'
}
