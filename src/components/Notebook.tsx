import type { ReactNode } from 'react'
import type { Language } from '@/lib/data-schema'
import { useSettings } from '@/lib/settings'
import { TONE_CLASS, useCharReadings } from './ChineseText'
import { cx } from './ui'

/**
 * Bộ "vở tập viết": chữ Hán đặt trong ô 田字格, chữ Latin đặt trên dòng kẻ 4 đường.
 * Đây là dấu ấn hình ảnh riêng của VocaMaster — học như đang viết vào vở.
 */

const isHan = (ch: string) => /\p{Script=Han}/u.test(ch)

/** Ô 田字格: khung vuông, chữ thập đứt nét ở giữa. Kích thước theo font-size (em). */
function GridCell({ children, tone }: { children: ReactNode; tone?: string }) {
  return (
    <span className="relative inline-grid size-[1.3em] place-items-center rounded-[0.08em] border border-seal-500/35 bg-white/60 dark:border-seal-400/30 dark:bg-white/[0.02]">
      <svg aria-hidden className="pointer-events-none absolute inset-0 size-full text-seal-500/30 dark:text-seal-400/25" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d="M50 0V100M0 50H100" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" fill="none" />
      </svg>
      <span className={cx('relative leading-none', tone)}>{children}</span>
    </span>
  )
}

/**
 * Từ tiếng Trung trong các ô 田字格, pinyin trên mỗi ô.
 * `plain`: không pinyin, không màu thanh — dùng ở đề bài để không lộ đáp án.
 */
export function HanziGrid({ text, className, plain }: { text: string; className?: string; plain?: boolean }) {
  const settings = useSettings()
  const showPinyin = !plain && settings.showPinyin
  const colors = !plain && settings.toneColors
  const readings = useCharReadings(text)
  const chars = readings ?? [...text].map((ch) => ({ ch, py: '', tone: 0, zh: isHan(ch) }))
  return (
    <span className={cx('inline-flex flex-wrap items-end justify-center gap-[0.12em] font-zh-display font-semibold', className)} lang="zh-CN" aria-label={text}>
      {chars.map((r, i) =>
        r.zh ? (
          <span key={i} className="inline-flex flex-col items-center" aria-hidden>
            {showPinyin && <span className="mb-[0.12em] font-sans text-[0.26em] font-medium tracking-wide text-ink-500">{r.py || ' '}</span>}
            <GridCell tone={colors ? TONE_CLASS[r.tone] : undefined}>{r.ch}</GridCell>
          </span>
        ) : (
          <span key={i} aria-hidden className="pb-[0.15em] text-[0.6em]">
            {r.ch}
          </span>
        ),
      )}
    </span>
  )
}

/** Từ tiếng Anh trên dòng kẻ vở tập viết: đường trên, đường giữa (đứt), đường chân chữ (đỏ). */
export function CopybookWord({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cx('relative inline-block px-[0.35em] font-display leading-[1.25] font-medium tracking-tight', className)}>
      <span aria-hidden className="pointer-events-none absolute inset-x-0 top-[0.14em] border-t border-brand-500/15" />
      <span aria-hidden className="pointer-events-none absolute inset-x-0 top-[0.44em] border-t border-dashed border-brand-500/20" />
      <span aria-hidden className="pointer-events-none absolute inset-x-0 top-[0.86em] border-t-2 border-seal-500/40" />
      <span aria-hidden className="pointer-events-none absolute inset-x-0 top-[1.1em] border-t border-brand-500/15" />
      <span className="relative">{children}</span>
    </span>
  )
}

/** Dấu ngôn ngữ: "A" xanh mực cho tiếng Anh, "中" đỏ son cho tiếng Trung. */
export function LangMark({ lang, size = 'md', label }: { lang: Language; size?: 'sm' | 'md' | 'lg'; label?: string }) {
  const zh = lang === 'zh'
  return (
    <span
      title={zh ? 'Tiếng Trung' : 'Tiếng Anh'}
      className={cx(
        'inline-grid shrink-0 place-items-center rounded-[0.45rem] leading-none font-semibold ring-1 ring-inset',
        zh ? 'bg-seal-500/10 font-zh-display text-seal-600 ring-seal-500/20 dark:text-seal-400' : 'bg-brand-500/10 font-display text-brand-700 italic ring-brand-500/20 dark:text-brand-300',
        size === 'sm' && 'size-5 text-[0.7rem]',
        size === 'md' && 'size-7 text-sm',
        size === 'lg' && 'size-14 rounded-xl text-xl not-italic',
      )}
    >
      {label ?? (zh ? '中' : 'A')}
    </span>
  )
}
