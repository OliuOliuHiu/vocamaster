import { useCallback, useEffect, useState } from 'react'
import { CheckCircle2, XCircle } from 'lucide-react'
import { cx } from './ui'

export interface ToastMessage {
  text: string
  tone: 'ok' | 'error'
}

/** Thông báo ngắn ở cuối màn hình, tự ẩn sau vài giây. */
export function useToast() {
  const [msg, setMsg] = useState<ToastMessage | null>(null)
  useEffect(() => {
    if (!msg) return
    const t = setTimeout(() => setMsg(null), msg.tone === 'error' ? 6000 : 3000)
    return () => clearTimeout(t)
  }, [msg])
  const show = useCallback((text: string, tone: ToastMessage['tone'] = 'ok') => setMsg({ text, tone }), [])
  const node = msg && (
    <div
      role={msg.tone === 'error' ? 'alert' : 'status'}
      className={cx(
        'fixed inset-x-4 bottom-24 z-40 mx-auto flex max-w-md items-start gap-2 rounded-2xl px-4 py-3 shadow-lg md:bottom-8',
        msg.tone === 'ok' ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white',
      )}
    >
      {msg.tone === 'ok' ? <CheckCircle2 className="mt-0.5 size-5 shrink-0" /> : <XCircle className="mt-0.5 size-5 shrink-0" />}
      <span>{msg.text}</span>
    </div>
  )
  return { show, node }
}
