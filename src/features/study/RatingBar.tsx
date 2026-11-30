import { cx } from '@/components/ui'
import { RATING_LABEL, type Rating } from './ladder'

const TONE: Record<Rating, string> = {
  1: 'bg-white text-seal-600 hover:bg-seal-100 dark:bg-ink-900 dark:text-seal-300 dark:hover:bg-seal-500/15',
  2: 'bg-white text-sun-600 hover:bg-sun-100 dark:bg-ink-900 dark:text-sun-300 dark:hover:bg-sun-500/15',
  3: 'bg-white text-jade-700 hover:bg-jade-100 dark:bg-ink-900 dark:text-jade-300 dark:hover:bg-jade-500/15',
  4: 'bg-white text-brand-600 hover:bg-brand-100 dark:bg-ink-900 dark:text-brand-300 dark:hover:bg-brand-500/15',
}
const ACTIVE: Record<Rating, string> = {
  1: 'bg-seal-500 text-white hover:bg-seal-400',
  2: 'bg-sun-400 text-ink-950 hover:bg-sun-300',
  3: 'bg-jade-400 text-ink-950 hover:bg-jade-300',
  4: 'bg-brand-500 text-white hover:bg-brand-400',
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
              'pressable flex flex-col items-center rounded-2xl px-2 py-3 font-bold disabled:opacity-50',
              r === suggested ? cx(ACTIVE[r], '[--press:5px]') : cx(TONE[r], '[--press:2px]'),
            )}
            aria-pressed={r === suggested}
          >
            {RATING_LABEL[r]}
            <span className="mt-0.5 hidden text-[0.7rem] font-normal opacity-70 sm:block">phím {r}</span>
          </button>
        ))}
      </div>
      <p className="mt-2.5 text-center text-xs text-pretty text-ink-500 sm:mt-3">
        Gợi ý: <strong>{RATING_LABEL[suggested]}</strong>
        <span className="sm:hidden">. Vuốt thẻ sang phải để chấp nhận, sang trái = Quên.</span>
        <span className="hidden sm:inline">. Enter/Space để chấp nhận, hoặc chọn mức khác.</span>
      </p>
    </div>
  )
}
