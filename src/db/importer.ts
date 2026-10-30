/** Tải bộ dữ liệu từ public/data và ghi vào IndexedDB. */
import type { Language, WordEntry } from '@/lib/data-schema'
import { englishLemmaCandidates } from '@/lib/english'
import { db as defaultDb, type VocaDB } from './db'
import {
  SituationFileSchema,
  buildSituationCards,
  buildWordCard,
  linkKeywords,
  situationDeckId,
  type LinkableWord,
} from './cards'
import type { Deck } from './types'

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
  for (let i = 0; i < entries.length; i += CHUNK) {
    const chunk = entries.slice(i, i + CHUNK)
    await db.transaction('rw', db.words, async () => {
      const existing = await db.words.bulkGet(chunk.map((e) => e.id))
      await db.words.bulkPut(chunk.map((e, j) => buildWordCard(e, deckId, existing[j], now)))
    })
    opts.onProgress?.(Math.min(1, (i + CHUNK) / entries.length))
  }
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
        const { ladderLevel, correctStreak, srs, due, knownAt, suspended, image, mnemonic, createdAt } = old
        return { ...s, ladderLevel, correctStreak, srs, due, knownAt, suspended, image, mnemonic, createdAt }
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
  await db.decks.update(deckId, { enabled })
}
