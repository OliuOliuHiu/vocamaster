/** Ghi IndexedDB cho "Thêm từ của tôi" và "Bắt câu". */
import { db, defaultDeckTitle } from '@/db/db'
import { NEW_STUDY_STATE } from '@/db/cards'
import { relinkSentences } from '@/db/importer'
import type { ImageRef, Language, Register, SentenceKeyword, SentenceSource, WordCard } from '@/db/types'
import type { Level } from '@/lib/data-schema'
import { findKeywordSpan } from '@/lib/keywords'
import { rememberLanguage } from '@/lib/lastLanguage'
import { buildSentenceIndex, type SentenceIndex } from '@/lib/examples'
import type { ExampleOption } from './examples'

export const userWordDeck = (l: Language) => `my-words-${l}`
export const userSentenceDeck = (l: Language) => `my-sentences-${l}`

async function ensureDeck(id: string, language: Language, kind: 'words' | 'sentences') {
  if (await db.decks.get(id)) return
  await db.decks.put({
    id,
    language,
    kind,
    source: 'user',
    title: defaultDeckTitle(language),
    enabled: true,
    count: 0,
  })
}

async function refreshCount(id: string, table: 'words' | 'sentences') {
  await db.decks.update(id, { count: await db[table].where('deckId').equals(id).count() })
}

const uid = (prefix: string) => `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`

export async function findExistingWord(language: Language, word: string): Promise<WordCard | undefined> {
  const list = await db.words.where('word').equalsIgnoreCase(word.trim()).toArray()
  return list.find((w) => w.language === language)
}

let pinyinFn: ((t: string) => string) | undefined
export async function toPinyin(text: string): Promise<string> {
  if (!pinyinFn) {
    const { pinyin } = await import('pinyin-pro')
    pinyinFn = (t) => pinyin(t, { nonZh: 'consecutive' }).replace(/\s+([，。？！、；：,.?!;:…])/g, '$1')
  }
  return pinyinFn(text)
}

// ───────────────────────────── Từ ─────────────────────────────

/** Nguồn của một trường được điền sẵn: bộ có sẵn, từ điển offline, AI, hay sinh tự động (pinyin). */
export type SuggestSource = 'builtin' | 'dict' | 'ai' | 'auto'
export type SuggestableField = 'pinyin' | 'ipa' | 'pos' | 'meaningVi' | 'meaningEn' | 'hanViet' | 'usageNote'

export interface WordDraft {
  language: Language
  word: string
  pinyin?: string
  ipa?: string
  pos: string[]
  meaningVi: string
  meaningEn: string[]
  hanViet?: string
  usageNote?: string
  emoji?: string
  isAbstract: boolean
  image?: ImageRef
  mnemonic?: string
  level?: Level
  /** Dữ liệu gốc khi từ có trong bộ có sẵn */
  builtinId?: string
  enriched?: boolean
  /** Trường app điền sẵn mà người dùng chưa sửa → hiện nhãn “gợi ý” */
  suggested?: Partial<Record<SuggestableField, SuggestSource>>
  /** Người dùng gõ dạng biến đổi (vd. “running”) và app chuyển về dạng gốc */
  inflectedFrom?: string
}

/** Ghi nguồn gợi ý cho những trường đang trống mà `patch` lấp vào. */
export function markSuggested(draft: WordDraft, patch: Partial<WordDraft>, source: SuggestSource): Partial<WordDraft> {
  const suggested = { ...draft.suggested }
  for (const f of ['pinyin', 'ipa', 'pos', 'meaningVi', 'meaningEn', 'hanViet', 'usageNote'] as SuggestableField[]) {
    const before = draft[f]
    const after = patch[f]
    const empty = (v: unknown) => v === undefined || v === '' || (Array.isArray(v) && !v.length)
    if (empty(before) && !empty(after)) suggested[f] = source
  }
  return { ...patch, suggested }
}

const VI_SOURCE: Partial<Record<SuggestSource, 'cvdict' | 'ai'>> = { dict: 'cvdict', ai: 'ai' }

/**
 * Lưu từ của người dùng + câu ví dụ đã chọn.
 * Câu ví dụ chỉ để minh họa → lưu ngay trong thẻ từ (đi theo bộ của từ), KHÔNG tạo thẻ câu riêng.
 * Câu chọn từ kho câu của bạn (đã là thẻ câu) thì chỉ gắn liên kết với từ.
 * Từ vào FSRS ở bậc 0 (thẻ mới).
 */
export async function saveUserWord(draft: WordDraft, examples: ExampleOption[], opts: { inbox?: boolean; existingId?: string; deckId?: string } = {}): Promise<string> {
  const now = new Date()
  const lang = draft.language
  // Vừa thêm từ ngôn ngữ nào → mở Kho thấy ngay từ đó
  rememberLanguage(lang)
  const id = opts.existingId ?? draft.builtinId ?? uid(`u-${lang}`)
  const previous = await db.words.get(id)
  // Tiếng Trung: câu ví dụ cần pinyin để hiện khi học
  const exPinyin = await Promise.all(examples.map((e) => (lang === 'zh' ? (e.pinyin ? Promise.resolve(e.pinyin) : toPinyin(e.text)) : Promise.resolve(undefined))))
  const deckId = opts.deckId ?? previous?.deckId ?? userWordDeck(lang)
  // Người dùng chủ động chọn bộ → nhớ lựa chọn để cập nhật bộ dữ liệu không kéo thẻ về bộ cũ
  const userEdited = opts.deckId && previous?.origin === 'builtin' ? [...new Set([...(previous.userEdited ?? []), 'deckId'])] : previous?.userEdited
  // Bộ default chỉ tạo khi từ thực sự rơi vào đó (chọn bộ riêng thì không sinh bộ default rỗng)
  if (deckId === userWordDeck(lang)) await ensureDeck(deckId, lang, 'words')
  const card: WordCard = {
    ...(previous ?? { ...NEW_STUDY_STATE, tags: [], mastery: { meaning: false, typed: false, spoken: false }, createdAt: now }),
    id,
    language: lang,
    word: draft.word.trim(),
    level: draft.level ?? previous?.level ?? (lang === 'en' ? 'B1' : 'HSK3'),
    pos: draft.pos,
    meaningEn: draft.meaningEn,
    ...(draft.meaningVi.trim() ? { meaningVi: draft.meaningVi.trim(), meaningViSource: (draft.suggested?.meaningVi && VI_SOURCE[draft.suggested.meaningVi]) || ('user' as const) } : {}),
    ...(draft.pinyin ? { pinyin: draft.pinyin } : {}),
    ...(draft.ipa ? { ipa: draft.ipa } : {}),
    ...(draft.hanViet ? { hanViet: draft.hanViet } : {}),
    ...(draft.usageNote ? { usageNote: draft.usageNote } : {}),
    ...(draft.emoji ? { emoji: draft.emoji } : {}),
    ...(draft.image ? { image: draft.image } : {}),
    ...(draft.mnemonic ? { mnemonic: draft.mnemonic } : {}),
    isAbstract: draft.isAbstract,
    examples: examples.map((e, i) => ({
      text: e.text,
      vi: e.vi,
      ...(e.en ? { en: e.en } : {}),
      ...(exPinyin[i] ? { pinyin: exPinyin[i] } : {}),
      source: e.source,
      ...(e.tatoebaId ? { tatoebaId: e.tatoebaId } : {}),
    })),
    enriched: draft.enriched ?? previous?.enriched ?? false,
    flagged: false,
    flags: [],
    origin: previous?.origin ?? 'user',
    deckId,
    ...(userEdited?.length ? { userEdited } : {}),
    inbox: opts.inbox ?? false,
    updatedAt: now,
  }
  if (!opts.inbox && !card.inbox) delete card.inbox
  await db.words.put(card)

  // Câu lấy từ kho câu của bạn (đã là thẻ câu) → chỉ gắn liên kết với từ
  for (const ex of examples) {
    if (!ex.sentenceId) continue
    const s = await db.sentences.get(ex.sentenceId)
    if (s && !s.keywordIds.includes(id)) {
      const span = findKeywordSpan(s.text, card.word, lang)
      const keywords = span ? [...s.keywords.filter((k) => k.end <= span.start || k.start >= span.end), { text: s.text.slice(span.start, span.end), ...span, wordId: id }] : s.keywords
      await db.sentences.update(s.id, { keywords, keywordIds: [...s.keywordIds, id], updatedAt: now })
    }
  }
  for (const d of new Set([deckId, previous?.deckId])) if (d) await refreshCount(d, 'words')
  await relinkSentences(lang)
  return id
}

// ───────────────────────────── Câu (Inbox) ─────────────────────────────

/** Đưa một câu vào Inbox (chờ duyệt, chưa vào lịch ôn). */
export async function addInboxSentence(text: string, language: Language, source?: SentenceSource): Promise<string> {
  const now = new Date()
  await ensureDeck(userSentenceDeck(language), language, 'sentences')
  const id = uid(`us-${language}`)
  await db.sentences.put({
    id,
    language,
    text,
    ...(language === 'zh' ? { pinyin: await toPinyin(text) } : {}),
    translationVi: '',
    keywords: [],
    keywordIds: [],
    ...(source ? { source } : {}),
    deckId: userSentenceDeck(language),
    status: 'inbox',
    origin: 'user',
    ...NEW_STUDY_STATE,
    createdAt: now,
    updatedAt: now,
  })
  await refreshCount(userSentenceDeck(language), 'sentences')
  return id
}

export interface SentenceEdits {
  text: string
  translationVi: string
  usageNote?: string
  register?: Register
  source?: SentenceSource
  mnemonic?: string
  /** Từ khóa người dùng chọn (văn bản trong câu) */
  keywords: string[]
}

/** Từ đã có trong kho, kể cả dạng gốc của từ tiếng Anh (went → go). */
export async function findExistingWordOrLemma(language: Language, text: string): Promise<WordCard | undefined> {
  let word = await findExistingWord(language, text)
  if (!word && language === 'en') {
    const { englishLemmaCandidates } = await import('@/lib/english')
    for (const lemma of englishLemmaCandidates(text)) if (!word) word = await findExistingWord(language, lemma)
  }
  return word
}

/**
 * Duyệt câu: lưu chỉnh sửa, gắn từ khóa; từ khóa chưa có trong kho thì tạo thẻ từ mới
 * (dùng `makeWord` để điền nghĩa từ từ điển / AI). Câu vào lịch ôn.
 */
export async function approveSentence(
  id: string,
  edits: SentenceEdits,
  makeWord: (keyword: string, language: Language) => Promise<WordDraft>,
): Promise<{ createdWords: string[] }> {
  const s = await db.sentences.get(id)
  if (!s) throw new Error('Không tìm thấy câu')
  const lang = s.language
  const now = new Date()
  const keywords: SentenceKeyword[] = []
  const createdWords: string[] = []
  for (const kwText of edits.keywords) {
    const span = findKeywordSpan(edits.text, kwText, lang)
    if (!span) continue
    const word = await findExistingWordOrLemma(lang, kwText)
    let wordId = word?.id
    if (!wordId) {
      wordId = await saveUserWord(await makeWord(kwText, lang), [])
      createdWords.push(kwText)
    }
    keywords.push({ text: edits.text.slice(span.start, span.end), ...span, wordId })
  }
  await db.sentences.update(id, {
    text: edits.text,
    ...(lang === 'zh' ? { pinyin: await toPinyin(edits.text) } : {}),
    translationVi: edits.translationVi,
    usageNote: edits.usageNote || undefined,
    register: edits.register ?? s.register,
    source: edits.source ?? s.source,
    mnemonic: edits.mnemonic || undefined,
    keywords,
    keywordIds: [...new Set(keywords.map((k) => k.wordId!))],
    status: 'active',
    updatedAt: now,
  })
  await relinkSentences(lang)
  return { createdWords }
}

export async function deleteSentence(id: string) {
  const s = await db.sentences.get(id)
  await db.sentences.delete(id)
  if (s) await refreshCount(s.deckId, 'sentences')
}

/** Từ trong kho xuất hiện trong câu — để tô sẵn khi duyệt. */
export async function knownWordsIn(text: string, language: Language): Promise<{ text: string; wordId: string; start: number; end: number }[]> {
  const words = await db.words.where('language').equals(language).toArray()
  const out: { text: string; wordId: string; start: number; end: number }[] = []
  for (const w of words.sort((a, b) => b.word.length - a.word.length)) {
    if (language === 'zh' && w.word.length < 2 && !text.includes(w.word)) continue
    const span = findKeywordSpan(text, w.word, language)
    if (span && !out.some((o) => span.start < o.end && span.end > o.start)) out.push({ text: text.slice(span.start, span.end), wordId: w.id, ...span })
  }
  return out.sort((a, b) => a.start - b.start)
}

// ───────────────────────────── Tatoeba offline ─────────────────────────────

const tatoebaCache = new Map<Language, Promise<SentenceIndex>>()
export function loadTatoebaIndex(language: Language, isDictionaryWord?: (t: string) => boolean): Promise<SentenceIndex> {
  let p = tatoebaCache.get(language)
  if (!p) {
    p = fetch(`${import.meta.env.BASE_URL}data/tatoeba/${language}.json`)
      .then((r) => {
        if (!r.ok) throw new Error('Không tải được kho câu Tatoeba')
        return r.json()
      })
      .then((list) => buildSentenceIndex(language, list, isDictionaryWord))
    p.catch(() => tatoebaCache.delete(language))
    tatoebaCache.set(language, p)
  }
  return p
}
