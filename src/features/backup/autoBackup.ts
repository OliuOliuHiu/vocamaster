/**
 * Sao lưu tự động. Hai cách, tùy trình duyệt:
 *  - Có File System Access API (Chrome/Edge máy tính): người dùng chọn một thư mục một lần,
 *    app tự ghi file sao lưu vào đó khi đến hạn, giữ 7 bản gần nhất. Nên chọn thư mục
 *    mà Google Drive/OneDrive/Dropbox tải lên mây để có thêm bản trên mây. Đây là file sao lưu,
 *    không phải đồng bộ tiến độ giữa các thiết bị.
 *  - Không có (Firefox, Safari, điện thoại): khi đến hạn, app hiện lời nhắc kèm nút tải file.
 */
import { db } from '@/db/db'
import { getSettings, saveSettings } from '@/lib/settings'
import { exportBackup } from './backup'

export type BackupFrequency = 'off' | 'daily' | 'weekly'

/** Khóa trong bảng settings giữ FileSystemDirectoryHandle (không xuất ra file sao lưu). */
export const BACKUP_DIR_KEY = 'backup-dir'
const KEEP = 7
const PREFIX = 'vocamaster-tu-dong-'

const HOUR = 3600_000
/** Hạn sao lưu; để dư vài giờ để "mỗi ngày" không bị trôi dần theo giờ mở app. */
const INTERVAL: Record<Exclude<BackupFrequency, 'off'>, number> = { daily: 20 * HOUR, weekly: 6.5 * 24 * HOUR }

export function isBackupDue(freq: BackupFrequency, lastAt: string | undefined, now: Date): boolean {
  if (freq === 'off') return false
  if (!lastAt) return true
  const last = new Date(lastAt).getTime()
  if (Number.isNaN(last)) return true
  return now.getTime() - last >= INTERVAL[freq]
}

/** Tên file theo ngày: vocamaster-tu-dong-2026-11-04.json */
export function backupFileName(now: Date) {
  const d = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
  return `${PREFIX}${d}.json`
}

/** Những file sao lưu tự động cũ cần xóa, giữ `keep` bản mới nhất. */
export function filesToPrune(names: string[], keep = KEEP): string[] {
  return names
    .filter((n) => n.startsWith(PREFIX) && n.endsWith('.json'))
    .sort()
    .reverse()
    .slice(keep)
}

// ── File System Access API (kiểu tối thiểu, vì chưa có trong lib.dom của mọi bản TS) ──
interface DirHandle {
  name: string
  queryPermission(o: { mode: 'readwrite' }): Promise<PermissionState>
  requestPermission(o: { mode: 'readwrite' }): Promise<PermissionState>
  getFileHandle(name: string, o?: { create?: boolean }): Promise<{ createWritable(): Promise<{ write(b: Blob): Promise<void>; close(): Promise<void> }> }>
  removeEntry(name: string): Promise<void>
  keys(): AsyncIterable<string>
}

export function folderBackupSupported() {
  return typeof window !== 'undefined' && 'showDirectoryPicker' in window
}

export async function getBackupDir(): Promise<DirHandle | undefined> {
  return (await db.settings.get(BACKUP_DIR_KEY))?.value as DirHandle | undefined
}

export async function chooseBackupDir(): Promise<DirHandle> {
  const pick = (window as unknown as { showDirectoryPicker(o: object): Promise<DirHandle> }).showDirectoryPicker
  const dir = await pick({ id: 'vocamaster-backup', mode: 'readwrite' })
  await db.settings.put({ key: BACKUP_DIR_KEY, value: dir })
  return dir
}

export async function forgetBackupDir() {
  await db.settings.delete(BACKUP_DIR_KEY)
}

/**
 * Ghi nhận một lần sao lưu. Chỉ gọi SAU khi thao tác xong: 'folder' = file đã ghi và đóng trong thư mục;
 * 'download' = file đã tạo và giao cho trình duyệt tải (trình duyệt không báo lại người dùng đã lưu file chưa).
 */
export async function markBackupDone(kind: 'folder' | 'download', now = new Date()) {
  await saveSettings({ lastBackupAt: now.toISOString(), lastBackupKind: kind })
}

/** Gợi ý thiết lập sao lưu: đã học vài ngày, chưa bật/chưa sao lưu lần nào, chưa bỏ qua. Hàm thuần. */
export function shouldNudgeBackup(s: { autoBackup: BackupFrequency; lastBackupAt?: string; backupNudgeDismissed?: boolean }, studyDays: number): boolean {
  return studyDays >= 3 && s.autoBackup === 'off' && !s.lastBackupAt && !s.backupNudgeDismissed
}

async function writeToDir(dir: DirHandle, now: Date) {
  const blob = await exportBackup({ includeApiKeys: false })
  const file = await dir.getFileHandle(backupFileName(now), { create: true })
  const w = await file.createWritable()
  await w.write(blob)
  await w.close()
  const names: string[] = []
  for await (const n of dir.keys()) names.push(n)
  for (const old of filesToPrune(names)) await dir.removeEntry(old).catch(() => {})
}

/**
 * Thử sao lưu im lặng vào thư mục đã chọn. Trả về:
 *  'done'  đã ghi xong; 'needs-permission' cần một cú bấm để cấp lại quyền;
 *  'needs-download' không có thư mục, cần người dùng tải file; 'not-due' chưa đến hạn.
 */
export async function runAutoBackup(now = new Date()): Promise<'done' | 'needs-permission' | 'needs-download' | 'not-due'> {
  const s = await getSettings()
  if (!isBackupDue(s.autoBackup, s.lastBackupAt, now)) return 'not-due'
  // Chưa học gì thì chưa có gì đáng sao lưu
  if ((await db.reviews.count()) === 0) return 'not-due'
  const dir = folderBackupSupported() ? await getBackupDir() : undefined
  if (!dir) return 'needs-download'
  if ((await dir.queryPermission({ mode: 'readwrite' })) !== 'granted') return 'needs-permission'
  await writeToDir(dir, now)
  await markBackupDone('folder', now)
  return 'done'
}

/** Gọi trong một cú bấm của người dùng: xin lại quyền thư mục (nếu cần) rồi ghi. */
export async function backupWithGesture(now = new Date()): Promise<'done' | 'downloaded'> {
  const dir = folderBackupSupported() ? await getBackupDir() : undefined
  if (dir && (await dir.requestPermission({ mode: 'readwrite' })) === 'granted') {
    await writeToDir(dir, now)
    await markBackupDone('folder', now)
    return 'done'
  }
  const blob = await exportBackup({ includeApiKeys: false })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = backupFileName(now)
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
  await markBackupDone('download', now)
  return 'downloaded'
}
