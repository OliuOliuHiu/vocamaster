/** Dựng thẻ từ/thẻ câu từ dữ liệu đóng gói. Hàm thuần — không chạm IndexedDB. */
import { z } from 'zod'
import { appLevel, type Language, type WordEntry } from '@/lib/data-schema'
import { findKeywordSpan } from '@/lib/keywords'
import { englishLemmaCandidates } from '@/lib/english'
import type { Dialogue, Register, SentenceCard, SentenceKeyword, StudyState, WordCard } from './types'

export const NEW_STUDY_STATE: StudyState = { ladderLevel: 0, correctStreak: 0, srs: null }

/** Trường người dùng có thể đã sửa — giữ nguyên khi cập nhật bộ dữ liệu. */
const USER_FIELDS = [
  'ladderLevel', 'correctStreak', 'srs', 'due', 'knownAt', 'suspended', 'starred',
  'origin', 'image', 'mnemonic', 'tags', 'mastery', 'createdAt', 'editedAt',
] as const

/** Trạng thái học/cá nhân của thẻ câu: giữ nguyên khi cập nhật nội dung câu từ dữ liệu. */
export const SENTENCE_PERSONAL_FIELDS = [
  'ladderLevel', 'correctStreak', 'srs', 'due', 'knownAt', 'suspended', 'starred', 'image', 'mnemonic', 'createdAt', 'userEdited', 'editedAt',
] as const

/**
 * Nội dung thẻ câu đi kèm từ, dựng từ một câu ví dụ của từ (khi tạo mới và khi bộ từ đổi câu ví dụ).
 * `generatedFrom` ghi lại thẻ được sinh từ câu nào, để lần cập nhật sau biết chắc thẻ chưa bị sửa.
 */
export function companionContent(w: Pick<WordCard, 'id' | 'word' | 'language' | 'level'>, ex: WordEntry['examples'][number]) {
  const span = findKeywordSpan(ex.text, w.word, w.language)
  return {
    text: ex.text,
    pinyin: ex.pinyin,
    translationVi: ex.vi || (ex.en ? `🇬🇧 ${ex.en}` : ''),
    keywords: span ? [{ text: ex.text.slice(span.start, span.end), ...span, wordId: w.id }] : [],
    keywordIds: [w.id],
    source: ex.tatoebaId ? { kind: 'other' as const, title: 'Tatoeba', url: `https://tatoeba.org/sentences/show/${ex.tatoebaId}` } : { kind: 'other' as const, title: 'Câu ví dụ' },
    level: w.level,
    generatedFrom: { wordId: w.id, text: ex.text },
  } satisfies Partial<SentenceCard>
}

/**
 * Thẻ từ từ một mục dữ liệu. Nếu thẻ đã tồn tại: cập nhật nội dung từ dữ liệu mới
 * nhưng giữ tiến độ học và mọi thứ người dùng thêm (ảnh, mẹo nhớ, tag…).
 */
export function buildWordCard(entry: WordEntry, deckId: string, existing: WordCard | undefined, now: Date): WordCard {
  const card: WordCard = {
    ...entry,
    level: appLevel(entry),
    ...NEW_STUDY_STATE,
    origin: 'builtin',
    deckId,
    tags: [],
    mastery: { meaning: false, typed: false, spoken: false },
    createdAt: now,
    updatedAt: now,
  }
  if (!existing) return card
  const kept: Record<string, unknown> = {}
  for (const f of USER_FIELDS) if (existing[f] !== undefined) kept[f] = existing[f]
  // Không ghi đè nội dung làm giàu đã có bằng dữ liệu chưa làm giàu
  const keepEnrichment = existing.enriched && !entry.enriched
  // Trường người dùng tự sửa (nghĩa, ghi chú…) luôn thắng dữ liệu mới
  for (const f of existing.userEdited ?? []) kept[f] = (existing as unknown as Record<string, unknown>)[f]
  if (existing.userEdited?.length) kept.userEdited = existing.userEdited
  return { ...card, ...(keepEnrichment ? existing : {}), ...kept, deckId: existing.origin === 'user' || existing.userEdited?.includes('deckId') ? existing.deckId : deckId, updatedAt: now } as WordCard
}

// ───────────────────────────── Bộ câu tình huống ─────────────────────────────

const SituationSentenceSchema = z.object({
  text: z.string().min(1),
  vi: z.string().min(1),
  note: z.string().optional(),
  register: z.enum(['casual', 'neutral', 'formal']),
  level: z.string(),
  keywords: z.array(z.string()),
})

export const SituationFileSchema = z.object({
  language: z.enum(['en', 'zh']),
  situations: z.array(
    z.object({
      id: z.string(),
      title: z.string(),
      emoji: z.string(),
      sentences: z.array(SituationSentenceSchema),
      dialogue: z.object({
        title: z.string(),
        lines: z.array(z.object({ speaker: z.string(), text: z.string(), vi: z.string() })),
      }),
    }),
  ),
})
export type SituationFile = z.infer<typeof SituationFileSchema>

export const SITUATION_TITLES: Record<string, { title: string; emoji: string }> = {
  greetings: { title: 'Chào hỏi', emoji: '👋' },
  eating: { title: 'Ăn uống', emoji: '🍜' },
  office: { title: 'Công sở', emoji: '💼' },
  travel: { title: 'Du lịch', emoji: '✈️' },
  texting: { title: 'Nhắn tin bạn bè', emoji: '💬' },
  feelings: { title: 'Cảm xúc và ý kiến', emoji: '💭' },
}

export function situationDeckId(language: Language) {
  return `situations-${language}`
}

/** Thẻ câu + hội thoại từ file tình huống. `toPinyin` chỉ dùng cho tiếng Trung. */
export function buildSituationCards(
  file: SituationFile,
  now: Date,
  toPinyin: (text: string) => string = () => '',
): { sentences: SentenceCard[]; dialogues: Dialogue[] } {
  const lang = file.language
  const deckId = situationDeckId(lang)
  const sentences: SentenceCard[] = []
  const dialogues: Dialogue[] = []
  for (const sit of file.situations) {
    sit.sentences.forEach((s, i) => {
      const keywords: SentenceKeyword[] = []
      for (const kw of s.keywords) {
        const span = findKeywordSpan(s.text, kw, lang)
        if (span) keywords.push({ text: s.text.slice(span.start, span.end), ...span })
      }
      sentences.push({
        id: `s-${lang}-${sit.id}-${String(i + 1).padStart(2, '0')}`,
        language: lang,
        text: s.text,
        ...(lang === 'zh' ? { pinyin: toPinyin(s.text) } : {}),
        translationVi: s.vi,
        ...(s.note ? { usageNote: s.note } : {}),
        register: s.register as Register,
        keywords,
        keywordIds: [],
        source: { kind: 'situation', title: sit.title },
        situation: sit.id,
        level: s.level as SentenceCard['level'],
        deckId,
        status: 'active',
        origin: 'builtin',
        ...NEW_STUDY_STATE,
        createdAt: now,
        updatedAt: now,
      })
    })
    dialogues.push({
      id: `d-${lang}-${sit.id}`,
      language: lang,
      situation: sit.id,
      title: sit.dialogue.title,
      lines: sit.dialogue.lines.map((l) => ({ ...l, ...(lang === 'zh' ? { pinyin: toPinyin(l.text) } : {}) })),
    })
  }
  return { sentences, dialogues }
}

/** Từ có thể dùng để liên kết từ khóa (chỉ cần các trường này). */
export type LinkableWord = Pick<WordCard, 'id' | 'word' | 'level' | 'language'>

/**
 * Gắn wordId cho từ khóa của câu. `lookup(text)` trả về các thẻ từ có `word` trùng text
 * (không phân biệt hoa thường). Tiếng Anh thử thêm dạng gốc (worries → worry).
 * Trả về câu mới nếu có thay đổi, ngược lại null.
 */
export function linkKeywords(
  sentence: SentenceCard,
  lookup: (text: string) => LinkableWord[],
): SentenceCard | null {
  let changed = false
  const keywords = sentence.keywords.map((kw): SentenceKeyword => {
    const candidates =
      sentence.language === 'en' ? englishLemmaCandidates(kw.text) : [kw.text]
    const matches = candidates.flatMap(lookup).filter((w) => w.language === sentence.language)
    // Ưu tiên khớp nguyên văn, rồi cấp thấp nhất
    matches.sort(
      (a, b) =>
        Number(b.word.toLowerCase() === kw.text.toLowerCase()) - Number(a.word.toLowerCase() === kw.text.toLowerCase()) ||
        a.level.localeCompare(b.level),
    )
    const wordId = matches[0]?.id
    if (wordId !== kw.wordId) changed = true
    return wordId ? { ...kw, wordId } : { text: kw.text, start: kw.start, end: kw.end }
  })
  if (!changed) return null
  return { ...sentence, keywords, keywordIds: [...new Set(keywords.flatMap((k) => (k.wordId ? [k.wordId] : [])))] }
}
