import type { ReactNode } from 'react'
import { cx } from './ui'

/** Thẻ lật 3D. `flipped` = hiện mặt sau. */
export function FlipCard({ flipped, front, back, className }: { flipped: boolean; front: ReactNode; back: ReactNode; className?: string }) {
  return (
    <div className={cx('perspective-[1200px]', className)}>
      <div
        className={cx(
          'relative grid transition-transform duration-500 ease-out transform-3d motion-reduce:transition-none',
          flipped && 'rotate-y-180',
        )}
      >
        <div className="col-start-1 row-start-1 backface-hidden" aria-hidden={flipped}>
          {front}
        </div>
        <div className="col-start-1 row-start-1 rotate-y-180 backface-hidden" aria-hidden={!flipped}>
          {back}
        </div>
      </div>
    </div>
  )
}
