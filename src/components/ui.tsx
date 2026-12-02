import { Mascot, type MascotName } from './Mascot'
import { useEffect, useState, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

export function cx(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(' ')
}

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={cx(
        'rounded-[1.375rem] border-[1.5px] border-edge bg-white p-5 shadow-card dark:bg-ink-900',
        className,
      )}
    >
      {children}
    </div>
  )
}

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'light' | 'sun'

const VARIANTS: Record<Variant, string> = {
  primary: 'pressable bg-brand-600 text-white hover:bg-brand-500 dark:bg-brand-500 dark:hover:bg-brand-400',
  secondary: 'pressable bg-white text-ink-900 hover:bg-ink-100 dark:bg-ink-800 dark:text-ink-50 dark:hover:bg-ink-700',
  ghost: 'text-ink-600 hover:bg-ink-200/60 active:scale-[0.98] dark:text-ink-300 dark:hover:bg-ink-800',
  danger: 'pressable bg-rose-600 text-white hover:bg-rose-500',
  light: 'pressable bg-white text-ink-900 hover:bg-sun-100',
  sun: 'pressable bg-sun-400 text-ink-950 hover:bg-sun-300',
}

export function Button({
  variant = 'primary',
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button
      {...props}
      className={cx(
        'inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2.5 font-bold select-none',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500',
        'disabled:cursor-not-allowed disabled:opacity-40',
        VARIANTS[variant],
        className,
      )}
    />
  )
}

export function Badge({ children, tone = 'indigo' }: { children: ReactNode; tone?: 'indigo' | 'slate' | 'amber' | 'emerald' | 'rose' }) {
  const tones = {
    indigo: 'bg-brand-100 text-brand-800 ring-brand-300 dark:bg-brand-500/15 dark:text-brand-300 dark:ring-brand-500/30',
    slate: 'bg-ink-100 text-ink-700 ring-ink-300 dark:bg-ink-800 dark:text-ink-300 dark:ring-ink-700',
    amber: 'bg-sun-200 text-ink-900 ring-sun-500 dark:bg-sun-500/15 dark:text-sun-300 dark:ring-sun-500/30',
    emerald: 'bg-jade-100 text-jade-700 ring-jade-400 dark:bg-jade-500/15 dark:text-jade-300 dark:ring-jade-500/30',
    rose: 'bg-seal-100 text-seal-700 ring-seal-300 dark:bg-seal-500/15 dark:text-seal-300 dark:ring-seal-500/30',
  }
  return <span className={cx('inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset', tones[tone])}>{children}</span>
}

export function PageHeader({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: ReactNode }) {
  return (
    <header className="mb-7 flex flex-wrap items-end justify-between gap-3">
      <div className="max-w-2xl">
        <h1 className="text-[2.4rem] leading-[1.02] md:text-[3.25rem]">
          <span className="bg-[linear-gradient(transparent_62%,var(--color-sun-300)_62%,var(--color-sun-300)_92%,transparent_92%)] dark:bg-[linear-gradient(transparent_62%,color-mix(in_oklch,var(--color-sun-500)_45%,transparent)_62%,color-mix(in_oklch,var(--color-sun-500)_45%,transparent)_92%,transparent_92%)]">{title}</span>
        </h1>
        {subtitle && <p className="mt-2.5 text-pretty text-ink-600 dark:text-ink-400">{subtitle}</p>}
      </div>
      {actions}
    </header>
  )
}

/** mascot: mèo minh họa thay cho ô biểu tượng (icon vẫn dùng khi không có mascot). */
export function EmptyState({ icon, mascot, title, children }: { icon?: ReactNode; mascot?: MascotName; title: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-[1.375rem] border-[1.5px] border-dashed border-ink-400 bg-white/60 px-6 py-14 text-center dark:border-ink-600 dark:bg-ink-900/40">
      {mascot ? (
        <Mascot name={mascot} motion="hop" className="w-36 md:w-44" />
      ) : (
        <div className="grid size-16 -rotate-6 place-items-center rounded-2xl border-[1.5px] border-edge bg-sun-300 text-ink-950 shadow-card [&_svg]:size-8">{icon}</div>
      )}
      <p className="font-display text-2xl">{title}</p>
      {children && <div className="max-w-md text-ink-600 dark:text-ink-400">{children}</div>}
    </div>
  )
}

export function ProgressBar({ value, label, tone = 'brand', thick }: { value: number; label?: string; tone?: 'brand' | 'jade' | 'sun' | 'seal'; thick?: boolean }) {
  const fill = { brand: 'bg-brand-500 dark:bg-brand-400', jade: 'bg-jade-500', sun: 'bg-sun-400', seal: 'bg-seal-500' }[tone]
  const pct = Math.round(Math.min(1, Math.max(0, value)) * 100)
  return (
    <div
      className={cx('w-full overflow-hidden rounded-full border-[1.5px] border-edge bg-white dark:bg-ink-800', thick ? 'h-4' : 'h-3')}
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
    >
      <div className={cx('relative h-full overflow-hidden rounded-full transition-[width] duration-500 ease-out-soft', fill, pct > 0 && pct < 100 && 'border-r-[1.5px] border-edge')} style={{ width: `${pct}%` }}>
        {/* Vệt sáng trên mặt thanh, như men bóng */}
        <span aria-hidden className="absolute inset-x-1 top-[2px] h-[3px] rounded-full bg-white/35" />
      </div>
    </div>
  )
}

/** Vòng tiến độ: dùng cho mục tiêu trong ngày. `children` nằm giữa vòng. */
export function Ring({ value, size = 96, stroke = 10, tone = 'var(--color-jade-500)', children, label }: { value: number; size?: number; stroke?: number; tone?: string; children?: ReactNode; label?: string }) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const v = Math.min(1, Math.max(0, value))
  return (
    <span className="relative inline-grid shrink-0 place-items-center" style={{ width: size, height: size }} role="progressbar" aria-valuenow={Math.round(v * 100)} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} className="stroke-ink-200 dark:stroke-ink-800" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={tone}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - v)}
          className="transition-[stroke-dashoffset] duration-700 ease-out-soft"
        />
      </svg>
      <span className="absolute inset-0 grid place-items-center">{children}</span>
    </span>
  )
}

export const selectClass =
  'min-w-0 max-w-full rounded-xl border-[1.5px] border-edge bg-white px-3 py-2 text-sm font-medium outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/20 dark:bg-ink-900'
export const inputClass =
  'w-full rounded-xl border-[1.5px] border-edge bg-white px-4 py-2.5 outline-none transition placeholder:text-ink-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/20 dark:bg-ink-900'

const MOBILE_QUERY = '(max-width: 639px)'

/** true khi màn hình hẹp (điện thoại), cập nhật khi xoay máy / đổi cỡ cửa sổ. */
export function useIsMobile() {
  const [mobile, setMobile] = useState(() => typeof window !== 'undefined' && window.matchMedia(MOBILE_QUERY).matches)
  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY)
    const on = () => setMobile(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return mobile
}

/**
 * Hàng nút hành động chính. Trên điện thoại nó được ghim ở đáy màn hình (qua portal,
 * để không bị thẻ cha có transform/overflow cắt mất), nên nút luôn bấm được mà không phải cuộn.
 * Trên máy tính nó nằm tại chỗ như bình thường.
 */
export function StickyActions({ children, className }: { children: ReactNode; className?: string }) {
  const mobile = useIsMobile()
  if (!mobile) return <div className={className}>{children}</div>
  return createPortal(
    <div className="fixed inset-x-0 bottom-0 z-30 border-t-[1.5px] border-edge bg-ink-50/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl dark:bg-ink-950/95">
      <div className={cx('mx-auto max-w-2xl', className)}>{children}</div>
    </div>,
    document.body,
  )
}
