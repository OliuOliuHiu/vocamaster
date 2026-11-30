import { Check, Flame } from 'lucide-react'
import type { LevelInfo } from '@/features/stats/level'
import { cx } from './ui'

/** Ngọn lửa chuỗi ngày: cháy (đỏ son, lay nhẹ) khi chuỗi còn sống, xám khi chưa có. */
export function StreakFlame({ on, className }: { on: boolean; className?: string }) {
  return (
    <Flame
      aria-hidden
      className={cx(
        'origin-bottom',
        on ? 'animate-[flicker_1.6s_ease-in-out_infinite] fill-sun-400 text-seal-500' : 'text-ink-400',
        className,
      )}
      strokeWidth={2.2}
    />
  )
}

/** Con dấu một ngày học: đã học thì dập dấu son hơi lệch; hôm nay chưa học thì ô chờ nhấp nháy. */
export function DayStamp({ done, today, index = 0, fresh }: { done: boolean; today?: boolean; index?: number; fresh?: boolean }) {
  // Mỗi dấu lệch một góc khác nhau, như đóng bằng tay
  const rot = [-9, 6, -4, 10, -7, 5, -11][index % 7]
  if (done) {
    return (
      <span
        className={cx(
          'grid size-9 place-items-center rounded-[0.6rem] border-2 border-seal-600 bg-seal-500 text-white',
          fresh && 'animate-[stamp-in_.55s_var(--ease-out-soft)_both]',
        )}
        style={{ transform: `rotate(${rot}deg)`, ['--stamp-rot' as string]: `${rot}deg` }}
      >
        <Check className="size-4" strokeWidth={3.5} aria-hidden />
      </span>
    )
  }
  return (
    <span
      className={cx(
        'grid size-9 place-items-center rounded-[0.6rem] border-2 border-dashed',
        today ? 'animate-[pulse-ring_1.6s_ease-out_infinite] border-sun-400 bg-sun-400/15' : 'border-white/25',
      )}
    />
  )
}

/** Triện danh hiệu: chữ Hán của bậc khoa cử trong ô son. */
export function RankSeal({ level, size = 'md', className }: { level: LevelInfo; size?: 'sm' | 'md' | 'lg'; className?: string }) {
  return (
    <span
      aria-hidden
      className={cx(
        'inline-grid shrink-0 -rotate-6 place-items-center border-[1.5px] border-edge bg-seal-500 font-zh-display leading-none font-semibold text-white',
        size === 'sm' && 'size-8 rounded-lg text-base shadow-[0_2px_0_var(--color-edge)]',
        size === 'md' && 'size-11 rounded-xl text-2xl shadow-card',
        size === 'lg' && 'size-20 rounded-2xl text-5xl shadow-lift',
        className,
      )}
    >
      {level.mark}
    </span>
  )
}

/** Thanh điểm kinh nghiệm của cấp hiện tại. */
export function XpBar({ level, className }: { level: LevelInfo; className?: string }) {
  return (
    <div
      className={cx('h-3 w-full overflow-hidden rounded-full border-[1.5px] border-edge bg-white dark:bg-ink-800', className)}
      role="progressbar"
      aria-valuenow={level.into}
      aria-valuemin={0}
      aria-valuemax={level.span}
      aria-label={`Điểm kinh nghiệm cấp ${level.level}`}
    >
      <div className="relative h-full rounded-full bg-sun-400 transition-[width] duration-700 ease-out-soft" style={{ width: `${Math.max(level.into ? 6 : 0, level.progress * 100)}%` }}>
        <span aria-hidden className="absolute inset-x-1 top-[2px] h-[3px] rounded-full bg-white/50" />
      </div>
    </div>
  )
}
