import { useSyncExternalStore } from 'react'
import { liveQuery } from 'dexie'
import { db } from '@/db/db'
import type { ReviewLog } from '@/db/types'
import { dayKey, streaks } from './stats'
import { levelInfo, xpOf, type LevelInfo } from './level'

export interface Progress {
  level: LevelInfo
  /** Chuỗi ngày hiện tại (còn sống nếu hôm qua có học) */
  streak: number
  longest: number
  /** Hôm nay đã có lượt ôn nào chưa */
  studiedToday: boolean
  /** Điểm kiếm được hôm nay */
  xpToday: number
  /** Số lượt ôn mỗi ngày (không tính lượt ghi kèm từ khóa), như reviewsPerDay */
  perDay: ReadonlyMap<string, number>
}

/** XP, chuỗi ngày và số lượt mỗi ngày trong MỘT lượt duyệt nhật ký. Hàm thuần. */
export function computeProgress(logs: Iterable<Pick<ReviewLog, 'at' | 'rating' | 'correct' | 'viaSentenceId'>>, now = new Date()): Progress {
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const perDay = new Map<string, number>()
  let xp = 0
  let xpToday = 0
  for (const l of logs) {
    const p = xpOf(l)
    xp += p
    if (l.at >= start) xpToday += p
    if (l.viaSentenceId) continue
    const k = dayKey(l.at)
    perDay.set(k, (perDay.get(k) ?? 0) + 1)
  }
  const { current, longest } = streaks(new Set(perDay.keys()), now)
  return { level: levelInfo(xp), streak: current, longest, studiedToday: perDay.has(dayKey(now)), xpToday, perDay }
}

// Một truy vấn dùng chung cho mọi nơi đang hiển thị (thanh bên, trang chủ, tổng kết phiên…):
// trước đây mỗi nơi tự đọc lại toàn bộ nhật ký ôn mỗi khi có lượt ôn mới.
let value: Progress | undefined
let sub: { unsubscribe(): void } | undefined
const listeners = new Set<() => void>()

function subscribe(l: () => void) {
  listeners.add(l)
  if (!sub) {
    sub = liveQuery(async () => computeProgress(await db.reviews.toArray())).subscribe({
      next: (v) => {
        value = v
        listeners.forEach((f) => f())
      },
      error: () => {},
    })
  }
  return () => {
    listeners.delete(l)
    if (!listeners.size) {
      sub?.unsubscribe()
      sub = undefined
    }
  }
}

/** Cấp bậc và chuỗi ngày, tính trực tiếp từ nhật ký ôn; tự cập nhật khi có lượt ôn mới. */
export function useProgress(): Progress | undefined {
  return useSyncExternalStore(subscribe, () => value)
}
