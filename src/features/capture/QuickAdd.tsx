import { useState } from 'react'
import { ClipboardPaste, Inbox, Loader2 } from 'lucide-react'
import { captureLanguage, cleanCaptured, splitSentences } from '@/lib/capture'
import { addCaptured } from './addCaptured'
import { Button, cx, inputClass } from '@/components/ui'

/** Ô "Thêm nhanh": dán câu gặp ngoài đời → vào Inbox chờ duyệt. */
export function QuickAdd({ compact, onAdded }: { compact?: boolean; onAdded?: (n: number) => void }) {
  const [text, setText] = useState('')
  const [source, setSource] = useState('')
  const [split, setSplit] = useState(false)
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<string | null>(null)

  const paste = async () => {
    try {
      const t = await navigator.clipboard.readText()
      if (t) setText(t)
    } catch {
      setMsg('Trình duyệt không cho đọc clipboard — hãy dán bằng Ctrl+V / giữ ô nhập → Dán.')
    }
  }

  const add = async () => {
    const clean = text.trim()
    if (!clean) return
    setBusy(true)
    setMsg(null)
    try {
      const lang = captureLanguage(clean)
      const parts = split ? splitSentences(clean, lang) : [cleanCaptured(clean)]
      const src = source.trim()
        ? /^https?:\/\//.test(source.trim())
          ? { kind: 'url' as const, url: source.trim(), title: new URL(source.trim()).hostname }
          : { kind: 'other' as const, title: source.trim() }
        : undefined
      const kinds = []
      for (const p of parts) kinds.push(await addCaptured(p, captureLanguage(p, lang), src))
      setText('')
      setMsg(
        kinds.length === 1 && kinds[0] !== 'sentence'
          ? kinds[0] === 'word'
            ? 'Đã thêm từ vào Inbox (có nghĩa gợi ý) ✓'
            : 'Từ này đã có trong kho'
          : `Đã thêm ${parts.length} câu vào Inbox ✓`,
      )
      onAdded?.(parts.length)
    } catch (e) {
      setMsg(`Không thêm được: ${(e as Error).message}`)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="space-y-2">
      <textarea
        className={cx(inputClass, 'min-h-20 resize-y', compact && 'min-h-14')}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => (e.ctrlKey || e.metaKey) && e.key === 'Enter' && add()}
        placeholder="Dán câu bạn vừa gặp (phim, bài báo, tin nhắn…)"
        aria-label="Câu cần thêm"
      />
      {!compact && (
        <div className="flex flex-wrap items-center gap-3">
          <input className={cx(inputClass, 'max-w-sm py-2 text-sm')} value={source} onChange={(e) => setSource(e.target.value)} placeholder="Nguồn (tên phim, link…) — không bắt buộc" aria-label="Nguồn" />
          <label className="flex items-center gap-2 text-sm text-ink-600 dark:text-ink-300">
            <input type="checkbox" className="size-4 accent-brand-500" checked={split} onChange={(e) => setSplit(e.target.checked)} /> Tách đoạn thành nhiều câu
          </label>
        </div>
      )}
      <div className="flex flex-wrap items-center gap-2">
        <Button onClick={add} disabled={!text.trim() || busy}>
          {busy ? <Loader2 className="size-4 animate-spin" /> : <Inbox className="size-4" />} Thêm vào Inbox
        </Button>
        <Button variant="ghost" onClick={paste}>
          <ClipboardPaste className="size-4" /> Dán từ clipboard
        </Button>
        {msg && <span className="text-sm text-ink-500" role="status">{msg}</span>}
      </div>
    </div>
  )
}
