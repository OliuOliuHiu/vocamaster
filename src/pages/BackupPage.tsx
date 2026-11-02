import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { ArrowLeft, Download, FileUp, Loader2, Upload } from 'lucide-react'
import { exportAnki, exportBackup, importBackup, importWordsCsv } from '@/features/backup/backup'
import { useToast } from '@/components/Toast'
import { Button, Card, PageHeader, ProgressBar, cx, inputClass, selectClass } from '@/components/ui'

function download(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
const today = () => new Date().toISOString().slice(0, 10)

export default function BackupPage() {
  const toast = useToast()
  const [busy, setBusy] = useState<string | null>(null)
  const [withKeys, setWithKeys] = useState(false)
  const [mode, setMode] = useState<'merge' | 'replace'>('merge')
  const [confirmReplace, setConfirmReplace] = useState(false)
  const [ankiWhat, setAnkiWhat] = useState<'words' | 'sentences'>('words')
  const [ankiLang, setAnkiLang] = useState<'all' | 'en' | 'zh'>('all')
  const [csv, setCsv] = useState('')
  const [progress, setProgress] = useState<number | null>(null)
  const restoreRef = useRef<HTMLInputElement>(null)
  const csvRef = useRef<HTMLInputElement>(null)

  const run = async (name: string, fn: () => Promise<void>) => {
    setBusy(name)
    try {
      await fn()
    } catch (e) {
      toast.show((e as Error).message, 'error')
    } finally {
      setBusy(null)
    }
  }

  return (
    <>
      <Link to="/cai-dat" className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-indigo-600">
        <ArrowLeft className="size-4" /> Cài đặt
      </Link>
      <PageHeader title="Sao lưu và nhập/xuất" subtitle="Dữ liệu học chỉ nằm trong trình duyệt này — hãy sao lưu định kỳ, nhất là trước khi xóa dữ liệu trình duyệt hoặc đổi máy." />

      <div className="space-y-4">
        <Card className="space-y-3">
          <h2 className="font-semibold">Sao lưu toàn bộ (JSON)</h2>
          <p className="text-sm text-slate-500">Gồm từ, câu, deck, tiến độ học, lịch sử ôn, ảnh và cài đặt.</p>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" className="size-4 accent-indigo-500" checked={withKeys} onChange={(e) => setWithKeys(e.target.checked)} />
            Kèm API key (chỉ chọn nếu file được cất ở nơi an toàn)
          </label>
          <Button
            onClick={() => run('export', async () => download(await exportBackup({ includeApiKeys: withKeys }), `vocamaster-sao-luu-${today()}.json`))}
            disabled={!!busy}
          >
            {busy === 'export' ? <Loader2 className="size-4 animate-spin" /> : <Download className="size-4" />} Tải bản sao lưu
          </Button>
        </Card>

        <Card className="space-y-3">
          <h2 className="font-semibold">Khôi phục từ bản sao lưu</h2>
          <div className="flex flex-wrap gap-3 text-sm">
            <label className="flex items-center gap-2">
              <input type="radio" name="mode" checked={mode === 'merge'} onChange={() => setMode('merge')} className="accent-indigo-500" /> Gộp với dữ liệu hiện có
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" name="mode" checked={mode === 'replace'} onChange={() => setMode('replace')} className="accent-indigo-500" /> Thay thế toàn bộ
            </label>
          </div>
          {mode === 'replace' && (
            <label className="flex items-center gap-2 rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-800 dark:bg-rose-500/10 dark:text-rose-200">
              <input type="checkbox" className="size-4 accent-rose-500" checked={confirmReplace} onChange={(e) => setConfirmReplace(e.target.checked)} />
              Tôi hiểu: mọi dữ liệu hiện tại trong app sẽ bị xóa và thay bằng bản sao lưu.
            </label>
          )}
          <Button variant="secondary" onClick={() => restoreRef.current?.click()} disabled={!!busy || (mode === 'replace' && !confirmReplace)}>
            {busy === 'restore' ? <Loader2 className="size-4 animate-spin" /> : <Upload className="size-4" />} Chọn file sao lưu…
          </Button>
          <input
            ref={restoreRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0]
              e.target.value = ''
              if (f)
                run('restore', async () => {
                  const c = await importBackup(f, mode)
                  toast.show(`Đã khôi phục ${c.words} từ, ${c.sentences} câu, ${c.images} ảnh.`)
                })
            }}
          />
        </Card>

        <Card className="space-y-3">
          <h2 className="font-semibold">Xuất cho Anki (CSV/TSV)</h2>
          <div className="flex flex-wrap gap-2">
            <select className={selectClass} value={ankiWhat} onChange={(e) => setAnkiWhat(e.target.value as 'words' | 'sentences')} aria-label="Loại thẻ">
              <option value="words">Thẻ từ</option>
              <option value="sentences">Thẻ câu</option>
            </select>
            <select className={selectClass} value={ankiLang} onChange={(e) => setAnkiLang(e.target.value as 'all' | 'en' | 'zh')} aria-label="Ngôn ngữ">
              <option value="all">Cả hai ngôn ngữ</option>
              <option value="en">Tiếng Anh</option>
              <option value="zh">Tiếng Trung</option>
            </select>
            <Button
              variant="secondary"
              disabled={!!busy}
              onClick={() =>
                run('anki', async () =>
                  download(new Blob([await exportAnki(ankiWhat, ankiLang)], { type: 'text/tab-separated-values' }), `vocamaster-anki-${ankiWhat}-${today()}.txt`),
                )
              }
            >
              <Download className="size-4" /> Xuất
            </Button>
          </div>
          <p className="text-sm text-slate-500">
            Trong Anki: File → Import → chọn file .txt. Các cột: mặt trước, mặt sau, phiên âm, câu ví dụ, nghĩa câu, tag — Anki tự nhận nhờ dòng tiêu đề.
          </p>
        </Card>

        <Card className="space-y-3">
          <h2 className="font-semibold">Nhập danh sách từ (CSV/TSV, Anki, Excel)</h2>
          <p className="text-sm text-slate-500">
            Mỗi dòng: <code>từ, nghĩa tiếng Việt, câu ví dụ, nghĩa câu</code> (chỉ cột đầu là bắt buộc; phân cách bằng tab, phẩy hoặc chấm phẩy). Thiếu nghĩa thì app tự tra từ điển/bộ dữ liệu.
          </p>
          <textarea className={cx(inputClass, 'min-h-28 font-mono text-sm')} value={csv} onChange={(e) => setCsv(e.target.value)} placeholder={'gaslight\tthao túng tâm lý\n躺平,nằm yên, buông xuôi'} aria-label="Nội dung CSV" />
          <div className="flex flex-wrap gap-2">
            <Button
              disabled={!csv.trim() || !!busy}
              onClick={() =>
                run('csv', async () => {
                  setProgress(0)
                  const r = await importWordsCsv(csv, (d, t) => setProgress(d / t))
                  setProgress(null)
                  setCsv('')
                  toast.show(`Đã thêm ${r.added} từ vào “Từ của tôi”${r.skipped ? ` · bỏ qua ${r.skipped} dòng` : ''}.`)
                })
              }
            >
              {busy === 'csv' ? <Loader2 className="size-4 animate-spin" /> : <FileUp className="size-4" />} Nhập từ
            </Button>
            <Button variant="ghost" onClick={() => csvRef.current?.click()}>
              Chọn file…
            </Button>
            <input ref={csvRef} type="file" accept=".csv,.tsv,.txt,text/plain" className="hidden" onChange={async (e) => setCsv((await e.target.files?.[0]?.text()) ?? '')} />
          </div>
          {progress !== null && <ProgressBar value={progress} label="Tiến độ nhập" />}
        </Card>
      </div>
      {toast.node}
    </>
  )
}
