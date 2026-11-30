import { useMemo, useRef, useState } from 'react'
import { FileText, ImageUp, ListPlus, Loader2 } from 'lucide-react'
import { db } from '@/db/db'
import type { Language } from '@/db/types'
import { captureLanguage, splitSentences } from '@/lib/capture'
import { detectLanguage } from '@/lib/detectLanguage'
import { parseSubtitles, type SubtitleCue } from '@/lib/srt'
import { aiWordInfo } from '@/lib/ai'
import { useSettings } from '@/lib/settings'
import { addInboxSentence, findExistingWord, saveUserWord } from '@/features/add/store'
import { prefillWord } from '@/features/add/prefill'
import { DeckSelect, useDeckChoice } from '@/features/add/DeckSelect'
import { moveToDeck } from '@/features/manage/store'
import { Button, Card, ProgressBar, cx, inputClass, selectClass } from '@/components/ui'

// ───────────────────────────── Thêm hàng loạt từ ─────────────────────────────

export function BulkWords() {
  const settings = useSettings()
  const [text, setText] = useState('')
  const [progress, setProgress] = useState<number | null>(null)
  const [log, setLog] = useState<{ word: string; status: 'added' | 'exists' | 'error'; note?: string }[]>([])
  const { deckId, setDeckId, decks, target } = useDeckChoice()

  const run = async () => {
    const words = [...new Set(text.split(/\n|,|，|、/).map((w) => w.trim()).filter(Boolean))]
    setLog([])
    setProgress(0)
    for (let i = 0; i < words.length; i++) {
      const w = words[i]
      const lang = detectLanguage(w)
      try {
        if (lang === 'unknown') throw new Error('không nhận diện được ngôn ngữ')
        const found = await findExistingWord(lang, w)
        if (found) {
          // Đã chọn bộ riêng → chuyển cả từ đã có vào bộ đó
          const to = target(lang)
          const move = !!deckId && to === deckId && found.deckId !== to
          if (move) await moveToDeck('words', found.id, found.deckId, to)
          setLog((l) => [...l, { word: w, status: 'exists', note: move ? `đã có — chuyển vào “${decks?.find((d) => d.id === to)?.title}”` : undefined }])
        } else {
          const { draft } = await prefillWord(w, lang)
          if (!draft.meaningVi && settings.apiKeys.claude) {
            const info = await aiWordInfo(settings.apiKeys.claude, settings.aiModel, { word: w, language: lang, pinyin: draft.pinyin })
            Object.assign(draft, {
              meaningVi: info.meaningVi,
              meaningEn: draft.meaningEn.length ? draft.meaningEn : [info.meaningEn],
              ipa: draft.ipa || info.ipa || undefined,
              pos: draft.pos.length ? draft.pos : [info.pos],
              hanViet: draft.hanViet || info.hanViet || undefined,
              usageNote: draft.usageNote || info.usageNote,
              emoji: draft.emoji || info.emoji,
              isAbstract: info.isAbstract,
              enriched: true,
            })
          }
          await saveUserWord(draft, [], { inbox: true, deckId: target(lang) })
          setLog((l) => [...l, { word: w, status: 'added', note: draft.meaningVi || 'chưa có nghĩa' }])
        }
      } catch (e) {
        setLog((l) => [...l, { word: w, status: 'error', note: (e as Error).message }])
      }
      setProgress((i + 1) / words.length)
    }
    setText('')
  }

  const added = log.filter((l) => l.status === 'added').length
  return (
    <Card className="space-y-3">
      <h3 className="flex items-center gap-2 font-semibold">
        <ListPlus className="size-5 text-brand-500" /> Thêm nhiều từ cùng lúc
      </h3>
      <p className="text-sm text-ink-500">Mỗi dòng một từ (tiếng Anh hoặc tiếng Trung). Từ sẽ vào Inbox để bạn duyệt, chọn câu ví dụ và ảnh sau.</p>
      <DeckSelect decks={decks} value={deckId} onChange={setDeckId} />
      <textarea className={cx(inputClass, 'min-h-32 font-mono')} value={text} onChange={(e) => setText(e.target.value)} placeholder={'gaslight\nburnout\n内卷\n躺平'} aria-label="Danh sách từ" />
      <Button onClick={run} disabled={!text.trim() || (progress !== null && progress < 1)}>
        {progress !== null && progress < 1 ? <Loader2 className="size-4 animate-spin" /> : <ListPlus className="size-4" />} Xử lý và đưa vào Inbox
      </Button>
      {progress !== null && <ProgressBar value={progress} label="Tiến độ" />}
      {log.length > 0 && (
        <>
          <p className="text-sm text-ink-500" role="status">
            Đã thêm {added} từ vào Inbox · {log.filter((l) => l.status === 'exists').length} từ đã có · {log.filter((l) => l.status === 'error').length} lỗi
          </p>
          <ul className="max-h-60 space-y-1 overflow-auto text-sm">
            {log.map((l) => (
              <li key={l.word} className="flex gap-2">
                <span>{l.status === 'added' ? '✅' : l.status === 'exists' ? '📗' : '⚠️'}</span>
                <strong>{l.word}</strong>
                <span className="text-ink-500">{l.status === 'exists' ? (l.note ?? 'đã có trong kho') : l.note}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </Card>
  )
}

// ───────────────────────────── Chọn câu rồi đưa vào Inbox ─────────────────────────────

interface Candidate {
  key: string
  text: string
  timestamp?: string
}

function CandidateList({
  items,
  onAdd,
}: {
  items: Candidate[]
  onAdd: (picked: Candidate[]) => Promise<void>
}) {
  const [picked, setPicked] = useState<Set<string>>(new Set())
  const [filter, setFilter] = useState('')
  const [busy, setBusy] = useState(false)
  const shown = items.filter((c) => !filter || c.text.toLowerCase().includes(filter.toLowerCase()))
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <input className={cx(inputClass, 'max-w-xs py-2 text-sm')} placeholder="Lọc câu…" value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Lọc câu" />
        <span className="text-sm text-ink-500">
          Đã chọn {picked.size}/{items.length}
        </span>
        <Button
          disabled={!picked.size || busy}
          onClick={async () => {
            setBusy(true)
            await onAdd(items.filter((c) => picked.has(c.key)))
            setPicked(new Set())
            setBusy(false)
          }}
          className="ml-auto"
        >
          {busy && <Loader2 className="size-4 animate-spin" />} Thêm {picked.size || ''} câu vào Inbox
        </Button>
      </div>
      <ul className="max-h-[28rem] space-y-1 overflow-auto rounded-2xl border border-ink-200 p-2 dark:border-ink-700">
        {shown.map((c) => (
          <li key={c.key}>
            <label className={cx('flex cursor-pointer items-start gap-3 rounded-xl px-2 py-1.5', picked.has(c.key) ? 'bg-brand-50 dark:bg-brand-500/10' : 'hover:bg-ink-50 dark:hover:bg-ink-800')}>
              <input
                type="checkbox"
                className="mt-1 size-4 accent-brand-500"
                checked={picked.has(c.key)}
                onChange={() =>
                  setPicked((s) => {
                    const n = new Set(s)
                    if (n.has(c.key)) n.delete(c.key)
                    else n.add(c.key)
                    return n
                  })
                }
              />
              {c.timestamp && <span className="shrink-0 font-mono text-xs text-ink-400 tabular-nums">{c.timestamp}</span>}
              <span className={cx(detectLanguage(c.text) === 'zh' && 'font-zh')}>{c.text}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  )
}

// ───────────────────────────── Phụ đề .srt ─────────────────────────────

export function SubtitleImport() {
  const [cues, setCues] = useState<SubtitleCue[] | null>(null)
  const [title, setTitle] = useState('')
  const [msg, setMsg] = useState<string | null>(null)

  const load = async (file: File | undefined) => {
    if (!file) return
    const content = await file.text()
    const parsed = parseSubtitles(content)
    setCues(parsed)
    setTitle(file.name.replace(/\.(srt|vtt)$/i, '').replace(/[._]/g, ' '))
    setMsg(parsed.length ? null : 'Không đọc được câu thoại nào. File có đúng định dạng .srt/.vtt không?')
  }

  return (
    <Card className="space-y-3">
      <h3 className="flex items-center gap-2 font-semibold">
        <FileText className="size-5 text-brand-500" /> Nhập phụ đề phim (.srt, .vtt)
      </h3>
      <input type="file" accept=".srt,.vtt,text/plain" onChange={(e) => load(e.target.files?.[0])} className="text-sm" aria-label="Chọn file phụ đề" />
      {cues && cues.length > 0 && (
        <>
          <label className="block text-sm">
            <span className="text-ink-500">Tên phim / tập (ghi vào nguồn của câu)</span>
            <input className={cx(inputClass, 'mt-1 py-2')} value={title} onChange={(e) => setTitle(e.target.value)} />
          </label>
          <CandidateList
            items={cues.map((c) => ({ key: String(c.index), text: c.text, timestamp: c.start }))}
            onAdd={async (picked) => {
              for (const p of picked) await addInboxSentence(p.text, captureLanguage(p.text), { kind: 'movie', title: title || 'Phim', timestamp: p.timestamp })
              setMsg(`Đã thêm ${picked.length} câu vào Inbox ✓`)
            }}
          />
        </>
      )}
      {msg && <p className="text-sm text-ink-500" role="status">{msg}</p>}
    </Card>
  )
}

// ───────────────────────────── OCR ảnh chụp màn hình ─────────────────────────────

const OCR_LANGS: Record<string, { label: string; langs: string[] }> = {
  both: { label: 'Anh + Trung', langs: ['eng', 'chi_sim'] },
  eng: { label: 'Tiếng Anh', langs: ['eng'] },
  chi_sim: { label: 'Tiếng Trung (giản thể)', langs: ['chi_sim'] },
}

export function OcrImport() {
  const [mode, setMode] = useState<keyof typeof OCR_LANGS>('both')
  const [progress, setProgress] = useState<{ status: string; value: number } | null>(null)
  const [text, setText] = useState('')
  const [preview, setPreview] = useState<string | null>(null)
  const [msg, setMsg] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const run = async (file: File | undefined) => {
    if (!file) return
    setMsg(null)
    setText('')
    setPreview(URL.createObjectURL(file))
    setProgress({ status: 'Đang tải bộ nhận dạng chữ…', value: 0 })
    try {
      const { createWorker } = await import('tesseract.js')
      const worker = await createWorker(OCR_LANGS[mode].langs, 1, {
        logger: (m: { status: string; progress: number }) =>
          setProgress({ status: m.status === 'recognizing text' ? 'Đang đọc chữ trong ảnh…' : 'Đang tải dữ liệu nhận dạng…', value: m.progress }),
      })
      const { data } = await worker.recognize(file)
      await worker.terminate()
      // Tesseract hay chèn khoảng trắng giữa các chữ Hán
      setText(data.text.replace(/(\p{Script=Han})\s+(?=\p{Script=Han})/gu, '$1').trim())
      if (!data.text.trim()) setMsg('Không đọc được chữ nào. Thử ảnh rõ hơn hoặc chọn đúng ngôn ngữ.')
    } catch (e) {
      setMsg(navigator.onLine ? `Lỗi nhận dạng: ${(e as Error).message}` : 'Lần đầu dùng OCR cần mạng để tải dữ liệu nhận dạng chữ.')
    } finally {
      setProgress(null)
    }
  }

  const lang: Language = captureLanguage(text, mode === 'chi_sim' ? 'zh' : 'en')
  const sentences = useMemo(() => splitSentences(text, lang), [text, lang])

  return (
    <Card className="space-y-3">
      <h3 className="flex items-center gap-2 font-semibold">
        <ImageUp className="size-5 text-brand-500" /> Đọc chữ từ ảnh chụp màn hình (OCR)
      </h3>
      <p className="text-sm text-ink-500">Lần đầu cần mạng để tải dữ liệu nhận dạng (khoảng 10–20 MB), sau đó trình duyệt sẽ lưu lại.</p>
      <div className="flex flex-wrap gap-2">
        <select className={selectClass} value={mode} onChange={(e) => setMode(e.target.value as keyof typeof OCR_LANGS)} aria-label="Ngôn ngữ trong ảnh">
          {Object.entries(OCR_LANGS).map(([k, v]) => (
            <option key={k} value={k}>
              {v.label}
            </option>
          ))}
        </select>
        <Button variant="secondary" onClick={() => inputRef.current?.click()} disabled={!!progress}>
          <ImageUp className="size-4" /> Chọn ảnh
        </Button>
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => run(e.target.files?.[0])} />
      </div>
      {progress && (
        <div className="space-y-1">
          <p className="text-sm text-ink-500">{progress.status}</p>
          <ProgressBar value={progress.value} label="Tiến độ OCR" />
        </div>
      )}
      {preview && <img src={preview} alt="Ảnh đã chọn" className="max-h-48 rounded-xl" />}
      {text && (
        <>
          <label className="block text-sm">
            <span className="text-ink-500">Kết quả (sửa lại nếu máy đọc sai)</span>
            <textarea className={cx(inputClass, 'mt-1 min-h-28', lang === 'zh' && 'font-zh')} value={text} onChange={(e) => setText(e.target.value)} />
          </label>
          <CandidateList
            key={text}
            items={sentences.map((s, i) => ({ key: `${i}`, text: s }))}
            onAdd={async (picked) => {
              for (const p of picked) await addInboxSentence(p.text, captureLanguage(p.text, lang), { kind: 'other', title: 'Ảnh chụp màn hình' })
              setMsg(`Đã thêm ${picked.length} câu vào Inbox ✓`)
            }}
          />
        </>
      )}
      {msg && <p className="text-sm text-ink-500" role="status">{msg}</p>}
    </Card>
  )
}

/** Số mục đang chờ duyệt trong Inbox (câu + từ). */
export async function inboxCount(): Promise<number> {
  const [s, w] = await Promise.all([db.sentences.where('status').equals('inbox').count(), db.words.filter((x) => !!x.inbox).count()])
  return s + w
}
