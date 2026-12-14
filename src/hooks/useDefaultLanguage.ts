import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '@/db/db'
import type { Deck, Language } from '@/db/types'
import { readLastLanguage } from '@/lib/lastLanguage'

/**
 * Ngôn ngữ mặc định theo các bộ đang bật:
 * - chỉ một ngôn ngữ có bộ bật → ngôn ngữ đó;
 * - bật cả hai → ngôn ngữ người dùng vừa thao tác (bật bộ, thêm từ, chọn ở Kho), chưa có thì tiếng Anh.
 */
export function defaultLanguage(decks: Pick<Deck, 'language' | 'enabled'>[], last?: Language): Language {
  const on = new Set(decks.filter((d) => d.enabled).map((d) => d.language))
  if (on.size === 1) return [...on][0]
  if (last && (on.has(last) || !on.size)) return last
  return 'en'
}

/** Ngôn ngữ mặc định cho các bộ chọn ngôn ngữ, theo các bộ dữ liệu đang bật. */
export function useDefaultLanguage(): Language {
  return useLiveQuery(async () => defaultLanguage(await db.decks.toArray(), readLastLanguage()), []) ?? 'en'
}
