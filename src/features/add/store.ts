/** Ghi IndexedDB cho "Thêm từ của tôi" và "Bắt câu". */
import { db } from '@/db/db'
import { NEW_STUDY_STATE } from '@/db/cards'
import { relinkSentences } from '@/db/importer'
import type { ImageRef, Language, Register, SentenceKeyword, SentenceSource, WordCard } from '@/db/types'
import type { Level } from '@/lib/data-schema'
import { findKeywordSpan } from '@/lib/keywords'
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
    title: `${kind === 'words' ? 'Từ' : 'Câu'} của tôi (${language === 'en' ? 'tiếng Anh' : 'tiếng Trung'})`,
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
}

/**
 * Lưu từ của người dùng + câu ví dụ đã chọn (thành thẻ câu liên kết với từ).
 * Từ vào FSRS ở bậc 0 (thẻ mới); câu vào kho câu.
 */
export async function saveUserWord(draft: WordDraft, examples: ExampleOption[], opts: { inbox?: boolean; existingId?: string } = {}): Promise<string> {
  const now = new Date()
  const lang = draft.language
  await ensureDeck(userWordDeck(lang), lang, 'words')
  const id = opts.existingId ?? draft.builtinId ?? uid(`u-${lang}`)
  const previous = await db.words.get(id)
  const card: WordCard = {
    ...(previous ?? { ...NEW_STUDY_STATE, tags: [], mastery: { meaning: false, typed: false, spoken: false }, createdAt: now }),
    id,
    language: lang,
    word: draft.word.trim(),
    level: draft.level ?? previous?.level ?? (lang === 'en' ? 'B1' : 'HSK3'),
    pos: draft.pos,
    meaningEn: draft.meaningEn,
    ...(draft.meaningVi.trim() ? { meaningVi: draft.meaningVi.trim(), meaningViSource: 'user' as const } : {}),
    ...(draft.pinyin ? { pinyin: draft.pinyin } : {}),
    ...(draft.ipa ? { ipa: draft.ipa } : {}),
    ...(draft.hanViet ? { hanViet: draft.hanViet } : {}),
    ...(draft.usageNote ? { usageNote: draft.usageNote } : {}),
    ...(draft.emoji ? { emoji: draft.emoji } : {}),
    ...(draft.image ? { image: draft.image } : {}),
    ...(draft.mnemonic ? { mnemonic: draft.mnemonic } : {}),
    isAbstract: draft.isAbstract,
    examples: examples.map((e) => ({
      text: e.text,
      vi: e.vi,
      ...(e.en ? { en: e.en } : {}),
      ...(e.pinyin ? { pinyin: e.pinyin } : {}),
      source: e.source,
      ...(e.tatoebaId ? { tatoebaId: e.tatoebaId } : {}),
    })),
    enriched: draft.enriched ?? previous?.enriched ?? false,
    flagged: false,
    flags: [],
    origin: previous?.origin ?? 'user',
    deckId: previous?.deckId ?? userWordDeck(lang),
    inbox: opts.inbox ?? false,
    updatedAt: now,
  }
  if (!opts.inbox && !card.inbox) delete card.inbox
  await db.words.put(card)

  // Câu đã chọn → kho câu (câu có sẵn thì chỉ thêm liên kết)
  if (examples.length) await ensureDeck(userSentenceDeck(lang), lang, 'sentences')
  for (const ex of examples) {
    if (ex.sentenceId) {
      const s = await db.sentences.get(ex.sentenceId)
      if (s && !s.keywordIds.includes(id)) {
        const span = findKeywordSpan(s.text, card.word, lang)
        const keywords = span ? [...s.keywords.filter((k) => k.end <= span.start || k.start >= span.end), { text: s.text.slice(span.start, span.end), ...span, wordId: id }] : s.keywords
        await db.sentences.update(s.id, { keywords, keywordIds: [...s.keywordIds, id], updatedAt: now })
      }
      continue
    }
    const span = findKeywordSpan(ex.text, card.word, lang)
    await db.sentences.put({
      id: uid(`us-${lang}`),
      language: lang,
      text: ex.text,
      ...(lang === 'zh' ? { pinyin: ex.pinyin ?? (await toPinyin(ex.text)) } : {}),
      translationVi: ex.vi || (ex.en ? `🇬🇧 ${ex.en}` : ''),
      keywords: span ? [{ text: ex.text.slice(span.start, span.end), ...span, wordId: id }] : [],
      keywordIds: [id],
      source: ex.tatoebaId
        ? { kind: 'url', title: 'Tatoeba', url: `https://tatoeba.org/sentences/show/${ex.tatoebaId}` }
        : { kind: 'other', title: ex.source === 'ai' ? 'AI tạo' : 'Câu ví dụ' },
      level: card.level,
      deckId: userSentenceDeck(lang),
      status: 'active',
      origin: 'user',
      ...NEW_STUDY_STATE,
      createdAt: now,
      updatedAt: now,
    })
  }
  await refreshCount(userWordDeck(lang), 'words')
  if (examples.length) await refreshCount(userSentenceDeck(lang), 'sentences')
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
    let word = await findExistingWord(lang, kwText)
    if (!word && lang === 'en') {
      const { englishLemmaCandidates } = await import('@/lib/english')
      for (const lemma of englishLemmaCandidates(kwText)) if (!word) word = await findExistingWord(lang, lemma)
    }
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
