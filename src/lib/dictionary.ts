/** Tra từ offline: tiếng Trung qua CVDICT (Việt) + CC-CEDICT (Anh); bộ từ có sẵn cho cả hai ngôn ngữ. */
import { appLevel, type Language, type WordEntry } from './data-schema'
import { numericToMarks } from './chinese'

type Row = [simplified: string, traditional: string, pinyinNumeric: string, defs: string]

export interface ChineseLookup {
  word: string
  traditional?: string
  pinyin: string
  meaningVi: string[]
  meaningEn: string[]
}

const BASE = `${import.meta.env?.BASE_URL ?? '/'}data/`
const cache = new Map<string, Promise<unknown>>()

function loadJson<T>(path: string): Promise<T> {
  let p = cache.get(path)
  if (!p) {
    p = fetch(BASE + path).then((r) => {
      if (!r.ok) throw new Error(`Không tải được từ điển (${path}). Kiểm tra kết nối mạng.`)
      return r.json()
    })
    p.catch(() => cache.delete(path))
    cache.set(path, p)
  }
  return p as Promise<T>
}

function index(rows: Row[]) {
  const map = new Map<string, Row[]>()
  for (const r of rows) {
    const list = map.get(r[0])
    if (list) list.push(r)
    else map.set(r[0], [r])
    if (r[1] && r[1] !== r[0]) {
      const t = map.get(r[1])
      if (t) t.push(r)
      else map.set(r[1], [r])
    }
  }
  return map
}

let zhIndex: Promise<{ vi: Map<string, Row[]>; en: Map<string, Row[]> }> | null = null

export function loadChineseDictionaries() {
  zhIndex ??= Promise.all([loadJson<Row[]>('zh/cvdict.json'), loadJson<Row[]>('zh/cedict.json')]).then(([vi, en]) => ({
    vi: index(vi),
    en: index(en),
  }))
  zhIndex.catch(() => (zhIndex = null))
  return zhIndex
}

const splitDefs = (d: string) => d.split('/').map((x) => x.trim()).filter((x) => x && !/^(see |variant of|old variant|xem |biến thể)/i.test(x))

/** Tra một từ tiếng Trung: gộp nghĩa Việt (CVDICT) và Anh (CEDICT) theo cùng âm đọc. */
export async function lookupChinese(word: string): Promise<ChineseLookup[]> {
  const { vi, en } = await loadChineseDictionaries()
  const byReading = new Map<string, ChineseLookup>()
  const add = (rows: Row[] | undefined, field: 'meaningVi' | 'meaningEn') => {
    for (const [simp, trad, py, defs] of rows ?? []) {
      const key = py.toLowerCase()
      const item = byReading.get(key) ?? { word: simp, ...(trad ? { traditional: trad } : {}), pinyin: numericToMarks(py), meaningVi: [], meaningEn: [] }
      item[field].push(...splitDefs(defs))
      byReading.set(key, item)
    }
  }
  add(vi.get(word), 'meaningVi')
  add(en.get(word), 'meaningEn')
  return [...byReading.values()]
}

const DECK_FILES: Record<Language, string[]> = {
  en: ['en/A2.json', 'en/B1.json', 'en/B2.json', 'en/C1.json'],
  zh: ['zh/hsk1.json', 'zh/hsk2.json', 'zh/hsk3.json', 'zh/hsk4.json', 'zh/hsk-extra.json'],
}

/** Tìm từ trong bộ dữ liệu đóng gói (kể cả bộ chưa bật). */
export async function findInBuiltinDecks(language: Language, word: string): Promise<WordEntry[]> {
  const lists = await Promise.all(DECK_FILES[language].map((f) => loadJson<WordEntry[]>(f).catch(() => [] as WordEntry[])))
  const q = word.trim().toLowerCase()
  return lists
    .flat()
    .filter((e) => e.word.toLowerCase() === q || e.variants?.some((v) => v.toLowerCase() === q))
    .map((e) => ({ ...e, level: appLevel(e) }))
}
