/**
 * Máy mới đăng nhập: tự tải các bộ có sẵn mà tài khoản đang dùng (bộ từ theo cấp, câu tình huống).
 * Nội dung các bộ này không nằm trên server đồng bộ — máy nào cũng tải từ public/data — nên phải tải
 * trước thì tiến độ học của tài khoản mới có thẻ để áp vào.
 */
import type { Table } from 'dexie'
import type { VocaDB } from '@/db/db'
import type { Language } from '@/db/types'
import { importSituations, importWordDeck, loadManifest, type Fetcher } from '@/db/importer'
import type { SyncItem } from './engine'
import { needsImport } from './kinds'

/** Bộ có sẵn tài khoản đang dùng mà máy này chưa có */
export async function missingBuiltinDecks(db: VocaDB, items: Table<SyncItem, string>, userId: string): Promise<SyncItem[]> {
  const rows = (await items.where('kind').equals('d').toArray()).filter((r) => r.id.startsWith(`${userId}|`) && needsImport(r.key, r.p))
  if (!rows.length) return []
  const have = await db.decks.bulkGet(rows.map((r) => r.key))
  return rows.filter((_, i) => !have[i])
}

/** Tải các bộ còn thiếu; onStep để hiện "Đang tải Tiếng Anh A2…". Trả số bộ đã tải. */
export async function restoreBuiltinDecks(
  db: VocaDB,
  rows: SyncItem[],
  opts: { fetcher?: Fetcher; onStep?: (title: string) => void } = {},
): Promise<number> {
  if (!rows.length) return 0
  const manifest = await loadManifest(opts.fetcher)
  let done = 0
  for (const r of rows) {
    const title = String(r.p.title ?? r.key)
    opts.onStep?.(title)
    if (r.p.file) {
      const meta = manifest.decks.find((d) => d.file === r.p.file)
      if (!meta) continue // bộ đã bỏ khỏi dữ liệu mới
      await importWordDeck(meta, manifest.generatedAt, { db, fetcher: opts.fetcher })
    } else {
      await importSituations(r.p.language as Language, { db, fetcher: opts.fetcher })
    }
    // Giữ trạng thái bật/tắt của tài khoản
    if (r.p.enabled === false) await db.decks.update(r.key, { enabled: false })
    done++
  }
  return done
}
