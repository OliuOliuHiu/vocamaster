import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { ClipboardPaste, FileText, KeyRound, Pencil, Pin, Sparkles, Trash2, Upload } from 'lucide-react'
import type { Language } from '@/lib/data-schema'
import { useSettings } from '@/lib/settings'
import { AiError, DEFAULT_MODEL, aiTranscribeYouTube, providerOf } from '@/lib/ai'
import { Button, Card, cx, inputClass, selectClass } from '@/components/ui'
import { Mascot } from '@/components/Mascot'
import { THEME_IDS } from '@/features/topics/themes'
import { clearLessonProgress, deleteVideoLesson, MAX_VIDEOS, saveVideoLesson, setVideoPinned, usableProgress, useDictationState, useVideoLessons } from './store'
import { levelLabel, levelsOf, type DictationLesson } from './types'
import { defaultLevel } from './lesson'
import { buildManualLesson, parseTranscript } from './transcript'
import {
  buildVideoLesson,
  cleanTitle,
  fetchVideoTitle,
  formatClock,
  MAX_TITLE,
  parseClock,
  parseStartTime,
  parseYouTubeId,
  suggestLessonTitle,
  youtubeThumb,
  youtubeUrl,
} from './youtube'

/** Lấy toàn bộ lời đã dán (chỉ ở chế độ tự dán; Gemini giới hạn 3 phút cho đỡ tốn lượt và chép chính xác hơn) */
const ALL = 0
/** Gemini chép tối đa chừng này giây mỗi bài */
const AI_MAX = 180
/** Nút nhanh điền "Kết thúc tại" = bắt đầu + chừng này giây */
const QUICK_LENGTHS = [60, 120, 180]

async function chinesePinyin(): Promise<(text: string) => string> {
  const { pinyin } = await import('pinyin-pro')
  return (text) =>
    pinyin(text, { type: 'all' })
      .filter((x) => x.isZh)
      .map((x) => x.pinyin)
      .join(' ')
}

/** Bản nháp ô tạo bài (link, giờ bắt đầu, lời đã dán): chỉ giữ trên máy này, tạo bài xong thì xoá */
const DRAFT_KEY = 'vocamaster:dictation-draft'
/** Lời gốc dài hơn chừng này ký tự thì không lưu kèm bài (giữ dữ liệu đồng bộ gọn) */
const MAX_SOURCE = 200_000
interface Draft {
  url: string
  startText: string
  endText: string
  script: string
  /** Tên em tự gõ; null = dùng tên gợi ý */
  name: string | null
}
const EMPTY_DRAFT: Draft = { url: '', startText: '', endText: '', script: '', name: null }
function readDraft(): Draft {
  try {
    return {
      ...EMPTY_DRAFT,
      ...JSON.parse(localStorage.getItem(DRAFT_KEY) ?? '{}'),
    }
  } catch {
    return EMPTY_DRAFT
  }
}
function writeDraft(d: Draft) {
  try {
    if (d.url || d.startText || d.endText || d.script || d.name) localStorage.setItem(DRAFT_KEY, JSON.stringify(d))
    else localStorage.removeItem(DRAFT_KEY)
  } catch {
    /* hết chỗ hoặc chế độ riêng tư: bỏ qua nháp */
  }
}

export function YouTubeTab({ language }: { language: Language }) {
  const navigate = useNavigate()
  const settings = useSettings()
  const state = useDictationState()
  const progress = state?.lessons ?? {}
  const everyVideo = useVideoLessons() ?? []
  const allVideos = everyVideo.length
  const videos = everyVideo.filter((l) => l.language === language)
  const [draft] = useState(readDraft)
  const [url, setUrl] = useState(draft.url)
  const [startText, setStartText] = useState(draft.startText)
  /** Trống = đến hết lời đã dán (tự dán) hoặc 2 phút (AI) */
  const [endText, setEndText] = useState(draft.endText)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const key = settings.apiKeys.gemini
  const [pickedMode, setMode] = useState<'ai' | 'paste' | null>(null)
  const mode = pickedMode ?? (key ? 'ai' : 'paste')
  const [script, setScript] = useState(draft.script)
  /** Tên em tự gõ; null = chưa sửa, ô tên hiện tên gợi ý */
  const [name, setName] = useState<string | null>(draft.name)
  /** Bài đang sửa: nạp vào ô tạo bài, lưu thì thay bài cũ (giữ id, ngày tạo) */
  const [editing, setEditing] = useState<DictationLesson | null>(null)
  const formRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const t = setTimeout(() => writeDraft({ url, startText, endText, script, name }), 300)
    return () => clearTimeout(t)
  }, [url, startText, endText, script, name])
  const doneDraft = () => {
    writeDraft(EMPTY_DRAFT)
    setUrl('')
    setStartText('')
    setEndText('')
    setScript('')
    setName(null)
  }
  const fileRef = useRef<HTMLInputElement>(null)
  const parsed = useMemo(() => (script.trim() ? parseTranscript(script) : null), [script])

  const model = providerOf(settings.aiModel) === 'gemini' ? settings.aiModel : DEFAULT_MODEL.gemini
  const videoId = parseYouTubeId(url)
  // Để trống = từ đầu video
  const startSec = startText.trim() ? parseClock(startText) : 0
  // Tên video lấy từ YouTube để gợi ý tên bài
  const [videoTitle, setVideoTitle] = useState<{
    id: string
    title: string | null
  } | null>(null)
  useEffect(() => {
    if (!videoId) return
    let alive = true
    void fetchVideoTitle(videoId).then((title) => alive && setVideoTitle({ id: videoId, title }))
    return () => {
      alive = false
    }
  }, [videoId])
  // Kết thúc tại: trống = đến hết (tự dán) hoặc 2 phút (AI)
  const endSec = endText.trim() ? parseClock(endText) : null
  const endProblem =
    endText.trim() && endSec === null
      ? 'Ghi giờ kết thúc theo dạng phút:giây, ví dụ 6:30.'
      : endSec !== null && startSec !== null && endSec <= startSec
        ? 'Giờ kết thúc phải sau giờ bắt đầu.'
        : mode === 'ai' && endSec !== null && startSec !== null && endSec - startSec > AI_MAX
          ? `Dùng AI thì mỗi bài tối đa ${AI_MAX / 60} phút (đỡ tốn lượt Gemini và chép chính xác hơn). Đoạn dài hơn thì dùng "Tự dán lời".`
          : null
  const length = endSec !== null && startSec !== null && endSec > startSec ? endSec - startSec : mode === 'paste' ? ALL : 120
  const timeOk = startSec !== null && !endProblem
  const suggested = suggestLessonTitle(videoId && videoTitle?.id === videoId ? videoTitle.title : null, startSec ?? 0, endSec !== null && !endProblem ? endSec : null)
  const lessonName = cleanTitle(name ?? suggested)
  const langName = language === 'zh' ? 'tiếng Trung' : 'tiếng Anh'

  /** Gắn cách tạo + lời gốc vào bài; khi sửa thì giữ id và ngày tạo của bài cũ */
  const finish = async (lesson: DictationLesson, source: NonNullable<DictationLesson['source']>) => {
    const old = editing
    const done: DictationLesson = {
      ...lesson,
      source: source.text && source.text.length > MAX_SOURCE ? { ...source, text: undefined } : source,
      ...(old ? { id: old.id, ...(lesson.video ? { video: { ...lesson.video, createdAt: old.video?.createdAt ?? lesson.video.createdAt } } : {}) } : {}),
    }
    await saveVideoLesson(done)
    // Đoạn đã đổi: phần đang làm dở không còn khớp
    if (old) await clearLessonProgress(old.id)
    setEditing(null)
    doneDraft()
    navigate(`/learn/dictation/${done.id}`)
  }

  const startEdit = (l: DictationLesson) => {
    if (!editing && (script.trim() || url.trim()) && !confirm('Ô tạo bài đang có nội dung em gõ dở. Bỏ nội dung đó để sửa bài này?')) return
    const src = l.source
    const m = src?.mode ?? (l.lines.some((x) => x.vi) ? 'ai' : 'paste')
    const start = src?.start ?? l.video?.start ?? 0
    setEditing(l)
    setMode(m)
    setUrl(l.video ? youtubeUrl(l.video.id) : '')
    setStartText(start ? formatClock(start) : '')
    const len = src ? src.length : m === 'paste' ? ALL : Math.max(30, Math.round((l.video?.end ?? 0) - (l.video?.start ?? 0)))
    setEndText(len ? formatClock(start + len) : '')
    setName(l.title)
    setScript(src?.text ?? '')
    setError(null)
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  const cancelEdit = () => {
    setEditing(null)
    doneDraft()
  }

  const onUrl = (value: string) => {
    setUrl(value)
    setError(null)
    const t = parseStartTime(value)
    if (t !== null) setStartText(formatClock(t))
  }

  const create = async () => {
    if (!videoId || !key || startSec === null || !timeOk) return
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
      const built = buildVideoLesson(transcript, {
        videoId,
        language,
        startSec,
        endSec,
        toPinyin,
      })
      // Ô tên trống: dùng tên AI đặt theo nội dung
      const lesson = built && lessonName ? { ...built, title: lessonName } : built
      if (!lesson) {
        setError(`Không nghe thấy lời nói ${langName} trong đoạn ${formatClock(startSec)}–${formatClock(endSec)}. Thử đoạn khác, hoặc đổi ngôn ngữ ở trên.`)
        return
      }
      await finish(lesson, { mode: 'ai', start: startSec, length })
    } catch (e) {
      setError(e instanceof AiError ? e.message : 'Có lỗi khi tạo bài. Thử lại nhé.')
    } finally {
      setBusy(false)
    }
  }

  const createFromScript = async () => {
    if (startSec === null || !timeOk || !script.trim()) return
    setBusy(true)
    setError(null)
    try {
      const toPinyin = language === 'zh' ? await chinesePinyin() : undefined
      const level = state?.levels[language] ?? defaultLevel(language, [])
      const r = buildManualLesson(script, {
        language,
        level,
        videoId,
        startSec,
        lengthSec: length === ALL ? Infinity : length,
        toPinyin,
        title: lessonName,
      })
      if ('error' in r) {
        setError(r.error)
        return
      }
      await finish(r.lesson, { mode: 'paste', start: startSec, length, text: script })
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

      <div ref={formRef} className="-mb-4 scroll-mt-20" />
      <Card className="flex flex-col gap-3">
        {editing && (
          <div className="flex items-center gap-2 rounded-xl bg-sun-100 p-3 dark:bg-sun-500/10">
            <Pencil className="size-4 shrink-0 text-amber-700" />
            <p className="min-w-0 flex-1 text-sm">
              Đang sửa bài <b className={cx(language === 'zh' && 'font-zh')}>“{editing.title}”</b>. Đổi giờ bắt đầu, độ dài, tên… rồi bấm Lưu.
            </p>
            <Button variant="ghost" className="shrink-0 py-1 text-sm" onClick={cancelEdit} disabled={busy}>
              Huỷ
            </Button>
          </div>
        )}
        {editing && mode === 'paste' && !editing.source?.text && (
          <p className="rounded-xl bg-brand-50 p-3 text-sm dark:bg-brand-500/10">
            Bài này tạo trước khi app biết lưu lời gốc, nên em dán lại lời của video vào ô bên dưới để cắt đoạn mới nhé. Từ giờ bài mới tạo sẽ tự giữ lời gốc.
          </p>
        )}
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
                  : videoId
                    ? 'chưa có mốc thời gian: tạo bài xong em canh giờ theo video một lần (bấm khi mỗi câu bắt đầu), sau đó nghe đúng lời trong video'
                    : 'không có mốc thời gian và chưa có link, app sẽ đọc bằng giọng máy'}
              </p>
            )}
            <details className="text-sm text-ink-600 dark:text-ink-400">
              <summary className="cursor-pointer font-semibold">Lấy lời video ở đâu?</summary>
              <ul className="mt-1 list-disc space-y-1 pl-5">
                <li>YouTube trên máy tính: dưới video bấm “…thêm” ở phần mô tả › “Hiện bản chép lời”, bôi đen toàn bộ rồi copy, dán vào đây.</li>
                <li>Hoặc tải file phụ đề .srt/.vtt của video rồi chọn file.</li>
                <li>
                  Chỉ có lời, không có mốc thời gian (vd. lời bài hát): vẫn được. Có link thì em canh giờ theo video một lần; không có link thì app đọc bằng giọng máy.
                </li>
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
            <span className="text-sm font-semibold">Kết thúc tại</span>
            <input
              value={endText}
              onChange={(e) => setEndText(e.target.value)}
              placeholder={mode === 'paste' ? 'Hết' : formatClock((startSec ?? 0) + 120)}
              inputMode="numeric"
              className={cx(selectClass, 'w-24 text-center tabular-nums', endProblem && 'border-seal-500')}
              aria-invalid={!!endProblem}
              disabled={busy}
            />
          </label>
          {startSec !== null && !endProblem && (
            <span className="pb-2 text-sm text-ink-500 tabular-nums">
              {length === ALL ? 'đến hết lời đã dán' : `dài ${formatClock(length)}`}
            </span>
          )}
        </div>
        <div className="-mt-1 flex flex-wrap gap-1.5" aria-label="Chọn nhanh giờ kết thúc">
          {QUICK_LENGTHS.map((sec) => (
            <button
              key={sec}
              type="button"
              onClick={() => setEndText(formatClock((startSec ?? 0) + sec))}
              disabled={busy || startSec === null}
              className={cx(
                'rounded-full border-[1.5px] border-edge px-2.5 py-1 text-xs font-bold disabled:opacity-40',
                length === sec ? 'bg-sun-300 text-ink-950' : 'bg-white dark:bg-ink-900',
              )}
            >
              +{sec / 60} phút
            </button>
          ))}
          {mode === 'paste' && (
            <button
              type="button"
              onClick={() => setEndText('')}
              disabled={busy}
              className={cx('rounded-full border-[1.5px] border-edge px-2.5 py-1 text-xs font-bold', length === ALL ? 'bg-sun-300 text-ink-950' : 'bg-white dark:bg-ink-900')}
            >
              Đến hết
            </button>
          )}
        </div>
        {startSec === null && <p className="-mt-1 text-sm text-seal-600">Ghi giờ theo dạng phút:giây, ví dụ 1:30. Để trống là bắt đầu từ đầu video.</p>}
        {endProblem && <p className="-mt-1 text-sm text-seal-600">{endProblem}</p>}

        <label className="flex flex-col gap-1.5">
          <span className="flex items-baseline justify-between gap-2">
            <span className="text-sm font-semibold">Tên bài</span>
            {name !== null && suggested && name !== suggested && (
              <button type="button" onClick={() => setName(null)} className="text-xs font-semibold text-brand-600 hover:underline">
                Dùng tên gợi ý
              </button>
            )}
          </span>
          <input
            value={name ?? suggested}
            onChange={(e) => setName(e.target.value)}
            aria-label="Tên bài"
            maxLength={MAX_TITLE}
            placeholder={mode === 'ai' ? 'Để trống: AI đặt tên theo nội dung' : 'Để trống: lấy câu đầu tiên làm tên'}
            className={inputClass}
            disabled={busy}
          />
          {name === null && suggested && <span className="text-xs text-ink-500">Gợi ý theo tên video, em sửa thoải mái.</span>}
        </label>

        {mode === 'paste' ? (
          <Button onClick={createFromScript} disabled={busy || !script.trim() || !timeOk} className="py-3">
            <Sparkles className="size-5" /> {editing ? 'Lưu thay đổi' : 'Tạo bài từ lời đã dán'}
          </Button>
        ) : busy ? (
          <div className="flex items-center gap-3 rounded-2xl border-[1.5px] border-edge bg-brand-50 p-3 dark:bg-brand-500/10">
            <Mascot name="listening" className="w-14 shrink-0" />
            <p className="text-sm font-semibold">Gemini đang xem video và chép lời… thường mất 20–60 giây.</p>
          </div>
        ) : (
          <Button onClick={create} disabled={!videoId || !key || !timeOk} className="py-3">
            <Sparkles className="size-5" /> {editing ? 'Lưu thay đổi (Gemini chép lại đoạn mới)' : 'Tạo bài chép chính tả'}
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
          {allVideos >= MAX_VIDEOS - 5 && (
            <p className="rounded-xl bg-sun-100 p-3 text-sm text-ink-700 dark:bg-sun-500/10 dark:text-ink-200">
              Đã có {allVideos}/{MAX_VIDEOS} bài. Khi vượt {MAX_VIDEOS}, bài cũ nhất <b>không ghim</b> sẽ tự bị xoá. Bấm <Pin className="inline size-3.5" /> để giữ bài em
              cần.
            </p>
          )}
          {videos.map((l) => {
            const score = progress[l.id]?.best
            const doing = usableProgress(state, l)
            const pinned = state?.pinned?.includes(l.id) ?? false
            return (
              <div
                key={l.id}
                className={cx(
                  'flex flex-col gap-1.5 rounded-[1.25rem] border-[1.5px] border-edge bg-white p-2 dark:bg-ink-900',
                  editing?.id === l.id && 'ring-2 ring-amber-500 ring-offset-2 ring-offset-ink-50 dark:ring-offset-ink-950',
                )}
              >
                <Link to={`/learn/dictation/${l.id}`} className="flex min-w-0 flex-1 items-center gap-3">
                  {l.video ? (
                    <img src={youtubeThumb(l.video.id)} alt="" className="aspect-video w-24 shrink-0 rounded-xl border-[1.5px] border-edge object-cover" loading="lazy" />
                  ) : (
                    <span className="grid aspect-video w-24 shrink-0 place-items-center rounded-xl border-[1.5px] border-edge bg-ink-100 dark:bg-ink-800">
                      <FileText className="size-6 text-ink-500" />
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className={cx('line-clamp-2 font-bold leading-snug', language === 'zh' && 'font-zh')}>{l.title}</span>
                    <span className="block truncate text-sm text-ink-600 dark:text-ink-400">
                      {l.titleVi} · ≈ {levelLabel(l.level)}
                      {l.video && ` · ${formatClock(l.video.start)}–${formatClock(l.video.end)}`} · {l.lines.length} câu
                    </span>
                  </span>
                </Link>
                <div className="flex items-center gap-1 pl-1">
                  <span
                    className={cx(
                      'shrink-0 rounded-full border-[1.5px] border-edge px-2.5 py-0.5 text-xs font-extrabold whitespace-nowrap text-ink-950',
                      doing
                        ? 'bg-sun-300'
                        : score === undefined
                          ? 'bg-white dark:bg-ink-800 dark:text-ink-100'
                          : score >= 0.8
                            ? 'bg-jade-300'
                            : score >= 0.5
                              ? 'bg-sun-200'
                              : 'bg-seal-200',
                    )}
                  >
                    {doing ? `Đang làm ${doing.grades.filter(Boolean).length}/${doing.n}` : score === undefined ? 'Mới' : `${Math.round(score * 100)}%`}
                  </span>
                  <span className="flex-1" />
                  <button
                    onClick={() => startEdit(l)}
                    className="grid size-8 shrink-0 place-items-center rounded-full text-ink-400 hover:bg-ink-100 hover:text-ink-700 dark:hover:bg-ink-800"
                    aria-label={`Sửa bài ${l.title}`}
                    title="Sửa bài: giờ bắt đầu, độ dài, tên"
                  >
                    <Pencil className="size-4" />
                  </button>
                  <button
                    onClick={() => void setVideoPinned(l.id, !pinned)}
                    className={cx('grid size-8 shrink-0 place-items-center rounded-full hover:bg-sun-100', pinned ? 'text-amber-600' : 'text-ink-400')}
                    aria-label={pinned ? `Bỏ ghim bài ${l.title}` : `Ghim bài ${l.title}`}
                    aria-pressed={pinned}
                    title={pinned ? 'Đã ghim: không bị tự xoá' : 'Ghim để không bị tự xoá'}
                  >
                    <Pin className={cx('size-4', pinned && 'fill-current')} />
                  </button>
                  <button
                    onClick={() => confirm(`Xoá bài “${l.title}”?`) && void deleteVideoLesson(l.id)}
                    className="grid size-8 shrink-0 place-items-center rounded-full text-ink-500 hover:bg-seal-50 hover:text-seal-600"
                    aria-label={`Xoá bài ${l.title}`}
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </div>
            )
          })}
        </section>
      )}
    </div>
  )
}
