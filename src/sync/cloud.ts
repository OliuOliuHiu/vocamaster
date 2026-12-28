/**
 * Kết nối Dexie Cloud: đăng nhập bằng email (mã OTP, giao diện của app — xem SyncDialogs.tsx),
 * DB đồng bộ riêng `vocamaster-sync` chỉ có bảng `items`, và bật/tắt bộ máy đồng bộ theo trạng thái đăng nhập.
 *
 * Chỉ được nạp khi có VITE_DEXIE_CLOUD_URL (xem config.ts), nên bản build không cấu hình đồng bộ không tải addon.
 */
import Dexie, { type Table } from 'dexie'
import dexieCloud, { type DXCUserInteraction } from 'dexie-cloud-addon'
import { db } from '@/db/db'
import { coalesce } from './coalesce'
import { SYNC_URL } from './config'
import { SyncEngine, type SyncItem } from './engine'
import { missingBuiltinDecks, restoreBuiltinDecks } from './restore'

class SyncDB extends Dexie {
  items!: Table<SyncItem, string>
  constructor() {
    super('vocamaster-sync', { addons: [dexieCloud] })
    this.version(1).stores({ items: 'id, kind, t' })
    this.cloud.configure({
      databaseUrl: SYNC_URL!,
      // Không đăng nhập vẫn dùng app bình thường (chỉ lưu trên máy này)
      requireAuth: false,
      // Luôn dùng mã gửi qua email; hộp thoại do app tự vẽ
      socialAuth: false,
      customLoginGui: true,
    })
  }
}

export const syncDb = new SyncDB()

/** Người dùng gần nhất đã khớp dữ liệu trên máy này — đổi tài khoản thì khớp lại từ đầu */
const USER_KEY = 'vocamaster-sync-user'

export type SyncPhase = 'off' | 'first-sync' | 'syncing' | 'in-sync' | 'offline' | 'expired' | 'error'

export interface SyncStatus {
  /** undefined = đang kiểm tra đăng nhập */
  loggedIn?: boolean
  email?: string
  phase: SyncPhase
  /** Đang tải bộ có sẵn của tài khoản về máy này (tên bộ) */
  restoring?: string
  lastError?: string
  /** Hộp thoại đăng nhập/đăng xuất Dexie Cloud đang chờ người dùng */
  interaction?: DXCUserInteraction
}

let status: SyncStatus = { phase: 'off' }
const listeners = new Set<() => void>()
function setStatus(patch: Partial<SyncStatus>) {
  status = { ...status, ...patch }
  listeners.forEach((l) => l())
}
export const getSyncStatus = () => status
export function onSyncStatus(l: () => void) {
  listeners.add(l)
  return () => void listeners.delete(l)
}
const errText = (err: unknown) => String((err as Error)?.message ?? err)

let engine: SyncEngine | undefined
let unsubscribeSync: (() => void) | undefined

function waitForSync(): Promise<void> {
  return new Promise((resolve) => {
    const sub = syncDb.cloud.events.syncComplete.subscribe(() => {
      queueMicrotask(() => sub.unsubscribe())
      resolve()
    })
  })
}

/** Tải các bộ có sẵn tài khoản đang dùng mà máy này chưa có, rồi áp tiến độ vào */
async function restore(e: SyncEngine, userId: string) {
  const missing = await missingBuiltinDecks(db, syncDb.items, userId)
  if (!missing.length) return
  try {
    await restoreBuiltinDecks(db, missing, { onStep: (title) => setStatus({ restoring: title }) })
  } finally {
    setStatus({ restoring: undefined })
  }
  await e.flush()
}

async function start(userId: string) {
  if (engine) return
  const e = new SyncEngine(db, syncDb.items, userId, { onError: (err) => setStatus({ phase: 'error', lastError: errText(err) }) })
  engine = e
  e.listen()
  const firstTime = localStorage.getItem(USER_KEY) !== userId
  if (firstTime) {
    // Máy này chưa từng khớp với tài khoản này: quên trạng thái khớp cũ, đợi tải dữ liệu tài khoản về trước
    await db.syncSeen.clear()
    setStatus({ phase: 'first-sync' })
    await Promise.race([waitForSync(), syncDb.cloud.sync({ wait: true, purpose: 'pull' }).catch(() => waitForSync())])
  }
  if (engine !== e) return
  // Lần đầu khớp toàn bộ; các lần sau (mỗi lần nhận dữ liệu mới) chỉ áp phần thay đổi vào máy này.
  // Máy khác vừa tải thêm bộ có sẵn thì máy này cũng tải.
  let first = true
  const receive = coalesce(async () => {
    if (engine !== e) return
    // Một phần không khớp được (vd. một ảnh) vẫn bật đồng bộ cho phần còn lại; lỗi hiện ở Cài đặt và sẽ thử lại
    let failed: unknown
    await (first ? e.fullSync() : e.pull()).catch((err) => (failed = err))
    if (engine !== e) return
    if (first) localStorage.setItem(USER_KEY, userId)
    await restore(e, userId).catch((err) => (failed ??= err))
    if (engine !== e) return
    if (failed !== undefined) setStatus({ phase: 'error', lastError: errText(failed) })
    else if (first || status.phase === 'error') setStatus(cloudStatus() ?? { phase: 'in-sync', lastError: undefined })
    first = false
  })
  // Nghe TRƯỚC khi khớp lần đầu: Dexie Cloud tải dữ liệu mới song song lúc mở app và chỉ báo một lần. Tải xong giữa
  // lúc đang khớp mà không nghe thì thay đổi đó nằm im tới lần đồng bộ sau.
  const sub = syncDb.cloud.events.syncComplete.subscribe(() => void receive())
  unsubscribeSync = () => sub.unsubscribe()
  await receive()
}

/** Trạng thái kết nối với server hiện giờ (undefined = chưa rõ, giữ nguyên trạng thái đang hiện) */
function cloudStatus(s = syncDb.cloud.syncState.value): Partial<SyncStatus> | undefined {
  // Hết hạn dùng thử / bị khóa: Dexie Cloud ngừng đồng bộ nhưng cũng báo phase 'offline'
  if (s.license && s.license !== 'ok') return { phase: 'expired', lastError: undefined }
  if (s.phase === 'error') return { phase: 'error', lastError: s.error ? errText(s.error) : undefined }
  if (s.phase === 'offline') return { phase: 'offline' }
  if (s.phase === 'pushing' || s.phase === 'pulling') return { phase: 'syncing' }
  if (s.phase === 'in-sync') return { phase: 'in-sync', lastError: undefined }
}

const RESUME_PULL_MS = 15_000
let lastResumePull = 0

/** Ẩn app: gửi ngay phần đang chờ. Mở lại app: hỏi server có gì mới, không chờ kết nối tự nối lại. */
function onVisibility() {
  if (!engine) return
  if (document.visibilityState === 'hidden') return engine.flushNow()
  const now = Date.now()
  if (now - lastResumePull < RESUME_PULL_MS) return
  lastResumePull = now
  syncDb.cloud.sync({ wait: false, purpose: 'pull' }).catch((err) => setStatus({ phase: 'error', lastError: errText(err) }))
}

function stop() {
  engine?.stop()
  engine = undefined
  unsubscribeSync?.()
  unsubscribeSync = undefined
  setStatus({ phase: 'off', restoring: undefined })
}

/** Gọi một lần khi mở app */
export function initSync() {
  // Dexie Cloud chỉ nạp người dùng thật khi DB đã mở (Dexie mở lười, ở truy vấn đầu tiên). Trước đó currentUser
  // là giá trị mặc định "chưa đăng nhập, đang tải" — và isLoading có thể vẫn true với người chưa đăng nhập,
  // nên chờ open() xong rồi mới tin currentUser.
  let opened = false
  const onUser = (u: typeof syncDb.cloud.currentUser.value) => {
    if (!opened) return
    setStatus({ loggedIn: !!u.isLoggedIn, email: u.isLoggedIn ? (u.email ?? u.userId) : undefined })
    if (u.isLoggedIn && u.userId) start(u.userId).catch((err) => setStatus({ phase: 'error', lastError: errText(err) }))
    else stop()
  }
  syncDb.cloud.currentUser.subscribe(onUser)
  syncDb.cloud.userInteraction.subscribe((interaction) => setStatus({ interaction }))
  syncDb.cloud.syncState.subscribe((s) => {
    if (!engine || status.restoring) return
    const next = cloudStatus(s)
    if (status.phase === 'first-sync' && next?.phase !== 'expired') return
    if (next) setStatus(next)
  })
  document.addEventListener('visibilitychange', onVisibility)
  syncDb
    .open()
    .then(() => {
      opened = true
      onUser(syncDb.cloud.currentUser.value)
    })
    .catch((err) => setStatus({ loggedIn: false, phase: 'error', lastError: errText(err) }))
}

/**
 * Đăng nhập (cũng là đăng ký: email mới tự tạo tài khoản). Có email thì gửi mã ngay; không thì hỏi email.
 * Bước nhập mã hiện qua `interaction` (SyncDialogs). Hủy giữa chừng thì promise bị từ chối.
 */
export async function login(email?: string) {
  await syncDb.cloud.login(email ? { email, grant_type: 'otp' } : { grant_type: 'otp' })
}

/** Đăng xuất: dữ liệu trên máy này vẫn giữ nguyên, chỉ ngừng đồng bộ */
export async function logout() {
  await syncDb.cloud.logout()
  stop()
  await db.syncSeen.clear()
  localStorage.removeItem(USER_KEY)
}
