/** Mèo mascot pixel-art (src/image) — trang trí, phản ứng theo ngữ cảnh: trang trống, chào buổi, kết thúc phiên. */
import { cx } from './ui'

export type MascotName =
  | 'calendar' | 'calm' | 'celebrate' | 'checklist' | 'coffee' | 'cool' | 'dizzy' | 'empty_box' | 'happy'
  | 'listening' | 'love' | 'paper_plane' | 'proud' | 'reading' | 'sad' | 'search' | 'sleeping' | 'sleepy'
  | 'snack' | 'statistics' | 'streak' | 'study_laptop' | 'surprised' | 'trophy' | 'welcome'

const urls = import.meta.glob<string>('../image/*.png', { eager: true, import: 'default' })

/**
 * motion: float = lắc lư nhẹ liên tục; hop = bật lên khi xuất hiện rồi lắc lư; none = đứng yên.
 * Ảnh chỉ để trang trí nên ẩn với trình đọc màn hình.
 */
export function Mascot({ name, className, motion = 'float' }: { name: MascotName; className?: string; motion?: 'float' | 'hop' | 'none' }) {
  return (
    <img
      src={urls[`../image/${name}.png`]}
      alt=""
      aria-hidden
      draggable={false}
      className={cx(
        'pointer-events-none h-auto select-none [image-rendering:pixelated] drop-shadow-[0_6px_0_rgb(0_0_0/0.06)]',
        motion === 'float' && 'animate-[mascot-float_3.6s_ease-in-out_infinite]',
        motion === 'hop' && 'animate-[mascot-hop_.7s_var(--ease-out-soft)_both,mascot-float_3.6s_ease-in-out_.7s_infinite]',
        className,
      )}
    />
  )
}
