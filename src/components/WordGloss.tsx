import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '@/db/db'
import type { WordCard } from '@/db/types'
import { segmentChinese } from '@/lib/chinese'
import { ChineseText } from './ChineseText'
import { cx } from './ui'

const HAN = /\p{Script=Han}/u

/** Nghĩa ngắn để chú thích dưới chữ: lấy ý đầu tiên của nghĩa tiếng Việt. */
function shortMeaning(w: WordCard): string {
  const m = w.meaningVi ?? w.meaningEn[0] ?? ''
  return m.split(/[;；(（]/)[0].trim()
}

/** Tách token thành các từ có trong kho theo kiểu khớp dài nhất; phần không khớp giữ từng chữ. */
function splitKnown(token: string, dict: Map<string, WordCard>): string[] {
  const chars = [...token]
  const out: string[] = []
  let i = 0
  while (i < chars.length) {
    let len = Math.min(4, chars.length - i)
    while (len > 1 && !dict.has(chars.slice(i, i + len).join(''))) len--
    out.push(chars.slice(i, i + len).join(''))
    i += len
  }
  return out
}

/**
 * Câu tiếng Trung tách từng từ: chữ (có pinyin) và nghĩa tiếng Việt ngắn ngay bên dưới,
 * để người chưa biết gì vẫn tự hiểu được câu ghép từ những từ nào.
 */
export function WordGloss({ text, highlight, className }: { text: string; highlight?: string; className?: string }) {
  const tokens = segmentChinese(text).filter((t) => HAN.test(t))
  const dict = useLiveQuery(async () => {
    const cands = new Set<string>()
    for (const t of tokens) {
      const c = [...t]
      for (let i = 0; i < c.length; i++) for (let l = 1; l <= 4 && i + l <= c.length; l++) cands.add(c.slice(i, i + l).join(''))
    }
    const found = await db.words.where('word').anyOf([...cands]).filter((w) => w.language === 'zh').toArray()
    return new Map(found.map((w) => [w.word, w]))
  }, [text])
  if (!dict) return null
  const parts = tokens.flatMap((t) => splitKnown(t, dict))
  return (
    <ul className={cx('flex flex-wrap justify-center gap-1.5', className)} aria-label="Nghĩa từng từ">
      {parts.map((p, i) => {
        const w = dict.get(p)
        return (
          <li
            key={i}
            className={cx(
              'flex min-w-12 flex-col items-center rounded-xl px-2 py-1 ring-1 ring-inset',
              p === highlight ? 'bg-brand-50 ring-brand-200 dark:bg-brand-500/15 dark:ring-brand-500/30' : 'bg-white ring-ink-200/80 dark:bg-ink-900 dark:ring-ink-800',
            )}
          >
            <ChineseText text={p} ruby className="text-lg leading-tight" />
            <span className="max-w-28 truncate text-[0.7rem] text-ink-500" title={w ? shortMeaning(w) : undefined}>
              {w ? shortMeaning(w) : '…'}
            </span>
          </li>
        )
      })}
    </ul>
  )
}
