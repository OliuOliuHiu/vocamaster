/* global self, indexedDB, clients */
/**
 * Phần nhắc học trong service worker (được workbox nạp qua importScripts).
 * - periodicsync 'vm-reminder': PWA đã cài trên Chrome/Edge thỉnh thoảng được đánh thức;
 *   đọc thẳng IndexedDB của app để xem đã tới giờ nhắc chưa và hôm nay đã học chưa.
 * - notificationclick: mở (hoặc chuyển tới) phiên học.
 */
const DB_NAME = 'vocamaster'
const NOTIFIED_KEY = 'reminder-last-notified'

function openDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME)
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

function get(db, store, key) {
  return new Promise((resolve, reject) => {
    const req = db.transaction(store, 'readonly').objectStore(store).get(key)
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

function put(db, store, value) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, 'readwrite')
    tx.objectStore(store).put(value)
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
}

function countSince(db, since) {
  return new Promise((resolve, reject) => {
    const req = db.transaction('reviews', 'readonly').objectStore('reviews').index('at').count(IDBKeyRange.lowerBound(since))
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

const dayKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

async function checkReminder() {
  const db = await openDb()
  try {
    const row = await get(db, 'settings', 'app')
    const reminder = row && row.value && row.value.reminder
    if (!reminder || !reminder.enabled) return
    const m = /^(\d{1,2}):(\d{2})$/.exec(reminder.time || '')
    if (!m) return
    const now = new Date()
    if (now.getHours() * 60 + now.getMinutes() < Number(m[1]) * 60 + Number(m[2])) return
    const last = await get(db, 'settings', NOTIFIED_KEY)
    if (last && last.value === dayKey(now)) return
    const start = new Date(now)
    start.setHours(0, 0, 0, 0)
    if ((await countSince(db, start)) > 0) return
    await self.registration.showNotification('Đến giờ học từ vựng', {
      body: 'Vài phút ôn thẻ hôm nay để giữ chuỗi ngày học nhé.',
      icon: '/pwa-192.png',
      badge: '/pwa-192.png',
      tag: 'vm-reminder',
      data: { url: '/learn/session' },
    })
    await put(db, 'settings', { key: NOTIFIED_KEY, value: dayKey(now) })
  } finally {
    db.close()
  }
}

self.addEventListener('periodicsync', (event) => {
  if (event.tag === 'vm-reminder') event.waitUntil(checkReminder().catch(() => {}))
})

self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  const url = (event.notification.data && event.notification.data.url) || '/'
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      for (const c of list) {
        if ('focus' in c) {
          c.navigate(url).catch(() => {})
          return c.focus()
        }
      }
      return clients.openWindow(url)
    }),
  )
})
