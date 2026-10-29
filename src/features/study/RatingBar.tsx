import { cx } from '@/components/ui'
import { RATING_LABEL, type Rating } from './ladder'

const TONE: Record<Rating, string> = {
  1: 'border-rose-300 text-rose-700 hover:bg-rose-50 dark:border-rose-500/40 dark:text-rose-300 dark:hover:bg-rose-500/10',
  2: 'border-amber-300 text-amber-700 hover:bg-amber-50 dark:border-amber-500/40 dark:text-amber-300 dark:hover:bg-amber-500/10',
  3: 'border-emerald-300 text-emerald-700 hover:bg-emerald-50 dark:border-emerald-500/40 dark:text-emerald-300 dark:hover:bg-emerald-500/10',
  4: 'border-sky-300 text-sky-700 hover:bg-sky-50 dark:border-sky-500/40 dark:text-sky-300 dark:hover:bg-sky-500/10',
}
const ACTIVE: Record<Rating, string> = {
  1: 'bg-rose-500 border-rose-500 text-white hover:bg-rose-600',
  2: 'bg-amber-500 border-amber-500 text-white hover:bg-amber-600',
  3: 'bg-emerald-500 border-emerald-500 text-white hover:bg-emerald-600',
  4: 'bg-sky-500 border-sky-500 text-white hover:bg-sky-600',
}

/** Bốn mức FSRS; mức gợi ý được tô đậm, Enter/Space để chấp nhận. */
export function RatingBar({ suggested, onRate, disabled }: { suggested: Rating; onRate: (r: Rating) => void; disabled?: boolean }) {
  return (
    <div>
      <div className="grid grid-cols-4 gap-2" role="group" aria-label="Tự chấm mức nhớ">
        {([1, 2, 3, 4] as Rating[]).map((r) => (
          <button
            key={r}
            disabled={disabled}
            onClick={() => onRate(r)}
            className={cx(
              'flex flex-col items-center rounded-2xl border-2 px-2 py-2.5 font-semibold transition disabled:opacity-50',
              r === suggested ? cx(ACTIVE[r], 'shadow-md') : TONE[r],
            )}
            aria-pressed={r === suggested}
          >
            {RATING_LABEL[r]}
            <span className="text-xs font-normal opacity-75">phím {r}</span>
          </button>
        ))}
      </div>
      <p className="mt-2 text-center text-xs text-slate-500">
        Gợi ý: <strong>{RATING_LABEL[suggested]}</strong> — Enter/Space để chấp nhận, hoặc chọn mức khác. Trên điện thoại: vuốt phải để chấp nhận, vuốt trái = Quên.
      </p>
    </div>
  )
}
