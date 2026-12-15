import { useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { ClipboardPaste, FileText, KeyRound, Sparkles, Trash2, Upload } from 'lucide-react'
import type { Language } from '@/lib/data-schema'
import { useSettings } from '@/lib/settings'
import { AiError, DEFAULT_MODEL, aiTranscribeYouTube, providerOf } from '@/lib/ai'
import { Button, Card, cx, inputClass, selectClass } from '@/components/ui'
import { Mascot } from '@/components/Mascot'
import { THEME_IDS } from '@/features/topics/themes'
import { deleteVideoLesson, saveVideoLesson, useDictationState, useVideoLessons } from './store'
import { levelLabel, levelsOf } from './types'
import { defaultLevel } from './lesson'
import { buildManualLesson, parseTranscript } from './transcript'
import { buildVideoLesson, formatClock, parseClock, parseStartTime, parseYouTubeId, youtubeThumb, youtubeUrl } from './youtube'

/** Lấy toàn bộ lời đã dán (chỉ ở chế độ tự dán; Gemini giới hạn 3 phút cho đỡ tốn lượt và chép chính xác hơn) */
const ALL = 0
const LENGTHS = [
  { sec: 60, label: '1 phút' },
  { sec: 120, label: '2 phút' },
  { sec: 180, label: '3 phút' },
]

async function chinesePinyin(): Promise<(text: string) => string> {
  const { pinyin } = await import('pinyin-pro')
  return (text) =>
    pinyin(text, { type: 'all' })
      .filter((x) => x.isZh)
      .map((x) => x.pinyin)
      .join(' ')
}

export function YouTubeTab({ language }: { language: Language }) {
  const navigate = useNavigate()
  const settings = useSettings()
  const state = useDictationState()
  const progress = state?.lessons ?? {}
  const videos = (useVideoLessons() ?? []).filter((l) => l.language === language)
  const [url, setUrl] = useState('')
  const [startText, setStartText] = useState('')
  const [pickedLength, setLength] = useState<number | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const key = settings.apiKeys.gemini
  const [pickedMode, setMode] = useState<'ai' | 'paste' | null>(null)
  const mode = pickedMode ?? (key ? 'ai' : 'paste')
  const [script, setScript] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)
  const parsed = useMemo(() => (script.trim() ? parseTranscript(script) : null), [script])

  const model = providerOf(settings.aiModel) === 'gemini' ? settings.aiModel : DEFAULT_MODEL.gemini
  const videoId = parseYouTubeId(url)
  // Để trống = từ đầu video
  const startSec = startText.trim() ? parseClock(startText) : 0
  const length = mode === 'paste' ? (pickedLength ?? ALL) : pickedLength && pickedLength !== ALL ? pickedLength : 120
  const lengthOptions = mode === 'paste' ? [{ sec: ALL, label: 'Toàn bộ' }, ...LENGTHS] : LENGTHS
  const langName = language === 'zh' ? 'tiếng Trung' : 'tiếng Anh'

  const onUrl = (value: string) => {
    setUrl(value)
    setError(null)
    const t = parseStartTime(value)
    if (t !== null) setStartText(formatClock(t))
  }

  const create = async () => {
    if (!videoId || !key || startSec === null) return
    setBusy(true)
    setError(null)
    try {
      const endSec = startSec + length
      const transcript = await aiTranscribeYouTube(key, model, {
        url: youtubeUrl(videoId),
        language,
        startSec,
        endSec,
        levels: levelsOf(language),
        themes: THEME_IDS,
      })
      const toPinyin = language === 'zh' ? await chinesePinyin() : undefined
      const lesson = buildVideoLesson(transcript, { videoId, language, startSec, endSec, toPinyin })
      if (!lesson) {
        setError(`Không nghe thấy lời nói ${langName} trong đoạn ${formatClock(startSec)}–${formatClock(endSec)}. Thử đoạn khác, hoặc đổi ngôn ngữ ở trên.`)
        return
      }
      await saveVideoLesson(lesson)
      navigate(`/learn/dictation/${lesson.id}`)
    } catch (e) {
      setError(e instanceof AiError ? e.message : 'Có lỗi khi tạo bài. Thử lại nhé.')
    } finally {
      setBusy(false)
    }
  }

  const createFromScript = async () => {
    if (startSec === null || !script.trim()) return
    setBusy(true)
    setError(null)
    try {
      const toPinyin = language === 'zh' ? await chinesePinyin() : undefined
      const level = state?.levels[language] ?? defaultLevel(language, [])
      const r = buildManualLesson(script, { language, level, videoId, startSec, lengthSec: length === ALL ? Infinity : length, toPinyin })
      if ('error' in r) {
        setError(r.error)
        return
      }
      await saveVideoLesson(r.lesson)
      navigate(`/learn/dictation/${r.lesson.id}`)
    } finally {
      setBusy(false)
    }
  }

  const readFile = async (file: File | undefined) => {
    if (!file) return
    if (file.size > 2_000_000) {
      setError('File quá lớn. Chọn file phụ đề .srt, .vtt hoặc .txt nhé.')
      return
    }
    setScript(await file.text())
    setError(null)
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Cách lấy lời video">
        {(
          [
            ['ai', 'Dùng AI (Gemini)', 'Tự chép lời, có nghĩa tiếng Việt'],
            ['paste', 'Tự dán lời', 'Không cần API key'],
          ] as const
        ).map(([id, title, sub]) => (
          <button
            key={id}
            role="radio"
            aria-checked={mode === id}
            onClick={() => (setMode(id), setError(null))}
            className={cx(
              'flex flex-col rounded-2xl border-[1.5px] border-edge px-3 py-2 text-left transition',
              mode === id ? 'bg-brand-50 ring-2 ring-brand-600 ring-inset dark:bg-brand-500/15' : 'bg-white dark:bg-ink-900',
            )}
          >
            <span className="font-bold">{title}</span>
            <span className="text-xs text-ink-600 dark:text-ink-400">{sub}</span>
          </button>
        ))}
      </div>

      {mode === 'ai' && !key && (
        <Card className="flex items-start gap-3 bg-sun-100 dark:bg-sun-500/10">
          <KeyRound className="mt-0.5 size-5 shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="font-bold">Cần API key Gemini</p>
            <p className="text-sm text-ink-700 dark:text-ink-300">
              Chỉ Gemini xem được video YouTube để chép lời. Lấy key miễn phí ở Google AI Studio rồi dán vào Cài đặt. Hoặc chọn “Tự dán lời” ở trên.
            </p>
            <Link to="/settings/api-keys" className="mt-2 inline-block text-sm font-bold text-brand-600 hover:underline dark:text-brand-300">
              Mở Cài đặt › API key
            </Link>
          </div>
        </Card>
      )}

      <Card className="flex flex-col gap-3">
        <label className="flex flex-col gap-1.5">
          <span className="font-bold">
            Link video YouTube ({langName}){mode === 'paste' && <span className="font-normal text-ink-500"> · không bắt buộc</span>}
          </span>
          <input
            value={url}
            onChange={(e) => onUrl(e.target.value)}
            inputMode="url"
            autoComplete="off"
            placeholder="https://youtu.be/…"
            className={inputClass}
            disabled={busy}
          />
        </label>
        {url.trim() && !videoId && <p className="text-sm text-seal-600">Link này không phải video YouTube.</p>}

        {videoId && (
          <div className="overflow-hidden rounded-2xl border-[1.5px] border-edge bg-ink-950">
            <iframe
              key={videoId}
              src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0&playsinline=1${startSec ? `&start=${startSec}` : ''}`}
              title="Xem trước video"
              className="aspect-video w-full"
              allow="encrypted-media; picture-in-picture"
              allowFullScreen
            />
          </div>
        )}

        {mode === 'paste' && (
          <div className="flex flex-col gap-2">
            <span className="font-bold">Lời của video</span>
            <textarea
              value={script}
              onChange={(e) => (setScript(e.target.value), setError(null))}
              rows={6}
              placeholder={'Dán bản chép lời hoặc phụ đề vào đây, ví dụ:\n0:05\nHello everyone…\n0:09\nToday we…'}
              className={cx(inputClass, 'resize-y text-sm', language === 'zh' && 'font-zh')}
              disabled={busy}
            />
            <div className="flex flex-wrap items-center gap-2">
              <Button variant="secondary" className="py-1.5 text-sm" onClick={() => fileRef.current?.click()} disabled={busy}>
                <Upload className="size-4" /> Chọn file .srt / .vtt / .txt
              </Button>
              <Button
                variant="ghost"
                className="py-1.5 text-sm"
                disabled={busy}
                onClick={async () => {
                  try {
                    setScript(await navigator.clipboard.readText())
                  } catch {
                    setError('Trình duyệt không cho đọc bộ nhớ tạm. Em bấm giữ ô ở trên rồi chọn Dán nhé.')
                  }
                }}
              >
                <ClipboardPaste className="size-4" /> Dán
              </Button>
              <input ref={fileRef} type="file" accept=".srt,.vtt,.txt,text/plain,text/vtt" hidden onChange={(e) => void readFile(e.target.files?.[0])} />
            </div>
            {parsed && (
              <p className="text-sm text-ink-600 dark:text-ink-300">
                <FileText className="mr-1 inline size-4" />
                Đọc được {parsed.cues.length} đoạn ·{' '}
                {parsed.timed
                  ? videoId
                    ? 'có mốc thời gian, sẽ phát đúng từng câu trong video'
                    : 'có mốc thời gian (dán link ở trên để nghe bằng video)'
                  : 'không có mốc thời gian, app đọc bằng giọng máy'}
              </p>
            )}
            <details className="text-sm text-ink-600 dark:text-ink-400">
              <summary className="cursor-pointer font-semibold">Lấy lời video ở đâu?</summary>
              <ul className="mt-1 list-disc space-y-1 pl-5">
                <li>YouTube trên máy tính: dưới video bấm “…thêm” ở phần mô tả › “Hiện bản chép lời”, bôi đen toàn bộ rồi copy, dán vào đây.</li>
                <li>Hoặc tải file phụ đề .srt/.vtt của video rồi chọn file.</li>
                <li>Không có mốc thời gian (văn bản thường) vẫn được: app đọc bằng giọng máy.</li>
              </ul>
            </details>
          </div>
        )}

        <div className="flex flex-wrap items-end gap-3">
          <label className="flex flex-col gap-1">
            <span className="text-sm font-semibold">Bắt đầu từ</span>
            <input
              value={startText}
              onChange={(e) => setStartText(e.target.value)}
              placeholder="0:00"
              inputMode="numeric"
              className={cx(selectClass, 'w-24 text-center tabular-nums', startSec === null && 'border-seal-500')}
              aria-invalid={startSec === null}
              disabled={busy}
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm font-semibold">Độ dài đoạn</span>
            <select value={length} onChange={(e) => setLength(+e.target.value)} className={selectClass} disabled={busy}>
              {lengthOptions.map((l) => (
                <option key={l.sec} value={l.sec}>
                  {l.label}
                </option>
              ))}
            </select>
          </label>
          {startSec !== null && (
            <span className="pb-2 text-sm text-ink-500 tabular-nums">{length === ALL ? 'đến hết lời đã dán' : `đến ${formatClock(startSec + length)}`}</span>
          )}
        </div>
        {startSec === null && <p className="-mt-1 text-sm text-seal-600">Ghi giờ theo dạng phút:giây, ví dụ 1:30. Để trống là bắt đầu từ đầu video.</p>}

        {mode === 'paste' ? (
          <Button onClick={createFromScript} disabled={busy || !script.trim() || startSec === null} className="py-3">
            <Sparkles className="size-5" /> Tạo bài từ lời đã dán
          </Button>
        ) : busy ? (
          <div className="flex items-center gap-3 rounded-2xl border-[1.5px] border-edge bg-brand-50 p-3 dark:bg-brand-500/10">
            <Mascot name="listening" className="w-14 shrink-0" />
            <p className="text-sm font-semibold">Gemini đang xem video và chép lời… thường mất 20–60 giây.</p>
          </div>
        ) : (
          <Button onClick={create} disabled={!videoId || !key || startSec === null} className="py-3">
            <Sparkles className="size-5" /> Tạo bài chép chính tả
          </Button>
        )}
        {error && <p className="rounded-xl bg-seal-50 p-3 text-sm font-semibold text-seal-700 dark:bg-seal-500/10 dark:text-seal-300">{error}</p>}
        <p className="text-xs text-ink-500">
          {mode === 'ai'
            ? 'Video phải để công khai. Lời được AI chép lại nên thỉnh thoảng có chỗ chưa đúng. Mỗi lần tạo bài dùng một ít lượt Gemini của em.'
            : 'Không có AI nên câu sẽ không kèm nghĩa tiếng Việt; từ để che được chọn tự động.'}
        </p>
      </Card>

      {videos.length > 0 && (
        <section className="flex flex-col gap-2.5">
          <h2 className="font-display text-xl">Bài đã tạo</h2>
          {videos.map((l) => {
            const score = progress[l.id]?.best
            return (
              <div key={l.id} className="flex items-center gap-3 rounded-[1.25rem] border-[1.5px] border-edge bg-white p-2 pr-3 dark:bg-ink-900">
                <Link to={`/learn/dictation/${l.id}`} className="flex min-w-0 flex-1 items-center gap-3">
                  {l.video ? (
                    <img src={youtubeThumb(l.video.id)} alt="" className="aspect-video w-24 shrink-0 rounded-xl border-[1.5px] border-edge object-cover" loading="lazy" />
                  ) : (
                    <span className="grid aspect-video w-24 shrink-0 place-items-center rounded-xl border-[1.5px] border-edge bg-ink-100 dark:bg-ink-800">
                      <FileText className="size-6 text-ink-500" />
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className={cx('block truncate font-bold', language === 'zh' && 'font-zh')}>{l.title}</span>
                    <span className="block truncate text-sm text-ink-600 dark:text-ink-400">
                      {l.titleVi} · ≈ {levelLabel(l.level)}
                      {l.video && ` · ${formatClock(l.video.start)}–${formatClock(l.video.end)}`} · {l.lines.length} câu
                    </span>
                  </span>
                  <span
                    className={cx(
                      'shrink-0 rounded-full border-[1.5px] border-edge px-2.5 py-0.5 text-xs font-extrabold text-ink-950',
                      score === undefined ? 'bg-white dark:bg-ink-800 dark:text-ink-100' : score >= 0.8 ? 'bg-jade-300' : score >= 0.5 ? 'bg-sun-200' : 'bg-seal-200',
                    )}
                  >
                    {score === undefined ? 'Mới' : `${Math.round(score * 100)}%`}
                  </span>
                </Link>
                <button
                  onClick={() => confirm(`Xoá bài “${l.title}”?`) && void deleteVideoLesson(l.id)}
                  className="grid size-9 shrink-0 place-items-center rounded-full text-ink-500 hover:bg-seal-50 hover:text-seal-600"
                  aria-label={`Xoá bài ${l.title}`}
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
            )
          })}
        </section>
      )}
    </div>
  )
}
