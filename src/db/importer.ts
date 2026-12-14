/** Tải bộ dữ liệu từ public/data và ghi vào IndexedDB. */
import type { Language, WordEntry } from '@/lib/data-schema'
import { englishLemmaCandidates } from '@/lib/english'
import { rememberLanguage } from '@/lib/lastLanguage'
import { db as defaultDb, type VocaDB } from './db'
import {
  SENTENCE_PERSONAL_FIELDS,
  SituationFileSchema,
  buildSituationCards,
  buildWordCard,
  companionContent,
  linkKeywords,
  situationDeckId,
  type LinkableWord,
} from './cards'
import type { Deck, SentenceCard, WordCard } from './types'
import { easiest, isComprehensible } from '@/features/study/comprehensible'

export interface ManifestDeck {
  file: string
  language: Language
  level: string
  count: number
  enriched: number
  /** Số mục có nghĩa tiếng Việt (AI hoặc từ điển CVDICT) */
  meaningVi?: number
}
export interface Manifest {
  generatedAt: string
  decks: ManifestDeck[]
}

export type Fetcher = (path: string) => Promise<unknown>

const BASE = `${import.meta.env?.BASE_URL ?? '/'}data/`

export const defaultFetcher: Fetcher = async (path) => {
  const res = await fetch(BASE + path)
  if (!res.ok) throw new Error(`Không tải được ${path} (HTTP ${res.status}). Kiểm tra kết nối mạng.`)
  return res.json()
}

export function wordDeckId(d: Pick<ManifestDeck, 'language' | 'level'>) {
  return `${d.language}-${d.level}`
}

export function deckTitle(d: Pick<ManifestDeck, 'language' | 'level'>) {
  if (d.language === 'en') return `Tiếng Anh ${d.level}`
  if (d.level === 'extra') return 'HSK 2.0 bổ sung (ngoài HSK 3.0 cấp 1–4)'
  return d.level.replace('HSK', 'HSK ')
}

export async function loadManifest(fetcher: Fetcher = defaultFetcher): Promise<Manifest> {
  return (await fetcher('manifest.json')) as Manifest
}

const CHUNK = 500

/**
 * Import (hoặc cập nhật) một bộ từ. Giữ tiến độ học của thẻ đã có.
 * onProgress(0..1) để hiện thanh tiến trình.
 */
export async function importWordDeck(
  meta: ManifestDeck,
  version: string,
  opts: { db?: VocaDB; fetcher?: Fetcher; onProgress?: (p: number) => void } = {},
): Promise<Deck> {
  const db = opts.db ?? defaultDb
  const entries = (await (opts.fetcher ?? defaultFetcher)(meta.file)) as WordEntry[]
  const deckId = wordDeckId(meta)
  const now = new Date()
  /** Từ đã có mà câu ví dụ thay đổi: (bản cũ, bản mới) để cập nhật thẻ câu đi kèm */
  const changed: [WordCard, WordCard][] = []
  for (let i = 0; i < entries.length; i += CHUNK) {
    const chunk = entries.slice(i, i + CHUNK)
    await db.transaction('rw', db.words, async () => {
      const existing = await db.words.bulkGet(chunk.map((e) => e.id))
      const built = chunk.map((e, j) => buildWordCard(e, deckId, existing[j], now))
      built.forEach((w, j) => {
        const old = existing[j]
        if (old && JSON.stringify(old.examples) !== JSON.stringify(w.examples)) changed.push([old, w])
      })
      await db.words.bulkPut(built)
    })
    opts.onProgress?.(Math.min(1, (i + CHUNK) / entries.length))
  }
  await refreshCompanions(changed, db, now)
  const deck: Deck = {
    id: deckId,
    language: meta.language,
    kind: 'words',
    source: 'builtin',
    title: deckTitle(meta),
    level: meta.level,
    file: meta.file,
    enabled: true,
    version,
    importedAt: now,
    count: entries.length,
  }
  await db.decks.put(deck)
  await relinkSentences(meta.language, db)
  return deck
}

/** Import bộ câu tình huống + hội thoại mini. Giữ tiến độ học của câu đã có. */
export async function importSituations(
  language: Language,
  opts: { db?: VocaDB; fetcher?: Fetcher; toPinyin?: (t: string) => string } = {},
): Promise<Deck> {
  const db = opts.db ?? defaultDb
  const file = SituationFileSchema.parse(await (opts.fetcher ?? defaultFetcher)(`situations/${language}.json`))
  let toPinyin = opts.toPinyin
  if (!toPinyin && language === 'zh') {
    const { pinyin } = await import('pinyin-pro')
    toPinyin = (t) => pinyin(t, { nonZh: 'consecutive' }).replace(/\s+([，。？！、；：,.?!;:…])/g, '$1')
  }
  const now = new Date()
  const { sentences, dialogues } = buildSituationCards(file, now, toPinyin)
  await db.transaction('rw', db.sentences, db.dialogues, db.decks, async () => {
    const existing = await db.sentences.bulkGet(sentences.map((s) => s.id))
    await db.sentences.bulkPut(
      sentences.map((s, i) => {
        const old = existing[i]
        if (!old) return s
        // Giữ trạng thái học, dấu ghim, ảnh, mẹo nhớ và mọi trường người dùng đã tự sửa
        const kept: Record<string, unknown> = {}
        for (const f of [...SENTENCE_PERSONAL_FIELDS, ...(old.userEdited ?? [])]) if ((old as unknown as Record<string, unknown>)[f] !== undefined) kept[f] = (old as unknown as Record<string, unknown>)[f]
        return { ...s, ...kept } as SentenceCard
      }),
    )
    await db.dialogues.bulkPut(dialogues)
    await db.decks.put({
      id: situationDeckId(language),
      language,
      kind: 'sentences',
      source: 'builtin',
      title: language === 'en' ? 'Câu tình huống tiếng Anh' : 'Câu tình huống tiếng Trung',
      enabled: true,
      importedAt: now,
      count: sentences.length,
    })
  })
  await relinkSentences(language, db)
  return (await db.decks.get(situationDeckId(language)))!
}

/**
 * Thẻ câu tự sinh đi kèm từ (x-<id từ>) theo câu ví dụ mới của từ.
 *
 * Chỉ đụng tới thẻ chắc chắn do app sinh và người dùng chưa sửa: thuộc bộ examples-<ngôn ngữ>,
 * không có userEdited, và nội dung còn đúng câu nguồn (theo generatedFrom; thẻ tạo trước khi có
 * generatedFrom thì phải trùng cả chữ lẫn bản dịch với một câu ví dụ cũ của từ).
 *  - Câu nguồn vẫn còn: chỉ đồng bộ bản dịch, pinyin, nguồn, từ khóa; giữ nguyên tiến độ.
 *  - Câu nguồn bị thay: đổi sang câu mới; câu khác hẳn nên học lại từ bậc Làm quen, đến hạn ngay,
 *    bỏ "đã biết"; giữ lịch FSRS (độ ổn định), lịch sử ôn, ghim, tạm ngưng. Ghi contentChangedAt.
 *  - Từ không còn câu ví dụ: giữ nguyên thẻ (không thay bằng nội dung rỗng).
 * Không tạo thẻ mới cho từ chưa từng có thẻ đi kèm.
 */
export async function refreshCompanions(changed: readonly [WordCard, WordCard][], db: VocaDB = defaultDb, now = new Date()): Promise<number> {
  if (!changed.length) return 0
  const cards = await db.sentences.bulkGet(changed.map(([, w]) => `x-${w.id}`))
  const known = new Map<string, Set<string>>()
  const knownOf = async (lang: Language) => {
    if (!known.has(lang)) known.set(lang, new Set((await db.words.where('language').equals(lang).filter((w) => !!w.srs || !!w.knownAt).toArray()).map((w) => w.word)))
    return known.get(lang)!
  }
  const updates: SentenceCard[] = []
  for (let i = 0; i < changed.length; i++) {
    const [old, w] = changed[i]
    const s = cards[i]
    if (!s || s.origin !== 'builtin' || s.deckId !== `examples-${w.language}` || !s.keywordIds.includes(w.id) || s.userEdited?.length) continue
    const viOf = (e: WordCard['examples'][number]) => e.vi || (e.en ? `🇬🇧 ${e.en}` : '')
    const sourceText = s.generatedFrom
      ? s.generatedFrom.wordId === w.id && s.generatedFrom.text === s.text ? s.text : undefined
      : old.examples.find((e) => e.text === s.text && viOf(e) === s.translationVi)?.text
    if (sourceText === undefined) continue // không chắc thẻ còn nguyên bản app sinh ra: không ghi đè
    const candidates = w.examples.filter((e) => e.text.trim())
    let target = candidates.find((e) => e.text === sourceText)
    if (!target) {
      if (!candidates.length) continue
      const set = w.language === 'zh' ? await knownOf('zh') : undefined
      const readable = set ? candidates.filter((e) => isComprehensible(e.text, 'zh', set, w.word)) : candidates
      target = set ? easiest(readable.length ? readable : candidates, 'zh', set, w.word) : (candidates.find((e) => e.vi) ?? candidates[0])
      if (!target) continue
    }
    const { pinyin, ...content } = companionContent(w, target)
    const next: SentenceCard = { ...s, ...content, ...(pinyin ? { pinyin } : {}) }
    if (!pinyin) delete next.pinyin
    if (target.text !== s.text) {
      Object.assign(next, { ladderLevel: 0, correctStreak: 0, contentChangedAt: now, ...(s.srs ? { srs: { ...s.srs, due: now }, due: now } : {}) })
      delete next.knownAt
    }
    const same = (a: SentenceCard, b: SentenceCard) => JSON.stringify({ ...a, updatedAt: 0 }) === JSON.stringify({ ...b, updatedAt: 0 })
    if (!same(next, s)) updates.push({ ...next, updatedAt: now })
  }
  if (updates.length) await db.sentences.bulkPut(updates)
  return updates.length
}

/** Liên kết lại từ khóa của mọi câu cùng ngôn ngữ với thẻ từ hiện có. */
export async function relinkSentences(language: Language, db: VocaDB = defaultDb): Promise<number> {
  const sentences = await db.sentences.where('language').equals(language).toArray()
  if (!sentences.length) return 0
  const texts = new Set<string>()
  for (const s of sentences) for (const k of s.keywords) texts.add(k.text)
  // Tra một lần các từ có thể khớp, gồm cả dạng gốc tiếng Anh
  const queries = [...texts].flatMap((t) => (language === 'en' ? englishLemmaCandidates(t) : [t]))
  const found = await db.words.where('word').anyOfIgnoreCase(queries).toArray()
  const byWord = new Map<string, LinkableWord[]>()
  for (const w of found) {
    if (w.language !== language) continue
    const k = w.word.toLowerCase()
    byWord.set(k, [...(byWord.get(k) ?? []), w])
  }
  const updated = sentences.flatMap((s) => {
    const next = linkKeywords(s, (t) => byWord.get(t.toLowerCase()) ?? [])
    return next ? [next] : []
  })
  if (updated.length) await db.sentences.bulkPut(updated)
  return updated.length
}

/** Bật/tắt bộ: tắt chỉ loại khỏi phiên học, không xóa tiến độ. */
export async function setDeckEnabled(deckId: string, enabled: boolean, db: VocaDB = defaultDb) {
  // Vừa bật bộ ngôn ngữ nào → Kho/Luyện mở ngôn ngữ đó trước
  const deck = enabled ? await db.decks.get(deckId) : undefined
  if (deck) rememberLanguage(deck.language)
  await db.decks.update(deckId, { enabled })
}
