import { Link } from 'react-router'
import { splitBySpans } from '@/lib/keywords'
import type { SentenceKeyword } from '@/db/types'

/** Câu có tô màu từ khóa; từ khóa đã liên kết bấm được để mở thẻ từ. */
export function Highlighted({ text, keywords }: { text: string; keywords: SentenceKeyword[] }) {
  return (
    <>
      {splitBySpans(text, keywords).map((part, i) =>
        !part.span ? (
          <span key={i}>{part.text}</span>
        ) : part.span.wordId ? (
          <Link
            key={i}
            to={`/library/words/${encodeURIComponent(part.span.wordId)}`}
            className="rounded bg-brand-100/70 px-0.5 font-semibold text-brand-700 underline-offset-4 hover:underline dark:bg-brand-500/20 dark:text-brand-300"
          >
            {part.text}
          </Link>
        ) : (
          <mark key={i} className="rounded bg-amber-100 px-0.5 font-semibold text-amber-900 dark:bg-amber-500/20 dark:text-amber-200">
            {part.text}
          </mark>
        ),
      )}
    </>
  )
}
