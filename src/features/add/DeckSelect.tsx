/** Chọn bộ từ để lưu từ mới vào — dùng chung cho mọi chỗ thêm từ (Thêm, Nhiều từ, Inbox, Tra nhanh). */
import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, defaultDeckTitle } from '@/db/db'
import type { Deck, Language } from '@/db/types'
import { cx, selectClass } from '@/components/ui'
import { userWordDeck } from './store'

const KEY = 'vocamaster:last-word-deck'
const readLast = () => {
  try {
    return localStorage.getItem(KEY) ?? ''
  } catch {
    return ''
  }
}

export const deckTitleOf = (decks: Deck[] | undefined, id: string, l: Language) => decks?.find((d) => d.id === id)?.title ?? defaultDeckTitle(l)

/** Bộ “default” chỉ được tạo khi lưu từ đầu tiên; chuyển thẻ vào đó thì phải tạo trước. */
export async function ensureDefaultDeck(l: Language, id: string) {
  if (id !== userWordDeck(l) || (await db.decks.get(id))) return
  await db.decks.put({ id, language: l, kind: 'words', source: 'user', title: defaultDeckTitle(l), enabled: true, count: 0 })
}

/**
 * Bộ đang chọn (nhớ lần chọn gần nhất trên máy này).
 * target(l): bộ thực sự dùng cho từ ngôn ngữ l — bộ đã chọn khác ngôn ngữ thì về bộ default.
 */
export function useDeckChoice(initial?: string) {
  const [deckId, setState] = useState(() => initial ?? readLast())
  const decks = useLiveQuery(() => db.decks.toArray(), [])
  const setDeckId = (id: string) => {
    setState(id)
    try {
      localStorage.setItem(KEY, id)
    } catch {
      /* không lưu được thì thôi */
    }
  }
  const target = (l: Language) => (decks?.some((d) => d.id === deckId && d.language === l && d.kind === 'words') ? deckId : userWordDeck(l))
  return { deckId, setDeckId, decks, target }
}

/** Ô chọn bộ. language bỏ trống → hiện bộ của cả hai ngôn ngữ (vd. dán danh sách từ lẫn Anh/Trung). */
export function DeckSelect({ language, decks, value, onChange, className }: { language?: Language; decks: Deck[] | undefined; value: string; onChange: (id: string) => void; className?: string }) {
  const langs: Language[] = language ? [language] : ['en', 'zh']
  const mine = (decks ?? []).filter((d) => d.source === 'user' && d.kind === 'words' && langs.includes(d.language) && d.id !== userWordDeck(d.language))
  const current = mine.some((d) => d.id === value) ? value : ''
  return (
    <label className={cx('flex flex-wrap items-center gap-2 text-sm', className)}>
      <span className="font-medium text-ink-600 dark:text-ink-300">Lưu vào bộ</span>
      <select className={cx(selectClass, 'py-2')} value={current} onChange={(e) => onChange(e.target.value)} aria-label="Lưu vào bộ">
        <option value="">{language ? deckTitleOf(decks, userWordDeck(language), language) : 'default'}</option>
        {mine.map((d) => (
          <option key={d.id} value={d.id}>
            {d.title}
            {language ? '' : ` · ${d.language === 'en' ? 'Anh' : 'Trung'}`}
          </option>
        ))}
      </select>
    </label>
  )
}
