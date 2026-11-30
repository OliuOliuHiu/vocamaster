import { useState } from 'react'
import { ChevronDown, VolumeX, X } from 'lucide-react'
import type { Language } from '@/lib/data-schema'
import { cx } from './ui'

const KEY = 'vm:speech-notice-dismissed'

function readDismissed(): string[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '[]')
  } catch {
    return []
  }
}

function saveDismissed(list: string[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list))
  } catch {
    /* chế độ ẩn danh: chỉ ẩn trong phiên này */
  }
}

const HOW_TO: Record<Language, { os: string; steps: string }[]> = {
  en: [
    { os: 'Windows', steps: 'Cài đặt → Thời gian và ngôn ngữ → Giọng nói → Thêm giọng → English (United States).' },
    { os: 'macOS', steps: 'Cài đặt hệ thống → Trợ năng → Nội dung được đọc → Giọng hệ thống → Quản lý giọng → English.' },
    { os: 'Android', steps: 'Cài “Dịch vụ chuyển văn bản thành giọng nói của Google” → Cài đặt → Cài đặt dữ liệu giọng nói → English.' },
    { os: 'iPhone/iPad', steps: 'Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói → English → tải một giọng.' },
    { os: 'Linux', steps: 'Dùng Chrome hoặc Edge (có giọng online), hoặc cài speech-dispatcher + espeak-ng.' },
  ],
  zh: [
    { os: 'Windows', steps: 'Cài đặt → Thời gian và ngôn ngữ → Giọng nói → Thêm giọng → 中文(简体).' },
    { os: 'macOS', steps: 'Cài đặt hệ thống → Trợ năng → Nội dung được đọc → Giọng hệ thống → Quản lý giọng → Chinese (Mainland).' },
    { os: 'Android', steps: 'Cài “Dịch vụ chuyển văn bản thành giọng nói của Google” → Cài đặt dữ liệu giọng nói → 中文 (中国).' },
    { os: 'iPhone/iPad', steps: 'Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói → Chinese → tải một giọng.' },
  ],
}

/**
 * Báo máy thiếu giọng đọc: một dòng gọn, mở ra xem cách cài theo hệ điều hành,
 * bấm ✕ thì không hiện lại cho ngôn ngữ đó.
 */
export function SpeechNotice({ message, language }: { message: string; language: Language }) {
  const [dismissed, setDismissed] = useState(readDismissed)
  const [open, setOpen] = useState(false)
  if (dismissed.includes(language)) return null
  const title = message.split('.')[0]
  return (
    <div className="mb-3 rounded-xl bg-amber-50 text-sm text-amber-900 ring-1 ring-amber-200/70 dark:bg-amber-500/10 dark:text-amber-100 dark:ring-amber-500/20">
      <div className="flex items-center gap-2 py-1.5 pr-1.5 pl-3">
        <VolumeX className="size-4 shrink-0" aria-hidden />
        <button className="flex min-w-0 flex-1 items-center gap-1 text-left font-medium" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
          <span className="truncate">{title}</span>
          <ChevronDown className={cx('size-4 shrink-0 transition-transform', open && 'rotate-180')} aria-hidden />
          <span className="sr-only">Xem cách cài</span>
        </button>
        <button
          className="grid size-8 shrink-0 place-items-center rounded-lg hover:bg-amber-100 dark:hover:bg-amber-500/15"
          onClick={() => {
            const next = [...dismissed, language]
            saveDismissed(next)
            setDismissed(next)
          }}
          aria-label="Ẩn thông báo này"
        >
          <X className="size-4" />
        </button>
      </div>
      {open && (
        <dl className="grid gap-1.5 border-t border-amber-200/70 px-3 py-2.5 dark:border-amber-500/20">
          {(HOW_TO[language] ?? []).map((h) => (
            <div key={h.os}>
              <dt className="inline font-semibold">{h.os}: </dt>
              <dd className="inline">{h.steps}</dd>
            </div>
          ))}
          <p className="mt-1 text-xs opacity-80">Không có giọng đọc thì vẫn học được: app hiện chữ và phiên âm thay cho âm thanh.</p>
        </dl>
      )}
    </div>
  )
}

const ROBOTIC_KEY = 'robotic'

/** Báo giọng đọc của trình duyệt là loại máy móc (espeak…), khuyên mở bằng Edge/Chrome. Ẩn được. */
export function RoboticVoiceNotice() {
  const [dismissed, setDismissed] = useState(() => readDismissed().includes(ROBOTIC_KEY))
  if (dismissed) return null
  return (
    <div className="mb-3 flex items-start gap-2 rounded-xl bg-amber-50 py-2 pr-1.5 pl-3 text-sm text-amber-900 ring-1 ring-amber-200/70 dark:bg-amber-500/10 dark:text-amber-100 dark:ring-amber-500/20">
      <VolumeX className="mt-0.5 size-4 shrink-0" aria-hidden />
      <p className="flex-1">
        Giọng đọc của trình duyệt này nghe rè, dễ sai thanh điệu. Mở app bằng <strong>Microsoft Edge</strong> hoặc <strong>Chrome</strong> để có giọng tự nhiên.
      </p>
      <button
        className="grid size-7 shrink-0 place-items-center rounded-lg hover:bg-amber-100 dark:hover:bg-amber-500/15"
        onClick={() => {
          saveDismissed([...readDismissed(), ROBOTIC_KEY])
          setDismissed(true)
        }}
        aria-label="Ẩn thông báo này"
      >
        <X className="size-4" />
      </button>
    </div>
  )
}
