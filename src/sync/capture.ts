/**
 * Bắt mọi thay đổi trên các bảng dữ liệu học (middleware DBCore của Dexie) để lớp đồng bộ biết
 * dòng nào vừa đổi. Không đồng bộ gì ở đây: chỉ báo "bảng X, khóa Y vừa đổi" sau khi giao dịch ghi xong.
 *
 * Luôn được cài vào DB chính (kể cả khi không bật đồng bộ): khi không có ai lắng nghe thì gần như không tốn gì.
 * Riêng bảng reviews: mỗi lượt ôn được gắn một `uid` ngẫu nhiên khi tạo, để nhận ra cùng một lượt trên mọi thiết bị
 * (khóa `id` tự tăng của IndexedDB trùng nhau giữa các máy).
 */
import type { DBCore, DBCoreMutateRequest, DBCoreTable, DBCoreTransaction, Middleware } from 'dexie'

/** Loại dữ liệu đồng bộ: w từ, s câu, d bộ thẻ, r lượt ôn, i ảnh, g cài đặt */
export type SyncKind = 'w' | 's' | 'd' | 'r' | 'i' | 'g'

/** key = '*' nghĩa là cả bảng có thể đã đổi (xóa sạch bảng, xóa theo khoảng) */
export type ChangeListener = (kind: SyncKind, keys: string[], dbName: string) => void

const TABLE_KIND: Record<string, SyncKind> = { words: 'w', sentences: 's', decks: 'd', reviews: 'r', images: 'i', settings: 'g' }

const listeners = new Set<ChangeListener>()

export function onLocalChange(l: ChangeListener): () => void {
  listeners.add(l)
  return () => void listeners.delete(l)
}

export function newUid(): string {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`
}

function afterCommit(trans: DBCoreTransaction, fn: () => void) {
  const t = trans as unknown as Partial<IDBTransaction>
  if (typeof t.addEventListener === 'function') t.addEventListener('complete', fn)
  else queueMicrotask(fn)
}

function captureTable(table: DBCoreTable, kind: SyncKind, dbName: string): DBCoreTable {
  return {
    ...table,
    async mutate(req: DBCoreMutateRequest) {
      if (kind === 'r' && (req.type === 'add' || req.type === 'put')) {
        for (const v of req.values as { uid?: string }[]) if (v && !v.uid) v.uid = newUid()
      }
      // Lượt ôn bị xóa theo id tự tăng: đọc uid trước khi xóa
      let deletedUids: string[] | undefined
      if (kind === 'r' && req.type === 'delete' && listeners.size) {
        const rows = (await table.getMany({ trans: req.trans, keys: req.keys })) as ({ uid?: string } | undefined)[]
        deletedUids = rows.flatMap((r) => (r?.uid ? [r.uid] : []))
      }
      const res = await table.mutate(req)
      if (!listeners.size) return res
      let keys: string[]
      if (req.type === 'deleteRange') keys = ['*']
      else if (kind === 'r') keys = req.type === 'delete' ? (deletedUids ?? []) : (req.values as { uid: string }[]).map((v) => v.uid)
      else if (kind === 'g') keys = ['*']
      else if (req.type === 'delete') keys = req.keys.map(String)
      else keys = (req.keys ?? (req.values as { id?: unknown }[]).map((v) => v.id)).map(String)
      if (keys.length) afterCommit(req.trans, () => listeners.forEach((l) => l(kind, keys, dbName)))
      return res
    },
  }
}

export const captureMiddleware: Middleware<DBCore> = {
  stack: 'dbcore',
  name: 'vocamaster-sync-capture',
  create: (down) => ({
    ...down,
    table(name) {
      const table = down.table(name)
      const kind = TABLE_KIND[name]
      return kind ? captureTable(table, kind, down.schema.name) : table
    },
  }),
}
