import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { CheckCircle2, Loader2, XCircle } from 'lucide-react'
import { captureLanguage, cleanCaptured } from '@/lib/capture'
import { addCaptured } from '@/features/capture/addCaptured'
import type { SentenceSource } from '@/db/types'
import { Button, Card } from '@/components/ui'

/**
 * Nhận câu từ bookmarklet, Web Share Target (Android) hoặc Shortcuts (iPhone):
 *   /share?text=…&url=…&title=…
 */
export default function ShareReceiverPage() {
  const [params] = useSearchParams()
  const [state, setState] = useState<'saving' | 'saved' | 'empty' | 'error'>('saving')
  const [saved, setSaved] = useState('')
  const done = useRef(false)

  useEffect(() => {
    if (done.current) return
    done.current = true
    const rawText = params.get('text') ?? ''
    const url = params.get('url') ?? rawText.match(/https?:\/\/\S+/)?.[0] ?? ''
    const title = params.get('title') ?? ''
    // Android hay gửi kèm link trong text — bỏ link khỏi câu
    const text = cleanCaptured(rawText.replace(/https?:\/\/\S+/g, '')) || (rawText ? '' : cleanCaptured(title))
    if (!text) return setState('empty')
    const source: SentenceSource | undefined = url ? { kind: 'url', url, title: title || new URL(url).hostname } : title ? { kind: 'other', title } : undefined
    addCaptured(text, captureLanguage(text), source)
      .then((kind) => {
        setSaved(kind === 'exists' ? `${text} — đã có trong kho` : text)
        setState('saved')
      })
      .catch(() => setState('error'))
  }, [params])

  return (
    <div className="mx-auto flex min-h-dvh max-w-md items-center px-4">
      <Card className="w-full space-y-4 text-center">
        {state === 'saving' && (
          <p className="flex items-center justify-center gap-2 text-ink-500">
            <Loader2 className="size-5 animate-spin" /> Đang lưu…
          </p>
        )}
        {state === 'saved' && (
          <>
            <CheckCircle2 className="mx-auto size-12 text-emerald-500" />
            <p className="text-lg font-semibold">Đã lưu vào Inbox</p>
            <p className="rounded-xl bg-ink-50 px-3 py-2 dark:bg-ink-800">{saved}</p>
          </>
        )}
        {state === 'empty' && (
          <>
            <XCircle className="mx-auto size-12 text-amber-500" />
            <p>Không có câu nào được gửi tới. Hãy bôi đen một câu rồi chia sẻ lại.</p>
          </>
        )}
        {state === 'error' && (
          <>
            <XCircle className="mx-auto size-12 text-rose-500" />
            <p>Không lưu được câu. Thử lại nhé.</p>
          </>
        )}
        <div className="flex justify-center gap-2">
          <Link to="/add?tab=inbox">
            <Button variant="secondary">Mở Inbox</Button>
          </Link>
          {window.opener && <Button onClick={() => window.close()}>Đóng cửa sổ</Button>}
        </div>
      </Card>
    </div>
  )
}
