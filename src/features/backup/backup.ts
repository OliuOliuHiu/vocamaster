/** Sao lưu / khôi phục toàn bộ dữ liệu (JSON, kèm ảnh) và nhập/xuất CSV. */
import { db } from '@/db/db'
import type { Language, SentenceCard, StoredImage, WordCard } from '@/db/types'
import { detectLanguage } from '@/lib/detectLanguage'
import { DEFAULT_SETTINGS, type AppSettings } from '@/lib/settings'
import { saveUserWord } from '@/features/add/store'
import { prefillWord } from '@/features/add/prefill'
import { parseDelimited, toAnkiTsv, type AnkiRow } from './csv'

export const BACKUP_FORMAT = 'vocamaster-backup'
export const BACKUP_VERSION = 1

interface BackupFile {
  format: typeof BACKUP_FORMAT
  version: number
  exportedAt: string
  tables: Record<string, unknown[]>
}

const TABLES = ['words', 'sentences', 'decks', 'reviews', 'dialogues', 'images', 'settings'] as const
/** Dòng settings không xuất/nhập (xem autoBackup.ts) */
// Phiên đang dở chỉ có nghĩa trên máy này, trong hôm nay
const LOCAL_ONLY_SETTINGS = new Set(['backup-dir', 'active-session'])

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader()
    r.onload = () => resolve(r.result as string)
    r.onerror = () => reject(r.error)
    r.readAsDataURL(blob)
  })
}

async function dataUrlToBlob(url: string): Promise<Blob> {
  return (await fetch(url)).blob()
}

/** Xuất toàn bộ IndexedDB. API key chỉ đi kèm khi người dùng chọn. */
export async function exportBackup(opts: { includeApiKeys: boolean }): Promise<Blob> {
  const tables: Record<string, unknown[]> = {}
  for (const t of TABLES) {
    const rows = (await db.table(t).toArray()) as unknown[]
    if (t === 'images') {
      tables[t] = await Promise.all((rows as StoredImage[]).map(async (img) => ({ ...img, blob: await blobToDataUrl(img.blob) })))
    } else if (t === 'settings') {
      // Bỏ dòng chỉ có nghĩa trên máy này (quyền thư mục sao lưu không chuyển sang máy khác được)
      const local = (rows as { key: string; value: AppSettings }[]).filter((r) => !LOCAL_ONLY_SETTINGS.has(r.key))
      tables[t] = opts.includeApiKeys ? local : local.map((r) => (r.key === 'app' ? { ...r, value: { ...r.value, apiKeys: {} } } : r))
    } else tables[t] = rows
  }
  const file: BackupFile = { format: BACKUP_FORMAT, version: BACKUP_VERSION, exportedAt: new Date().toISOString(), tables }
  return new Blob([JSON.stringify(file)], { type: 'application/json' })
}

// JSON không giữ kiểu Date → chuyển lại các trường ngày tháng
const DATE_KEYS = new Set(['due', 'last_review', 'knownAt', 'createdAt', 'updatedAt', 'importedAt', 'at'])
function reviveDates(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(reviveDates)
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {}
    for (const [k, v] of Object.entries(value)) out[k] = DATE_KEYS.has(k) && typeof v === 'string' ? new Date(v) : reviveDates(v)
    return out
  }
  return value
}

export function validateBackup(json: unknown): BackupFile {
  const f = json as Partial<BackupFile>
  if (!f || f.format !== BACKUP_FORMAT || typeof f.tables !== 'object') throw new Error('File này không phải bản sao lưu VocaMaster.')
  if ((f.version ?? 0) > BACKUP_VERSION) throw new Error('Bản sao lưu được tạo bởi phiên bản app mới hơn. Hãy cập nhật app.')
  return f as BackupFile
}

/** Khôi phục: merge = gộp (bản sao lưu ghi đè thẻ trùng id), replace = xóa sạch rồi nhập. */
export async function importBackup(file: File, mode: 'merge' | 'replace'): Promise<Record<string, number>> {
  const backup = validateBackup(JSON.parse(await file.text()))
  const counts: Record<string, number> = {}
  const prepared: Record<string, unknown[]> = {}
  for (const t of TABLES) {
    let rows = reviveDates(backup.tables[t] ?? []) as unknown[]
    if (t === 'images') rows = await Promise.all((rows as (StoredImage & { blob: string })[]).map(async (r) => ({ ...r, blob: await dataUrlToBlob(r.blob) })))
    if (t === 'settings') rows = (rows as { key: string }[]).filter((r) => !LOCAL_ONLY_SETTINGS.has(r.key))
    if (t === 'settings' && mode === 'merge') {
      // Giữ API key hiện có nếu bản sao lưu không có
      const current = (await db.settings.get('app'))?.value as AppSettings | undefined
      rows = (rows as { key: string; value: AppSettings }[]).map((r) =>
        r.key === 'app' ? { ...r, value: { ...DEFAULT_SETTINGS, ...r.value, apiKeys: { ...current?.apiKeys, ...r.value.apiKeys } } } : r,
      )
    }
    prepared[t] = rows
    counts[t] = rows.length
  }
  await db.transaction('rw', TABLES.map((t) => db.table(t)), async () => {
    for (const t of TABLES) {
      if (mode === 'replace') await db.table(t).clear()
      if (t === 'reviews' && mode === 'merge') {
        // id tự tăng khác nhau giữa các máy → thêm mới, bỏ id cũ; lượt đã có (cùng uid) thì bỏ qua
        const rows = (prepared[t] as { id?: number; uid?: string }[]).map(({ id: _id, ...r }) => r)
        const have = new Set((await db.reviews.where('uid').anyOf(rows.flatMap((r) => (r.uid ? [r.uid] : []))).keys()) as string[])
        await db.reviews.bulkAdd(rows.filter((r) => !r.uid || !have.has(r.uid)) as never)
      } else await db.table(t).bulkPut(prepared[t])
    }
  })
  return counts
}

// ───────────────────────────── CSV ─────────────────────────────

export async function exportAnki(what: 'words' | 'sentences', language: Language | 'all'): Promise<string> {
  const rows: AnkiRow[] = []
  if (what === 'words') {
    const words = (await db.words.toArray()).filter((w: WordCard) => language === 'all' || w.language === language)
    for (const w of words) {
      const ex = w.examples.find((e) => e.vi) ?? w.examples[0]
      rows.push({
        front: w.word,
        back: w.meaningVi ?? w.meaningEn.slice(0, 3).join('; '),
        reading: w.pinyin ?? w.ipa ?? '',
        example: ex?.text ?? '',
        exampleVi: ex?.vi ?? '',
        tags: ['VocaMaster', w.level, ...w.tags],
      })
    }
  } else {
    const sentences = (await db.sentences.toArray()).filter((s: SentenceCard) => s.status === 'active' && (language === 'all' || s.language === language))
    for (const s of sentences)
      rows.push({ front: s.text, back: s.translationVi, reading: s.pinyin ?? '', example: s.usageNote ?? '', exampleVi: s.source?.title ?? '', tags: ['VocaMaster', 'câu', ...(s.situation ? [s.situation] : [])] })
  }
  return toAnkiTsv(rows)
}

/**
 * Nhập danh sách từ từ CSV/TSV: cột 1 = từ, cột 2 = nghĩa tiếng Việt (tùy chọn),
 * cột 3 = câu ví dụ, cột 4 = nghĩa câu. Dòng tiêu đề (word/từ/front) tự bỏ qua.
 */
export async function importWordsCsv(text: string, onProgress?: (done: number, total: number) => void) {
  const rows = parseDelimited(text).filter((r, i) => !(i === 0 && /^(word|từ|front|term)$/i.test(r[0] ?? '')))
  let added = 0
  let skipped = 0
  for (let i = 0; i < rows.length; i++) {
    const [word, meaning, example, exampleVi] = rows[i]
    const lang = detectLanguage(word ?? '')
    if (!word || lang === 'unknown') {
      skipped++
      continue
    }
    const { draft } = await prefillWord(word, lang)
    if (meaning) draft.meaningVi = meaning
    await saveUserWord(draft, example ? [{ key: 'csv', text: example, vi: exampleVi ?? '', source: 'user' }] : [])
    added++
    onProgress?.(i + 1, rows.length)
  }
  return { added, skipped }
}
