import { Volume2 } from 'lucide-react'
import type { Language } from '@/lib/data-schema'
import { ChineseText, ViReading } from '@/components/ChineseText'

type Collocation = { text: string; vi: string }

/** Cụm từ hay gặp: mỗi cụm là một nút bấm để nghe — dùng chung cho lúc học và trang chi tiết từ. */
export function CollocationList({
  items,
  language,
  onSay,
  limit,
  title = 'Cụm từ hay dùng',
}: {
  items: Collocation[]
  language: Language
  onSay: (text: string) => void
  limit?: number
  title?: string
}) {
  if (!items.length) return null
  const zh = language === 'zh'
  return (
    <div className="w-full max-w-lg">
      <p className="mb-1.5 text-xs font-semibold tracking-[0.12em] text-ink-400 uppercase">{title}</p>
      <ul className="grid gap-1.5 sm:grid-cols-2">
        {items.slice(0, limit).map((c) => (
          <li key={c.text}>
            <button
              type="button"
              onClick={() => onSay(c.text)}
              aria-label={`Nghe: ${c.text}`}
              className="flex w-full items-center gap-2 rounded-xl bg-ink-50 px-3 py-1.5 text-left transition hover:bg-ink-100 dark:bg-ink-800/60 dark:hover:bg-ink-800"
            >
              <Volume2 className="size-3.5 shrink-0 text-brand-500" aria-hidden />
              {zh ? (
                <span className="flex flex-col">
                  <ChineseText text={c.text} ruby className="text-lg" />
                  <ViReading text={c.text} className="text-xs" />
                </span>
              ) : (
                <span className="font-medium">{c.text}</span>
              )}
              <span className="min-w-0 flex-1 text-sm text-ink-600 dark:text-ink-300">{c.vi}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
