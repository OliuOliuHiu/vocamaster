/**
 * Bộ máy đồng bộ: giữ DB chính (vocamaster) và bảng `items` của DB đồng bộ (Dexie Cloud lo phần gửi/nhận
 * với server) khớp nhau.
 *
 * Mỗi mục (một thẻ, một lượt ôn, một mục cài đặt…) có 3 bản:
 *   L — dữ liệu cá nhân trên máy này (DB chính),
 *   R — bản trong `items` (đã/sẽ khớp với server),
 *   B — bản lúc hai bên khớp nhau lần cuối (bảng syncSeen của DB chính).
 * So L với B biết máy này đã sửa gì, so R với B biết máy khác đã sửa gì. Sửa khác trường thì gộp được cả hai;
 * cùng một trường thì máy này thắng lúc gửi, rồi Dexie Cloud xử lý theo thời điểm ghi giữa các máy.
 *
 * Khi chưa có B (đăng nhập lần đầu trên máy này): chỉ một bên có thì lấy bên đó; cả hai cùng có thì
 * lấy bên được học/sửa gần đây hơn, riêng nội dung người dùng tự sửa trên thẻ thì giữ của cả hai (xem keepEdits).
 */
import type { Table } from 'dexie'
import type { VocaDB } from '@/db/db'
import type { SyncSeen } from '@/db/types'
import { onLocalChange, type SyncKind } from './capture'
import { ADAPTERS, KIND_ORDER, keepEdits, same, type KindAdapter, type Personal } from './kinds'

/** Một dòng trong bảng đồng bộ */
export interface SyncItem {
  /** '<userId>|<loại>|<khóa>' — có userId để không trùng khóa giữa các tài khoản trên server */
  id: string
  kind: SyncKind
  key: string
  /** Lần ghi gần nhất (ms) — đổi là biết có thay đổi từ máy khác */
  t: number
  p: Personal
}

type Dirty = Map<SyncKind, Set<string>>

/** Thời điểm học/sửa gần nhất của một mục, để chọn bên mới hơn khi gộp lần đầu */
function lastTouched(p: Personal): number {
  const times = [p.updatedAt, p.knownAt, (p.srs as { last_review?: unknown } | null | undefined)?.last_review]
    .map((v) => (v instanceof Date ? v.getTime() : typeof v === 'string' ? Date.parse(v) : NaN))
    .filter((n) => !Number.isNaN(n))
  return times.length ? Math.max(...times) : 0
}

function diff(base: Personal, next: Personal): Personal {
  const changes: Personal = {}
  for (const k of new Set([...Object.keys(base), ...Object.keys(next)])) if (!same(base[k], next[k])) changes[k] = next[k]
  return changes
}

export class SyncEngine {
  private dirty: Dirty = new Map()
  private timer: ReturnType<typeof setTimeout> | undefined
  private chain: Promise<unknown> = Promise.resolve()
  private stopListening: (() => void) | undefined
  /** Chỉ gửi thay đổi sau khi đã khớp đầy đủ lần đầu */
  private ready = false
  private stopped = false
  private retryTimer: ReturnType<typeof setTimeout> | undefined
  private retries = 0
  /**
   * Mục máy này đã sửa từ lúc mở app. Máy khác sửa trường khác và gửi trước thì server gộp lại nhưng giữ `t` của
   * máy này, nên `t` không cho biết có thay đổi: `pull` luôn xem lại các mục này.
   */
  private sent: Dirty = new Map()

  constructor(
    private db: VocaDB,
    private items: Table<SyncItem, string>,
    private userId: string,
    private opts: { debounceMs?: number; retryMs?: number; now?: () => number; onError?: (e: unknown) => void } = {},
  ) {}

  private rowId = (kind: SyncKind, key: string) => `${this.userId}|${kind}|${key}`
  private seenId = (kind: SyncKind, key: string) => `${kind}:${key}`
  private now = () => (this.opts.now ?? Date.now)()

  /** Bắt đầu nghe thay đổi trên máy này (gửi đi sau mỗi lần ghi, gom trong debounceMs) */
  listen() {
    this.stopListening ??= onLocalChange((kind, keys, dbName) => dbName === this.db.name && this.markDirty(kind, keys))
  }

  stop() {
    this.stopListening?.()
    this.stopListening = undefined
    this.ready = false
    this.stopped = true
    clearTimeout(this.timer)
    clearTimeout(this.retryTimer)
  }

  /** Gửi ngay, không đợi gom (vd. app sắp bị ẩn, điện thoại có thể dừng app trước khi hết thời gian gom) */
  flushNow() {
    if (!this.ready || !this.dirty.size) return
    clearTimeout(this.timer)
    void this.flush().catch(() => {}) // lỗi đã báo qua onError
  }

  private remember(map: Dirty, kind: SyncKind, keys: string[]) {
    const set = map.get(kind) ?? new Set()
    for (const k of keys) set.add(k)
    map.set(kind, set)
  }

  markDirty(kind: SyncKind, keys: string[]) {
    this.remember(this.dirty, kind, keys)
    if (!this.ready) return
    clearTimeout(this.timer)
    this.timer = setTimeout(() => this.flushNow(), this.opts.debounceMs ?? 400)
  }

  /** Xếp hàng: mọi lần khớp chạy lần lượt, không chồng lên nhau */
  private enqueue<T>(fn: () => Promise<T>): Promise<T> {
    const run = this.chain.then(fn)
    this.chain = run.catch((e) => this.opts.onError?.(e))
    return run
  }

  /** Gửi các thay đổi đang chờ trên máy này */
  flush(): Promise<void> {
    return this.enqueue(async () => {
      const batch = this.dirty
      this.dirty = new Map()
      for (const kind of KIND_ORDER) {
        const keys = batch.get(kind)
        if (!keys?.size) continue
        await this.reconcile(kind, keys.has('*') ? '*' : [...keys])
      }
      if (this.failure === undefined) this.retries = 0
      this.throwFailure()
    })
  }

  /** Khớp toàn bộ (lần đầu đăng nhập trên máy này, hoặc khi mở app) rồi bắt đầu gửi thay đổi */
  fullSync(): Promise<void> {
    return this.enqueue(async () => {
      this.dirty = new Map()
      for (const kind of KIND_ORDER) await this.reconcile(kind, '*')
      if (this.stopped) return
      this.ready = true
      // Thay đổi ghi trong lúc đang khớp: gửi ngay sau đó
      if (this.dirty.size) this.timer = setTimeout(() => this.flushNow(), 0)
      this.throwFailure()
    })
  }

  /** Nhận thay đổi từ máy khác: chỉ xem các mục có `t` khác lần khớp trước, hoặc vừa bị xóa */
  pull(): Promise<void> {
    return this.enqueue(async () => {
      const [ts, ids] = await this.items.db.transaction('r', this.items, () =>
        Promise.all([this.items.orderBy('t').keys(), this.items.orderBy('t').primaryKeys()]),
      )
      const [seenTs, seenIds] = await this.db.transaction('r', this.db.syncSeen, () =>
        Promise.all([this.db.syncSeen.orderBy('t').keys(), this.db.syncSeen.orderBy('t').primaryKeys()]),
      )
      const seenT = new Map(seenIds.map((id, i) => [id as string, seenTs[i] as number]))
      const changed = new Map<SyncKind, string[]>()
      const present = new Set<string>()
      const prefix = `${this.userId}|`
      ids.forEach((rid, i) => {
        const id = rid as string
        if (!id.startsWith(prefix)) return
        const rest = id.slice(prefix.length)
        const kind = rest.slice(0, 1) as SyncKind
        const key = rest.slice(2)
        const sid = this.seenId(kind, key)
        present.add(sid)
        if (seenT.get(sid) !== ts[i]) changed.set(kind, [...(changed.get(kind) ?? []), key])
      })
      for (const sid of seenT.keys()) {
        if (present.has(sid)) continue
        const kind = sid.slice(0, 1) as SyncKind
        changed.set(kind, [...(changed.get(kind) ?? []), sid.slice(2)])
      }
      for (const kind of KIND_ORDER) {
        const keys = [...new Set([...(changed.get(kind) ?? []), ...(this.sent.get(kind) ?? [])])]
        if (keys.length) await this.reconcile(kind, keys)
      }
      this.throwFailure()
    })
  }

  /** Mọi khóa liên quan tới một loại: trên máy này, trong bản đồng bộ, và đã từng khớp */
  private async allKeys(kind: SyncKind): Promise<string[]> {
    const local = await ADAPTERS[kind].localKeys(this.db)
    const rowPrefix = `${this.userId}|${kind}|`
    const rows = (await this.items.where('id').startsWith(rowPrefix).primaryKeys()) as string[]
    const seen = (await this.db.syncSeen.where('id').startsWith(`${kind}:`).primaryKeys()) as string[]
    return [...new Set([...local, ...rows.map((r) => r.slice(rowPrefix.length)), ...seen.map((s) => s.slice(2))])]
  }

  /**
   * Khớp một loại dữ liệu. Lỗi ở một loại (vd. ảnh không ghi được) không chặn các loại sau:
   * ghi lại lỗi đầu tiên, khớp tiếp, rồi báo lỗi khi khớp xong (xem `throwFailure`). Mục bị lỗi được giữ lại
   * trong `dirty` để thử lại. '*' = mọi mục của loại này.
   */
  private async reconcile(kind: SyncKind, which: string[] | '*') {
    const CHUNK = 500
    let keys: string[]
    try {
      keys = which === '*' ? await this.allKeys(kind) : which
    } catch (e) {
      this.failure ??= e
      this.remember(this.dirty, kind, ['*'])
      return
    }
    for (let i = 0; i < keys.length; i += CHUNK) {
      const chunk = keys.slice(i, i + CHUNK)
      try {
        await this.reconcileChunk(ADAPTERS[kind], chunk)
      } catch (e) {
        this.failure ??= e
        this.remember(this.dirty, kind, chunk)
      }
    }
  }

  private failure: unknown
  private throwFailure() {
    const e = this.failure
    this.failure = undefined
    if (e === undefined) return
    this.scheduleRetry()
    throw e
  }

  /** Thử lại các mục bị lỗi: 5 giây, 10 giây, 20 giây… tối đa 5 phút một lần */
  private scheduleRetry() {
    if (this.stopped) return
    clearTimeout(this.retryTimer)
    const wait = Math.min((this.opts.retryMs ?? 5_000) * 2 ** this.retries++, 300_000)
    this.retryTimer = setTimeout(() => this.flushNow(), wait)
  }

  private async reconcileChunk(adapter: KindAdapter, keys: string[]) {
    const { kind } = adapter
    const [locals, rows, seens] = await Promise.all([
      adapter.readLocal(this.db, keys),
      this.items.bulkGet(keys.map((k) => this.rowId(kind, k))),
      this.db.syncSeen.bulkGet(keys.map((k) => this.seenId(kind, k))),
    ])
    const t = this.now()
    const rowPuts: SyncItem[] = []
    const rowUpdates: { key: string; changes: Record<string, unknown> }[] = []
    const rowDeletes: string[] = []
    const applies: { key: string; p: Personal | null; agreed: Personal | null }[] = []
    const seenPuts: SyncSeen[] = []
    const seenDeletes: string[] = []

    const putRow = (key: string, p: Personal) => rowPuts.push({ id: this.rowId(kind, key), kind, key, t, p })
    const agree = (key: string, p: Personal | null, rowT: number) =>
      p ? seenPuts.push({ id: this.seenId(kind, key), t: rowT, base: adapter.immutable ? {} : p }) : seenDeletes.push(this.seenId(kind, key))

    keys.forEach((key, i) => {
      const L = locals[i]
      const row = rows[i]
      const R = row?.p ?? null
      const seen = seens[i]

      if (!seen) {
        // Chưa từng khớp mục này trên máy này
        if (!L && !R) return
        if (!R) {
          putRow(key, L!)
          agree(key, L, t)
        } else if (!L) applies.push({ key, p: R, agreed: R })
        else if (adapter.immutable || same(L, R)) agree(key, R, row!.t)
        else {
          const merged = lastTouched(L) > lastTouched(R) ? keepEdits(L, R) : keepEdits(R, L)
          const send = !same(merged, R)
          if (send) putRow(key, merged)
          if (same(merged, L)) agree(key, merged, send ? t : row!.t)
          else applies.push({ key, p: merged, agreed: merged })
        }
        return
      }

      const B = seen.base
      if (!L && !R) return void seenDeletes.push(this.seenId(kind, key))
      if (!L) {
        // Đã xóa / đưa về như mới trên máy này
        rowDeletes.push(this.rowId(kind, key))
        seenDeletes.push(this.seenId(kind, key))
        return
      }
      if (!R) {
        // Máy khác đã xóa / đưa về như mới
        applies.push({ key, p: null, agreed: null })
        return
      }
      if (adapter.immutable) {
        if (seen.t !== row!.t) agree(key, R, row!.t)
        return
      }
      const mine = diff(B ?? {}, L)
      const theirs = diff(B ?? {}, R)
      const merged: Personal = { ...R, ...mine }
      for (const [k, v] of Object.entries(mine)) if (v === undefined) delete merged[k]
      if (Object.keys(mine).length) {
        const changes: Record<string, unknown> = { t }
        for (const [k, v] of Object.entries(mine)) changes[`p.${k}`] = v
        rowUpdates.push({ key: this.rowId(kind, key), changes })
      }
      if (Object.keys(theirs).length && !same(merged, L)) applies.push({ key, p: merged, agreed: merged })
      else if (Object.keys(mine).length) agree(key, merged, t)
      else if (seen.t !== row!.t || !same(B, R)) agree(key, R, row!.t)
    })

    if (rowPuts.length) {
      const prepare = adapter.toRemote
      await this.items.bulkPut(prepare ? await Promise.all(rowPuts.map(async (r) => ({ ...r, p: await prepare(r.p) }))) : rowPuts)
    }
    if (rowUpdates.length) {
      await this.items.bulkUpdate(rowUpdates)
      const prefix = this.rowId(kind, '').length
      this.remember(this.sent, kind, rowUpdates.map((u) => u.key.slice(prefix)))
    }
    if (rowDeletes.length) await this.items.bulkDelete(rowDeletes)

    if (applies.length) {
      const done = await adapter.applyLocal(
        this.db,
        applies.map(({ key, p }) => ({ key, p })),
      )
      applies.forEach((a, i) => {
        if (!done[i]) return // chưa ghi được (vd. chưa tải bộ có sẵn): để lần sau thử lại
        const id = this.rowId(kind, a.key)
        const rowT = rowUpdates.some((u) => u.key === id) || rowPuts.some((r) => r.id === id) ? t : (rows[keys.indexOf(a.key)]?.t ?? t)
        agree(a.key, a.agreed, rowT)
      })
    }
    if (seenPuts.length) await this.db.syncSeen.bulkPut(seenPuts)
    if (seenDeletes.length) await this.db.syncSeen.bulkDelete(seenDeletes)
  }
}
