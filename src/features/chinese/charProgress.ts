/**
 * Tiến độ từng chữ Hán: đã tô theo nét (lúc làm quen) và đã tự viết lại từ trí nhớ.
 * Lưu trong bảng settings (khóa riêng) nên đi kèm bản sao lưu mà không phải đổi cấu trúc IndexedDB.
 */
import { db } from '@/db/db'
import type { Level } from '@/lib/data-schema'

export interface CharState {
  /** Lần đầu tô theo nét (ISO) */
  tracedAt?: string
  /** Lần đầu tự viết đúng từ trí nhớ (ISO) */
  writtenAt?: string
}
export type CharProgress = Record<string, CharState>

export type HandwritingMode = 'hsk12' | 'all' | 'off'

const KEY = 'hanzi-progress'
const HAN = /\p{Script=Han}/u

/** Các chữ Hán khác nhau trong một từ, giữ thứ tự xuất hiện. */
export function hanChars(word: string): string[] {
  return [...new Set([...word].filter((c) => HAN.test(c)))]
}

/** Chữ trong từ chưa từng tô (cần bước tô lúc làm quen). */
export function untraced(word: string, p: CharProgress): string[] {
  return hanChars(word).filter((c) => !p[c]?.tracedAt && !p[c]?.writtenAt)
}

/** Chữ trong từ chưa từng tự viết đúng (cần bài viết từ trí nhớ). */
export function unwritten(word: string, p: CharProgress): string[] {
  return hanChars(word).filter((c) => !p[c]?.writtenAt)
}

/** Từ ở cấp này có luyện viết tay không. Mặc định chỉ HSK 1–2: chữ ít nét, viết giúp nhớ mặt chữ. */
export function handwritingOn(mode: HandwritingMode, level: Level | string): boolean {
  if (mode === 'off') return false
  if (mode === 'all') return true
  return level === 'HSK1' || level === 'HSK2'
}

export async function getCharProgress(): Promise<CharProgress> {
  return ((await db.settings.get(KEY))?.value as CharProgress | undefined) ?? {}
}

async function mark(chars: readonly string[], field: keyof CharState) {
  if (!chars.length) return
  const p = await getCharProgress()
  const now = new Date().toISOString()
  for (const c of chars) if (!p[c]?.[field]) p[c] = { ...p[c], [field]: now }
  await db.settings.put({ key: KEY, value: p })
}

export const markTraced = (chars: readonly string[]) => mark(chars, 'tracedAt')
export const markWritten = (chars: readonly string[]) => mark(chars, 'writtenAt')
