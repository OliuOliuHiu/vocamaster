import { useState } from 'react'
import { Check, X } from 'lucide-react'
import { cx, inputClass } from '@/components/ui'
import { cleanTitle, MAX_TITLE } from './youtube'

/** Ô đổi tên bài: Enter hoặc ✓ để lưu, Esc hoặc ✕ để thôi. Tên trống thì giữ tên cũ. */
export function RenameForm({
  title,
  onSave,
  onCancel,
  zh,
  className,
}: {
  title: string
  onSave: (t: string) => void
  onCancel: () => void
  zh?: boolean
  className?: string
}) {
  const [value, setValue] = useState(title)
  const save = () => {
    const t = cleanTitle(value)
    if (t && t !== title) onSave(t)
    else onCancel()
  }
  return (
    <form
      className={cx('flex items-center gap-2', className)}
      onSubmit={(e) => {
        e.preventDefault()
        save()
      }}
    >
      <input
        autoFocus
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => e.key === 'Escape' && onCancel()}
        onFocus={(e) => e.target.select()}
        maxLength={MAX_TITLE}
        className={cx(inputClass, 'min-w-0 flex-1 py-2', zh && 'font-zh')}
        aria-label="Tên bài"
      />
      <button type="submit" className="grid size-9 shrink-0 place-items-center rounded-full bg-jade-300 text-ink-950" aria-label="Lưu tên">
        <Check className="size-4" strokeWidth={2.6} />
      </button>
      <button
        type="button"
        onClick={onCancel}
        className="grid size-9 shrink-0 place-items-center rounded-full text-ink-500 hover:bg-ink-100 dark:hover:bg-ink-800"
        aria-label="Thôi đổi tên"
      >
        <X className="size-4" />
      </button>
    </form>
  )
}
