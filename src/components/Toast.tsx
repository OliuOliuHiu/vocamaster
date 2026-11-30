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
        'fixed inset-x-4 bottom-28 z-40 mx-auto flex max-w-md animate-[rise_.3s_var(--ease-out-soft)] items-start gap-2 rounded-2xl px-4 py-3 shadow-lift md:bottom-8',
        msg.tone === 'ok' ? 'bg-ink-900 text-white ring-1 ring-white/10 [&_svg]:text-emerald-400' : 'bg-rose-600 text-white',
      )}
    >
      {msg.tone === 'ok' ? <CheckCircle2 className="mt-0.5 size-5 shrink-0" /> : <XCircle className="mt-0.5 size-5 shrink-0" />}
      <span>{msg.text}</span>
    </div>
  )
  return { show, node }
}
