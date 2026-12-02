import type { Language } from '@/db/types'
import type { WordEntry } from '@/lib/data-schema'
import type { aiWordInfo } from '@/lib/ai'
import { findInBuiltinDecks, lookupChinese, type ChineseLookup } from '@/lib/dictionary'
import { englishLemmaCandidates, irregularBaseForms } from '@/lib/english'
import { shortViMeaning } from '@/lib/cvdict'
import { loadTatoebaIndex, markSuggested, toPinyin, type WordDraft } from './store'

export const emptyDraft = (language: Language, word: string): WordDraft => ({
  language,
  word,
  pos: [],
  meaningVi: '',
  meaningEn: [],
  isAbstract: false,
})

/**
 * Tiếng Anh: tìm dạng gốc khi người dùng gõ dạng biến đổi.
 * - `base`: tự đổi — dạng gốc có trong bộ có sẵn, hoặc dạng bất quy tắc chắc chắn (children → child).
 * - `others`: chỉ gợi ý để bấm tra — đoán theo đuôi -ing/-ed/-s và có xuất hiện trong kho câu Tatoeba.
 * Dạng gõ vào đã có trong bộ (vd. “running” là danh từ) thì không tự đổi, chỉ gợi ý.
 */
async function resolveEnglishBase(word: string): Promise<{ base?: string; entry?: WordEntry; others: string[] }> {
  const typed = word.trim().toLowerCase()
  const [exact] = await findInBuiltinDecks('en', typed)
  const candidates = englishLemmaCandidates(typed).filter((c) => c !== typed)
  const irregular = irregularBaseForms(typed)
  if (!exact) {
    for (const c of [...irregular, ...candidates]) {
      const [entry] = await findInBuiltinDecks('en', c)
      if (entry) return { base: entry.word, entry, others: [] }
    }
    if (irregular[0]) return { base: irregular[0], others: [] }
  }
  const vocab = await loadTatoebaIndex('en').catch(() => null)
  const known = async (c: string) => irregular.includes(c) || !!vocab?.postings.has(c) || (await findInBuiltinDecks('en', c)).length > 0
  const others: string[] = []
  for (const c of [...new Set([...irregular, ...candidates])]) if (others.length < 3 && (await known(c))) others.push(c)
  return { others }
}

/**
 * Đọc sẵn dữ liệu cho một từ (bộ có sẵn → từ điển offline). Trả về bản nháp + các âm đọc (zh).
 * Trường điền sẵn được ghi vào `draft.suggested` để giao diện đánh dấu “gợi ý”.
 * `lemma: false` giữ nguyên dạng người dùng gõ (không chuyển về dạng gốc).
 */
export async function prefillWord(
  word: string,
  language: Language,
  opts: { lemma?: boolean } = {},
): Promise<{ draft: WordDraft; readings: ChineseLookup[]; baseForms: string[] }> {
  let draft = emptyDraft(language, word)
  let readings: ChineseLookup[] = []
  let baseForms: string[] = []
  let builtin: WordEntry | undefined
  if (language === 'en' && (opts.lemma ?? true)) {
    const r = await resolveEnglishBase(word)
    baseForms = r.others
    if (r.base) Object.assign(draft, { word: r.base, inflectedFrom: word.trim() })
    builtin = r.entry
  }
  if (!builtin && !draft.inflectedFrom) [builtin] = await findInBuiltinDecks(language, word)
  if (builtin) {
    Object.assign(
      draft,
      markSuggested(
        draft,
        {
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
        },
        'builtin',
      ),
    )
  }
  if (language === 'zh') {
    readings = await lookupChinese(word).catch(() => [])
    const r = readings.find((x) => !builtin?.pinyin || x.pinyin.replace(/\s/g, '') === builtin.pinyin.replace(/\s/g, '')) ?? readings[0]
    if (r) {
      draft = {
        ...draft,
        ...markSuggested(
          draft,
          {
            pinyin: draft.pinyin || r.pinyin,
            meaningVi: draft.meaningVi || (shortViMeaning(r.meaningVi) ?? ''),
            meaningEn: draft.meaningEn.length ? draft.meaningEn : r.meaningEn.slice(0, 4),
          },
          'dict',
        ),
      }
    }
    if (!draft.pinyin) draft = { ...draft, ...markSuggested(draft, { pinyin: await toPinyin(word) }, 'auto') }
  }
  return { draft, readings, baseForms }
}

type AiWordInfo = Awaited<ReturnType<typeof aiWordInfo>>

/**
 * Phần AI bổ sung cho bản nháp, ghi nguồn “AI”. Mặc định chỉ lấp trường còn trống;
 * `overwrite` (người dùng bấm “Đề xuất của AI”) thay mọi trường mà AI có giá trị.
 */
export function aiPatch(draft: WordDraft, info: AiWordInfo, { overwrite = false } = {}): Partial<WordDraft> {
  if (overwrite)
    draft = {
      ...draft,
      ...(info.meaningVi && { meaningVi: '' }),
      ...(info.meaningEn && { meaningEn: [] }),
      ...(info.ipa && { ipa: undefined }),
      ...(info.pos && { pos: [] }),
      ...(info.hanViet && { hanViet: undefined }),
      ...(info.usageNote && { usageNote: undefined }),
      ...(info.emoji && { emoji: undefined }),
    }
  return {
    ...markSuggested(
      draft,
      {
        meaningVi: draft.meaningVi || info.meaningVi,
        meaningEn: draft.meaningEn.length ? draft.meaningEn : [info.meaningEn].filter(Boolean),
        ipa: draft.ipa || info.ipa || undefined,
        pos: draft.pos.length ? draft.pos : [info.pos].filter(Boolean),
        hanViet: draft.hanViet || info.hanViet || undefined,
        usageNote: draft.usageNote || info.usageNote || undefined,
      },
      'ai',
    ),
    emoji: draft.emoji || info.emoji,
    isAbstract: info.isAbstract,
    enriched: true,
  }
}
