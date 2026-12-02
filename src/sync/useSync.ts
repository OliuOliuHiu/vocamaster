/** Trạng thái đồng bộ cho giao diện. Chưa cấu hình đồng bộ → `enabled: false`, không nạp gì. */
import { useEffect, useState, useSyncExternalStore } from 'react'
import { loadCloud, SYNC_URL } from './config'
import type { SyncStatus } from './cloud'

type Cloud = typeof import('./cloud')

let cloud: Cloud | undefined
const ready = new Set<() => void>()
if (SYNC_URL)
  void loadCloud()?.then((m) => {
    cloud = m
    ready.forEach((l) => l())
  })

const NOT_LOADED: SyncStatus = { phase: 'off' }

export function useSync(): { enabled: boolean; cloud?: Cloud; status: SyncStatus } {
  const [, force] = useState(0)
  useEffect(() => {
    if (cloud || !SYNC_URL) return
    const l = () => force((n) => n + 1)
    ready.add(l)
    return () => void ready.delete(l)
  }, [])
  const status = useSyncExternalStore(
    (l) => cloud?.onSyncStatus(l) ?? (() => {}),
    () => cloud?.getSyncStatus() ?? NOT_LOADED,
  )
  return { enabled: !!SYNC_URL, cloud, status }
}

// ───────────── Màn chào lần đầu / lời nhắc đăng nhập (lưu trên máy này) ─────────────

const WELCOME_KEY = 'vocamaster-sync-welcome'
const NUDGE_KEY = 'vocamaster-sync-nudge-until'

const read = (k: string) => {
  try {
    return localStorage.getItem(k)
  } catch {
    return null
  }
}
const write = (k: string, v: string) => {
  try {
    localStorage.setItem(k, v)
  } catch {
    /* bỏ qua */
  }
}

/** Đã qua màn chào (đã đăng nhập, hoặc chọn dùng không cần tài khoản) */
export const welcomeDone = () => read(WELCOME_KEY) !== null
export const markWelcomeDone = (how: 'login' | 'skip') => write(WELCOME_KEY, how)

/** Số từ đã học tối thiểu trước khi nhắc lại người đã bỏ qua đăng nhập */
export const NUDGE_MIN_WORDS = 25
const NUDGE_SNOOZE_DAYS = 7
export const nudgeSnoozed = (now = Date.now()) => Number(read(NUDGE_KEY) ?? 0) > now
export const snoozeNudge = (now = Date.now()) => write(NUDGE_KEY, String(now + NUDGE_SNOOZE_DAYS * 86400_000))
