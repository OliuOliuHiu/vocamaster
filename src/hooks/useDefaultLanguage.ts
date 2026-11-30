import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '@/db/db'
import type { Deck, Language } from '@/db/types'

/** Chỉ bật bộ tiếng Trung thì mặc định tiếng Trung; còn lại giữ tiếng Anh. */
export function defaultLanguage(decks: Pick<Deck, 'language' | 'enabled'>[]): Language {
  const on = decks.filter((d) => d.enabled)
  return on.some((d) => d.language === 'zh') && !on.some((d) => d.language === 'en') ? 'zh' : 'en'
}

/** Ngôn ngữ mặc định cho các bộ chọn ngôn ngữ, theo các bộ dữ liệu đang bật. */
export function useDefaultLanguage(): Language {
  return useLiveQuery(async () => defaultLanguage(await db.decks.toArray()), []) ?? 'en'
}
