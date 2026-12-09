/** Chuyển nhiều thẻ sang bộ khác (trang Kho): ô lọc theo bộ + thanh "Chuyển N thẻ sang …". */
import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { ArrowRightLeft, Check, Loader2, X } from 'lucide-react'
import { db, defaultDeckTitle } from '@/db/db'
import type { Deck, Language } from '@/db/types'
import { userSentenceDeck, userWordDeck } from '@/features/add/store'
import { Button, cx, inputClass, selectClass } from '@/components/ui'
import { createDeck, moveCardsToDeck } from './store'

type Table = 'words' | 'sentences'
const kindOf = (t: Table): Deck['kind'] => (t === 'words' ? 'words' : 'sentences')
const defaultDeckId = (t: Table, l: Language) => (t === 'words' ? userWordDeck(l) : userSentenceDeck(l))

/** Bộ cùng ngôn ngữ và loại thẻ; bộ default luôn có mặt (chưa tạo thì tạo khi chuyển vào) */
function useDecks(table: Table, language: Language) {
  const decks = useLiveQuery(() => db.decks.where('language').equals(language).filter((d) => d.kind === kindOf(table)).toArray(), [table, language])
  const def = defaultDeckId(table, language)
  const list = decks ?? []
  const mine = [
    list.find((d) => d.id === def) ?? ({ id: def, title: defaultDeckTitle(language), source: 'user', count: 0 } as Deck),
    ...list.filter((d) => d.source === 'user' && d.id !== def).sort((a, b) => a.title.localeCompare(b.title, 'vi')),
  ]
  const builtin = list.filter((d) => d.source === 'builtin')
  return { mine, builtin, loaded: !!decks }
}

/** Ô lọc "Bộ" cho danh sách thẻ */
export function DeckFilter({ table, language, value, onChange }: { table: Table; language: Language; value: string; onChange: (id: string) => void }) {
  // Kho chỉ hiện bộ đang bật → ô lọc cũng chỉ liệt kê bộ đang bật
  const on = (d: Deck) => d.enabled !== false
  const decks = useDecks(table, language)
  const mine = decks.mine.filter(on)
  const builtin = decks.builtin.filter(on)
  return (
    <select className={cx(selectClass, 'w-full min-w-0')} value={value} onChange={(e) => onChange(e.target.value)} aria-label="Bộ">
      <option value="all">Mọi bộ</option>
      <optgroup label="Bộ của tôi">
        {mine.map((d) => (
          <option key={d.id} value={d.id}>
            {d.title} ({d.count})
          </option>
        ))}
      </optgroup>
      {builtin.length > 0 && (
        <optgroup label="Bộ có sẵn">
          {builtin.map((d) => (
            <option key={d.id} value={d.id}>
              {d.title} ({d.count})
            </option>
          ))}
        </optgroup>
      )}
    </select>
  )
}

const NEW = '__new__'

/**
 * Thanh hành động khi đang chọn thẻ: chọn bộ đích (hoặc tạo bộ mới) rồi chuyển.
 * Tiến độ học của thẻ giữ nguyên; cập nhật bộ dữ liệu sau này không kéo thẻ về bộ cũ.
 */
export function MoveBar({
  table,
  language,
  selected,
  total,
  onSelectAll,
  onClear,
  onDone,
}: {
  table: Table
  language: Language
  selected: ReadonlySet<string>
  /** Số thẻ đang hiện theo bộ lọc (để "Chọn tất cả") */
  total: number
  onSelectAll: () => void
  onClear: () => void
  /** Thoát chế độ chọn sau khi chuyển */
  onDone: (message: string) => void
}) {
  const { mine, builtin } = useDecks(table, language)
  const [to, setTo] = useState('')
  const [newTitle, setNewTitle] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string>()
  const n = selected.size
  const target = to || mine[0]?.id

  async function move() {
    if (!n || !target) return
    setBusy(true)
    setError(undefined)
    try {
      let dest = target
      let title = [...mine, ...builtin].find((d) => d.id === target)?.title
      if (target === NEW) {
        if (!newTitle.trim()) return
        dest = await createDeck(newTitle, language, kindOf(table))
        title = newTitle.trim()
      } else if (dest === defaultDeckId(table, language) && !(await db.decks.get(dest))) {
        await db.decks.put({ id: dest, language, kind: kindOf(table), source: 'user', enabled: true, count: 0, title: defaultDeckTitle(language) })
      }
      const moved = await moveCardsToDeck(table, [...selected], dest)
      const skipped = n - moved
      onDone(`Đã chuyển ${moved} thẻ sang “${title}”${skipped ? ` (${skipped} thẻ đã ở sẵn bộ này)` : ''}.`)
    } catch (e) {
      setError(`Không chuyển được: ${(e as Error).message}`)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="sticky bottom-24 z-20 mt-4 rounded-2xl border-[1.5px] border-edge bg-white p-3 shadow-lift md:bottom-4 dark:bg-ink-900" role="region" aria-label="Chuyển thẻ sang bộ khác">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <strong className="tabular-nums">Đã chọn {n}</strong>
        {n < total && (
          <button className="font-semibold text-brand-700 hover:underline dark:text-brand-300" onClick={onSelectAll}>
            Chọn tất cả {total.toLocaleString('vi-VN')}
          </button>
        )}
        {n > 0 && (
          <button className="text-ink-500 hover:underline" onClick={onClear}>
            Bỏ chọn
          </button>
        )}
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <span className="text-sm font-medium text-ink-600 dark:text-ink-300">Chuyển sang</span>
        <select className={cx(selectClass, 'min-w-0 flex-1 py-2')} value={target} onChange={(e) => setTo(e.target.value)} aria-label="Bộ đích">
          <optgroup label="Bộ của tôi">
            {mine.map((d) => (
              <option key={d.id} value={d.id}>
                {d.title}
              </option>
            ))}
            <option value={NEW}>＋ Bộ mới…</option>
          </optgroup>
          {builtin.length > 0 && (
            <optgroup label="Bộ có sẵn">
              {builtin.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.title}
                </option>
              ))}
            </optgroup>
          )}
        </select>
        {target === NEW && (
          <input
            className={cx(inputClass, 'min-w-40 flex-1 py-2')}
            placeholder="Tên bộ mới, vd. Ôn thi"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && move()}
            aria-label="Tên bộ mới"
            autoFocus
          />
        )}
        <Button onClick={move} disabled={busy || !n || (target === NEW && !newTitle.trim())} className="py-2">
          {busy ? <Loader2 className="size-4 animate-spin" /> : <ArrowRightLeft className="size-4" />} Chuyển
        </Button>
      </div>
      {error && <p className="mt-2 text-sm text-rose-700 dark:text-rose-300">{error}</p>}
    </div>
  )
}

/** Ô tích ở đầu mỗi thẻ khi đang chọn */
export function SelectMark({ checked }: { checked: boolean }) {
  return (
    <span
      aria-hidden
      className={cx(
        'grid size-6 shrink-0 place-items-center rounded-lg ring-[1.5px] transition',
        checked ? 'bg-brand-600 text-white ring-brand-600' : 'bg-white ring-ink-300 dark:bg-ink-900 dark:ring-ink-600',
      )}
    >
      {checked && <Check className="size-4" />}
    </span>
  )
}

/** Nút bật/tắt chế độ chọn */
export function SelectToggle({ active, onClick }: { active: boolean; onClick: () => void }) {
  return (
    <Button variant={active ? 'secondary' : 'ghost'} className="px-3 py-1.5 text-sm" onClick={onClick}>
      {active ? <X className="size-4" /> : <ArrowRightLeft className="size-4" />}
      {active ? 'Xong' : 'Chọn để chuyển bộ'}
    </Button>
  )
}
