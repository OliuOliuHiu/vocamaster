import type { Language } from '@/lib/data-schema'
import type { AlignOp } from '@/features/study/answers'
import { cx } from './ui'

export const zhFont = (lang?: Language) => (lang === 'zh' ? 'font-zh' : '')

export function DiffView({ ops, language }: { ops: AlignOp[]; language: Language }) {
  const sep = language === 'en' ? ' ' : ''
  return (
    <p className={cx('flex flex-wrap justify-center gap-x-1 text-xl leading-loose', zhFont(language))} aria-label="So sánh với câu đúng">
      {ops.map((o, i) => {
        if (o.type === 'match')
          return (
            <span key={i} className={cx('text-emerald-600 dark:text-emerald-400', o.near && 'underline decoration-wavy decoration-amber-500')}>
              {o.expected}
              {sep}
            </span>
          )
        if (o.type === 'sub')
          return (
            <span key={i} className="text-rose-600 dark:text-rose-400" title={`Bạn gõ: ${o.actual}`}>
              {o.expected}
              <sup className="text-xs line-through opacity-70">{o.actual}</sup>
              {sep}
            </span>
          )
        if (o.type === 'missing')
          return (
            <span key={i} className="text-slate-500 underline decoration-rose-500 decoration-2 underline-offset-4" title="Bạn bỏ sót">
              {o.expected}
              {sep}
            </span>
          )
        return (
          <span key={i} className="text-slate-400 line-through" title="Từ thừa">
            {o.actual}
            {sep}
          </span>
        )
      })}
    </p>
  )
}
