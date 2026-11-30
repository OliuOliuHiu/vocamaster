import { useEffect } from 'react'
import { db } from '@/db/db'
import { useSettings } from '@/lib/settings'
import { startOfToday } from '@/features/study/store'
import { buildIcs, isReminderDue, localDayKey } from './reminder'

/** Khóa trong bảng settings, dùng chung với service worker (public/reminder-sw.js). */
const NOTIFIED_KEY = 'reminder-last-notified'
const SYNC_TAG = 'vm-reminder'

export function notificationsSupported() {
  return typeof window !== 'undefined' && 'Notification' in window
}

async function showReminder() {
  const options: NotificationOptions = {
    body: 'Vài phút ôn thẻ hôm nay để giữ chuỗi ngày học nhé.',
    icon: '/pwa-192.png',
    badge: '/pwa-192.png',
    tag: 'vm-reminder',
    data: { url: '/learn/session' },
  }
  const reg = 'serviceWorker' in navigator ? await navigator.serviceWorker.getRegistration() : undefined
  if (reg) return reg.showNotification('Đến giờ học từ vựng', options)
  const n = new Notification('Đến giờ học từ vựng', options)
  n.onclick = () => {
    window.focus()
    window.location.href = '/learn/session'
  }
}

async function checkNow(time: string) {
  if (!notificationsSupported() || Notification.permission !== 'granted') return
  const now = new Date()
  const studied = (await db.reviews.where('at').aboveOrEqual(startOfToday(now)).count()) > 0
  const last = (await db.settings.get(NOTIFIED_KEY))?.value as string | undefined
  if (!isReminderDue(now, time, studied, last ?? null)) return
  await db.settings.put({ key: NOTIFIED_KEY, value: localDayKey(now) })
  await showReminder()
}

/** Kiểm tra giờ nhắc khi app đang mở: lúc mở, khi quay lại tab, và mỗi phút. */
export function useStudyReminder() {
  const { reminder } = useSettings()
  useEffect(() => {
    if (!reminder.enabled) return
    const run = () => void checkNow(reminder.time).catch(() => {})
    run()
    const timer = setInterval(run, 60_000)
    const onVisible = () => document.visibilityState === 'visible' && run()
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [reminder.enabled, reminder.time])
}

/**
 * Bật nhắc: xin quyền thông báo và đăng ký Periodic Background Sync nếu có.
 * Trả về mô tả những gì bật được, để hiển thị cho người dùng.
 */
export async function enableReminder(): Promise<{ permission: NotificationPermission | 'unsupported'; background: boolean }> {
  if (!notificationsSupported()) return { permission: 'unsupported', background: false }
  const permission = Notification.permission === 'default' ? await Notification.requestPermission() : Notification.permission
  let background = false
  try {
    const reg = await navigator.serviceWorker?.getRegistration()
    const ps = (reg as ServiceWorkerRegistration & { periodicSync?: { register: (tag: string, o: { minInterval: number }) => Promise<void> } })?.periodicSync
    if (reg && ps && permission === 'granted') {
      const status = await navigator.permissions.query({ name: 'periodic-background-sync' as PermissionName })
      if (status.state === 'granted') {
        await ps.register(SYNC_TAG, { minInterval: 60 * 60 * 1000 })
        background = true
      }
    }
  } catch {
    /* trình duyệt không hỗ trợ, vẫn còn nhắc khi mở app và file lịch */
  }
  return { permission, background }
}

export async function disableReminder() {
  try {
    const reg = await navigator.serviceWorker?.getRegistration()
    const ps = (reg as ServiceWorkerRegistration & { periodicSync?: { unregister: (tag: string) => Promise<void> } })?.periodicSync
    await ps?.unregister(SYNC_TAG)
  } catch {
    /* bỏ qua */
  }
}

/** Tải file .ics để thêm sự kiện nhắc lặp hằng ngày vào lịch điện thoại. */
export function downloadReminderIcs(time: string, minutes: number) {
  const ics = buildIcs(time, { url: `${window.location.origin}/learn/session`, minutes })
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }))
  const a = document.createElement('a')
  a.href = url
  a.download = 'vocamaster-nhac-hoc.ics'
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
