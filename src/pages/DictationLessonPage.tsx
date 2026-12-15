import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { ArrowLeft, BookmarkPlus, Check, Flag, Gauge, Lightbulb, Play, RotateCcw, Square, Volume2, X } from 'lucide-react'
import { useSettings } from '@/lib/settings'
import { speakAndWait, stopSpeaking } from '@/lib/speech'
import { Badge, Button, Card, EmptyState, ProgressBar, StickyActions, cx, inputClass } from '@/components/ui'
import { Mascot } from '@/components/Mascot'
import { themeById } from '@/features/topics/themes'
import { blankReading, gradeLine, MODE_NOTE, type GradedToken, type LineGrade } from '@/features/dictation/grade'
import { estimateSeconds, formatDuration, hintText, splitBlank } from '@/features/dictation/lesson'
import { findLesson, saveLessonResult, saveLinesToLibrary } from '@/features/dictation/store'
import { KIND_LABEL, levelLabel, type DictationLesson, type DictationLine } from '@/features/dictation/types'
import { useVideoPlayer, type LinePlayer } from '@/features/dictation/videoPlayer'
import { formatClock, youtubeUrl } from '@/features/dictation/youtube'

type Phase = 'intro' | 'run' | 'done'
type Mode = 'full' | 'cloze'

/** Cấp thấp đọc chậm hơn một chút */
const LEVEL_RATE: Record<string, number> = { HSK1: 0.8, A1: 0.85, HSK2: 0.9, A2: 0.92 }
const WEAK = 0.8

export default function DictationLessonPage() {
  const id = useParams().id ?? ''
  const navigate = useNavigate()
  const [lesson, setLesson] = useState<DictationLesson | null | undefined>()
  useEffect(() => {
    findLesson(id).then((l) => setLesson(l ?? null), () => setLesson(null))
  }, [id])

  if (lesson === undefined) return <div className="min-h-dvh" />
  if (!lesson)
    return (
      <div className="mx-auto max-w-md px-4 py-16">
        <EmptyState mascot="surprised" title="Không tìm thấy bài này">
          <Link to="/learn/dictation" className="font-medium text-brand-600 hover:underline">
            Về trang Chép chính tả
          </Link>
        </EmptyState>
      </div>
    )
  const exit = () => navigate(lesson.id.startsWith('yt-') ? '/learn/dictation?tab=youtube' : '/learn/dictation')
  if (lesson.video && lesson.lines.every((l) => l.start !== undefined)) return <VideoLesson key={lesson.id} lesson={lesson} onExit={exit} />
  return <VoiceLesson key={lesson.id} lesson={lesson} onExit={exit} />
}

function VoiceLesson({ lesson, onExit }: { lesson: DictationLesson; onExit: () => void }) {
  const player = useLinePlayer(lesson)
  return <Lesson lesson={lesson} player={player} onExit={onExit} />
}

/**
 * Bài từ video: trình phát YouTube nằm cố định ở đầu màn hình suốt bài
 * (iframe không được gắn lại giữa các bước, nếu không video sẽ tải lại từ đầu).
 */
function VideoLesson({ lesson, onExit }: { lesson: DictationLesson; onExit: () => void }) {
  const { host, ready, error, player } = useVideoPlayer(lesson)
  const video = lesson.video!
  return (
    <>
      <div className="sticky top-0 z-20 bg-ink-950 pt-[env(safe-area-inset-top)]">
        <div className="relative mx-auto aspect-video max-h-[32dvh] max-w-2xl">
          <div ref={host} className="absolute inset-0 [&_iframe]:size-full" />
          {!ready && !error && <p className="absolute inset-0 grid place-items-center text-sm text-ink-300">Đang tải video…</p>}
          {error && (
            <div className="absolute inset-0 grid place-items-center bg-ink-950 p-4 text-center text-sm text-ink-100">
              <p>
                {error}{' '}
                <a href={youtubeUrl(video.id, video.start)} target="_blank" rel="noreferrer" className="font-bold underline">
                  Mở trên YouTube
                </a>
              </p>
            </div>
          )}
        </div>
      </div>
      <Lesson lesson={lesson} player={player} onExit={onExit} />
    </>
  )
}

function useLinePlayer(lesson: DictationLesson): LinePlayer {
  const settings = useSettings()
  const ctrl = useRef<AbortController | null>(null)
  const [playing, setPlaying] = useState<number | 'all' | null>(null)
  useEffect(() => () => (ctrl.current?.abort(), stopSpeaking()), [])

  const rate = (slow: boolean) => settings.speechRate * (LEVEL_RATE[lesson.level] ?? 1) * (slow ? 0.75 : 1)
  const sayLine = (line: DictationLine, slow: boolean, signal: AbortSignal) =>
    speakAndWait(line.text, lesson.language, { rate: rate(slow), enVoice: settings.enVoice, alt: line.speaker === 'B', signal })

  const stop = () => {
    ctrl.current?.abort()
    ctrl.current = null
    stopSpeaking()
    setPlaying(null)
  }
  const play = async (index: number, slow = false) => {
    stop()
    const c = new AbortController()
    ctrl.current = c
    setPlaying(index)
    await sayLine(lesson.lines[index], slow, c.signal)
    if (ctrl.current === c) setPlaying(null)
  }
  const playAll = async () => {
    stop()
    const c = new AbortController()
    ctrl.current = c
    setPlaying('all')
    for (const line of lesson.lines) {
      if (c.signal.aborted) break
      await sayLine(line, false, c.signal)
      await new Promise((r) => setTimeout(r, 350))
    }
    if (ctrl.current === c) setPlaying(null)
  }
  return { playing, play, playAll, stop }
}

function Lesson({ lesson, player, onExit }: { lesson: DictationLesson; player: LinePlayer; onExit: () => void }) {
  const zh = lesson.language === 'zh'
  const easy = lesson.level === 'HSK1' || lesson.level === 'A1'
  // Câu không có từ để che thì chép cả câu
  const canCloze = lesson.lines.some((l) => splitBlank(l.text, l.blank))
  const [phase, setPhase] = useState<Phase>('intro')
  const [mode, setMode] = useState<Mode>(easy && canCloze ? 'cloze' : 'full')
  const [index, setIndex] = useState(0)
  const [grades, setGrades] = useState<(LineGrade | null)[]>([])
  const [plays, setPlays] = useState(0)

  const start = () => {
    setGrades([])
    setIndex(0)
    setPlays(1)
    setPhase('run')
    void player.play(0)
  }

  if (phase === 'intro') return <Intro lesson={lesson} mode={mode} setMode={setMode} canCloze={canCloze} player={player} onStart={start} onExit={onExit} />

  if (phase === 'done')
    return (
      <Done
        lesson={lesson}
        grades={grades}
        plays={plays}
        player={player}
        onRetry={start}
        onExit={onExit}
      />
    )

  return (
    <Run
      key={index}
      lesson={lesson}
      zh={zh}
      index={index}
      mode={mode}
      player={player}
      onPlayed={() => setPlays((p) => p + 1)}
      onExit={() => (player.stop(), setPhase('intro'))}
      onGraded={(g) => setGrades((gs) => Object.assign([...gs], { [index]: g }))}
      onNext={() => {
        if (index + 1 >= lesson.lines.length) {
          player.stop()
          setPhase('done')
          return
        }
        setIndex(index + 1)
        setPlays((p) => p + 1)
        void player.play(index + 1)
      }}
    />
  )
}

type Player = LinePlayer

function Intro({
  lesson,
  mode,
  setMode,
  canCloze,
  player,
  onStart,
  onExit,
}: {
  lesson: DictationLesson
  mode: Mode
  setMode: (m: Mode) => void
  canCloze: boolean
  player: Player
  onStart: () => void
  onExit: () => void
}) {
  const zh = lesson.language === 'zh'
  const two = lesson.lines.some((l) => l.speaker === 'B')
  return (
    <div className="mx-auto flex min-h-dvh max-w-2xl flex-col gap-5 px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-40 sm:pb-10">
      <button onClick={onExit} className="inline-flex items-center gap-1 self-start pt-2 text-sm text-ink-500 hover:text-brand-600">
        <ArrowLeft className="size-4" /> Chép chính tả
      </button>
      <div className="flex flex-wrap gap-2">
        <Badge tone="amber">{lesson.id.startsWith('yt-') ? `≈ ${levelLabel(lesson.level)}` : levelLabel(lesson.level)}</Badge>
        <Badge tone="slate">
          {KIND_LABEL[lesson.kind]}
          {two && ' · 2 người'}
        </Badge>
        <Badge tone="slate">{themeById(lesson.theme).title}</Badge>
        {lesson.video && (
          <Badge tone="slate">
            YouTube · {formatClock(lesson.video.start)}–{formatClock(lesson.video.end)}
          </Badge>
        )}
      </div>
      <div>
        <h1 className={cx('text-4xl leading-tight', zh && 'font-zh tracking-normal')}>{lesson.title}</h1>
        <p className="mt-1 text-lg text-ink-600 dark:text-ink-400">
          {lesson.titleVi} · {lesson.lines.length} câu · {formatDuration(estimateSeconds(lesson))}
        </p>
      </div>

      <Card className="flex flex-col gap-3">
        {two && (
          <div className="flex gap-2 text-sm font-bold">
            <span className="rounded-lg border-[1.5px] border-edge bg-seal-100 px-2.5 py-1 text-ink-950">A · giọng thứ nhất</span>
            <span className="rounded-lg border-[1.5px] border-edge bg-brand-100 px-2.5 py-1 text-ink-950">B · giọng thứ hai</span>
          </div>
        )}
        <Button variant="secondary" onClick={() => (player.playing === 'all' ? player.stop() : void player.playAll())}>
          {player.playing === 'all' ? (
            <>
              <Square className="size-4 fill-current" /> Dừng
            </>
          ) : (
            <>
              <Volume2 className="size-4" /> {lesson.video ? 'Xem cả đoạn một lượt trước' : 'Nghe cả bài một lượt trước'}
            </>
          )}
        </Button>
      </Card>

      {lesson.vocab.length > 0 && (
        <section>
          <h2 className="mb-2 font-display text-xl">Từ đáng chú ý</h2>
          <div className="grid grid-cols-2 gap-2">
            {lesson.vocab.map((v) => (
              <div key={v.word} className="rounded-2xl border-[1.5px] border-edge bg-white px-3 py-2 dark:bg-ink-900">
                <span className={cx('text-lg font-bold', zh && 'font-zh text-xl')}>{v.word}</span>
                {v.reading && <span className="ml-1.5 text-sm font-semibold text-brand-600 dark:text-brand-300">{v.reading}</span>}
                <span className="block text-sm text-ink-600 dark:text-ink-400">{v.vi}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="flex flex-col gap-2">
        <h2 className="font-display text-xl">Cách làm</h2>
        <ModeOption on={mode === 'full'} onClick={() => setMode('full')} title="Chép cả câu" sub={zh ? 'Gõ lại cả câu bằng chữ Hán hoặc pinyin.' : 'Gõ lại cả câu em nghe được.'} />
        {canCloze && (
          <ModeOption on={mode === 'cloze'} onClick={() => setMode('cloze')} title="Điền từ còn thiếu" sub="Dễ hơn: câu hiện sẵn, chỉ gõ phần bị che." />
        )}
      </section>

      <StickyActions>
        <Button className="w-full rounded-[1.25rem] py-4 text-xl [--press:5px]" onClick={onStart}>
          <Play className="size-5 fill-current" /> Bắt đầu
        </Button>
      </StickyActions>
    </div>
  )
}

function ModeOption({ on, onClick, title, sub }: { on: boolean; onClick: () => void; title: string; sub: string }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={on}
      className={cx(
        'flex flex-col gap-0.5 rounded-2xl border-[1.5px] border-edge px-4 py-3 text-left transition',
        on ? 'bg-brand-50 shadow-[0_3px_0_var(--color-brand-600)] ring-2 ring-brand-600 ring-inset dark:bg-brand-500/15' : 'bg-white dark:bg-ink-900',
      )}
    >
      <span className="flex items-center gap-2 font-bold">
        {on && <Check className="size-4 text-brand-600" strokeWidth={3} />}
        {title}
      </span>
      <span className="text-sm text-ink-600 dark:text-ink-400">{sub}</span>
    </button>
  )
}

function Run({
  lesson,
  zh,
  index,
  mode,
  player,
  onPlayed,
  onExit,
  onGraded,
  onNext,
}: {
  lesson: DictationLesson
  zh: boolean
  index: number
  mode: Mode
  player: Player
  onPlayed: () => void
  onExit: () => void
  onGraded: (g: LineGrade) => void
  onNext: () => void
}) {
  const line = lesson.lines[index]
  const parts = mode === 'cloze' ? splitBlank(line.text, line.blank) : null
  const [value, setValue] = useState('')
  const [slow, setSlow] = useState(false)
  const [hint, setHint] = useState(0)
  const [grade, setGrade] = useState<LineGrade | null>(null)
  const [reported, setReported] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  useEffect(() => inputRef.current?.focus(), [])

  const target = parts ? parts.blank : line.text
  const targetReading = parts ? blankReading(line.text, line.pinyin, parts.blank) : line.pinyin
  const replay = (s = slow) => {
    onPlayed()
    void player.play(index, s)
  }
  const check = (giveUp = false) => {
    if (grade || (!giveUp && !value.trim())) return
    const g = gradeLine(lesson.language, target, targetReading, giveUp ? '' : value)
    setGrade(g)
    onGraded(g)
  }
  const report = async () => {
    const text = `Lỗi bài ${lesson.id}, câu ${index + 1}: “${line.text}”`
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      /* không có quyền clipboard: vẫn báo đã ghi nhận */
    }
    setReported(true)
  }
  const isPlaying = player.playing === index
  const done = index + (grade ? 1 : 0)

  return (
    <div className="mx-auto flex min-h-dvh max-w-2xl flex-col px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-80 sm:pb-10">
      <div className="sticky top-0 z-10 -mx-4 mb-5 flex items-center gap-3 border-b-[1.5px] border-edge bg-ink-50 px-4 py-2.5 dark:bg-ink-950">
        <button onClick={onExit} className="pressable grid size-10 shrink-0 place-items-center rounded-xl bg-white text-ink-700 [--press:2px] dark:bg-ink-900 dark:text-ink-200" aria-label="Thoát bài">
          <X className="size-5" strokeWidth={2.4} />
        </button>
        <ProgressBar value={done / lesson.lines.length} label="Tiến độ bài" tone="jade" thick />
        <span className="shrink-0 rounded-full border-[1.5px] border-edge bg-white px-3 py-1 text-sm font-bold tabular-nums dark:bg-ink-900">
          {index + 1}/{lesson.lines.length}
        </span>
      </div>

      <Card className="mb-4 flex flex-col items-center gap-4">
        <div className="flex w-full items-center justify-between">
          {line.speaker ? (
            <span className={cx('rounded-lg border-[1.5px] border-edge px-2.5 py-0.5 text-sm font-bold text-ink-950', line.speaker === 'A' ? 'bg-seal-100' : 'bg-brand-100')}>
              Người nói {line.speaker}
            </span>
          ) : (
            <span className="text-sm font-semibold text-ink-500">{KIND_LABEL[lesson.kind]}</span>
          )}
          <span className="text-sm font-semibold text-ink-500">{isPlaying ? (slow ? 'Đang đọc chậm…' : 'Đang đọc…') : 'Bấm để nghe'}</span>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={() => replay()} className="pressable grid size-12 place-items-center rounded-full bg-white dark:bg-ink-800" aria-label="Nghe lại">
            <RotateCcw className="size-5" />
          </button>
          <button
            onClick={() => (isPlaying ? player.stop() : replay())}
            className={cx('pressable grid size-20 place-items-center rounded-full bg-sun-400 text-ink-950 [--press:4px]', isPlaying && 'animate-pulse')}
            aria-label={isPlaying ? 'Dừng' : 'Nghe câu này'}
          >
            {isPlaying ? <Square className="size-7 fill-current" /> : <Play className="size-8 fill-current" />}
          </button>
          <button
            onClick={() => {
              const s = !slow
              setSlow(s)
              replay(s)
            }}
            aria-pressed={slow}
            className={cx('pressable grid size-12 place-items-center rounded-full text-xs font-extrabold', slow ? 'bg-brand-200 text-ink-950' : 'bg-white dark:bg-ink-800')}
            aria-label="Đọc chậm"
          >
            <Gauge className="size-4" />
            {slow ? '0,75x' : '1x'}
          </button>
        </div>
      </Card>

      {parts && (
        <p className={cx('mb-4 rounded-2xl border-[1.5px] border-edge bg-white px-4 py-3 text-center leading-loose dark:bg-ink-900', zh ? 'font-zh text-2xl' : 'text-xl')}>
          {parts.before}
          <span className={cx('mx-0.5 inline-block min-w-12 rounded-t-md border-b-[3px] border-brand-600 bg-brand-50 px-1 align-baseline dark:bg-brand-500/15', grade && 'font-bold')}>
            {grade ? parts.blank : ' '}
          </span>
          {parts.after}
        </p>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (grade) onNext()
          else check()
        }}
        className="flex flex-col gap-3"
      >
        <input
          ref={inputRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          readOnly={!!grade}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          lang={zh ? 'zh-CN' : 'en'}
          placeholder={parts ? (zh ? 'Gõ phần bị che (chữ Hán hoặc pinyin)…' : 'Gõ từ bị che…') : zh ? 'Gõ cả câu (chữ Hán hoặc pinyin)…' : 'Gõ cả câu…'}
          className={cx(inputClass, 'py-3 text-center text-xl', zh && 'font-zh')}
          aria-label="Câu em nghe được"
        />
        {!grade && hint > 0 && <p className={cx('text-center text-ink-600 dark:text-ink-300', zh && 'font-zh')}>💡 {hintText(lesson.language, target, targetReading, hint)}</p>}
        {!grade && (
          <div className="flex flex-wrap justify-center gap-2">
            <Button type="button" variant="ghost" onClick={() => setHint((h) => Math.min(3, h + 1))} disabled={hint >= 3}>
              <Lightbulb className="size-4" /> Gợi ý
            </Button>
            <Button type="button" variant="ghost" onClick={() => check(true)}>
              Không nghe ra
            </Button>
          </div>
        )}
      </form>

      {grade && (
        <Card className={cx('mt-4 flex flex-col gap-3', grade.score >= WEAK ? 'bg-jade-100 dark:bg-jade-500/15' : grade.score >= 0.5 ? 'bg-sun-100 dark:bg-sun-500/10' : 'bg-seal-50 dark:bg-seal-500/10')}>
          <div className="flex items-center justify-between gap-2">
            <p className="font-display text-2xl">{grade.score >= 1 ? 'Chính xác!' : grade.score >= WEAK ? 'Gần đúng rồi' : grade.score >= 0.5 ? 'Được một nửa' : 'Nghe lại nhé'}</p>
            <span className="rounded-full border-[1.5px] border-edge bg-white px-2.5 py-0.5 text-sm font-extrabold text-ink-950">{Math.round(grade.score * 100)}%</span>
          </div>
          <GradedLine tokens={grade.tokens} zh={zh} />
          {grade.extra.length > 0 && <p className="text-sm text-ink-600 dark:text-ink-300">Gõ thừa: <span className="line-through">{grade.extra.join(zh ? '' : ' ')}</span></p>}
          {parts && <p className={cx('text-ink-700 dark:text-ink-200', zh && 'font-zh')}>{line.text}</p>}
          {line.vi && <p className="text-ink-700 dark:text-ink-200">{line.vi}</p>}
          <p className="text-xs text-ink-500">{MODE_NOTE[grade.mode]}</p>
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" className="py-1.5 text-sm" onClick={() => replay(false)}>
              <Volume2 className="size-4" /> Nghe lại câu
            </Button>
            {!lesson.id.startsWith('yt-') && (
              <Button variant="ghost" className="py-1.5 text-sm" onClick={report} disabled={reported}>
                <Flag className="size-4" /> {reported ? 'Đã chép, gửi cho thầy nhé' : 'Báo lỗi câu này'}
              </Button>
            )}
          </div>
          {lesson.video && line.vi && <p className="text-xs text-ink-500">Câu này do AI chép từ video, thỉnh thoảng có thể sai một chút.</p>}
        </Card>
      )}

      <StickyActions className="sm:mt-5">
        {grade ? (
          <Button className="w-full rounded-[1.25rem] py-4 text-xl [--press:5px]" onClick={onNext}>
            {index + 1 >= lesson.lines.length ? 'Xem kết quả' : 'Câu tiếp theo'}
          </Button>
        ) : (
          <Button className="w-full rounded-[1.25rem] py-4 text-xl [--press:5px]" onClick={() => check()} disabled={!value.trim()}>
            Kiểm tra
          </Button>
        )}
      </StickyActions>
    </div>
  )
}

const TOKEN_TONE: Record<string, string> = {
  ok: 'bg-jade-300',
  near: 'bg-sun-200',
  wrong: 'bg-seal-200 underline decoration-wavy decoration-seal-600',
  missing: 'bg-seal-100 underline decoration-dotted decoration-seal-600 underline-offset-4',
}

function GradedLine({ tokens, zh }: { tokens: GradedToken[]; zh: boolean }) {
  return (
    <p className={cx('flex flex-wrap items-end gap-1', zh ? 'font-zh text-2xl' : 'text-lg')} aria-label="So sánh với câu đúng">
      {tokens.map((t, i) =>
        t.punct ? (
          <span key={i} className="text-ink-500">
            {t.text}
          </span>
        ) : (
          <span key={i} className={cx('inline-flex flex-col items-center rounded-lg border-[1.5px] border-edge px-1.5 text-ink-950', TOKEN_TONE[t.status ?? 'ok'])}>
            {t.reading && <span className="font-sans text-[0.65rem] leading-tight font-semibold">{t.reading}</span>}
            {t.text}
          </span>
        ),
      )}
    </p>
  )
}

function Done({
  lesson,
  grades,
  plays,
  player,
  onRetry,
  onExit,
}: {
  lesson: DictationLesson
  grades: (LineGrade | null)[]
  plays: number
  player: Player
  onRetry: () => void
  onExit: () => void
}) {
  const zh = lesson.language === 'zh'
  const scores = lesson.lines.map((_, i) => grades[i]?.score ?? 0)
  const avg = scores.reduce((a, b) => a + b, 0) / scores.length
  const good = scores.filter((s) => s >= WEAK).length
  const weak = lesson.lines.filter((_, i) => scores[i] < WEAK)
  const [showPy, setShowPy] = useState(true)
  const [saved, setSaved] = useState<number | null>(null)
  const recorded = useRef(false)
  useEffect(() => {
    if (recorded.current) return
    recorded.current = true
    void saveLessonResult(lesson.id, avg)
  }, [lesson.id, avg])

  return (
    <div className="mx-auto flex min-h-dvh max-w-2xl flex-col gap-5 px-4 pt-[max(1.5rem,env(safe-area-inset-top))] pb-12">
      <Mascot name={avg >= WEAK ? 'celebrate' : 'proud'} motion="hop" className="w-32 self-center" />
      <div className="text-center">
        <p className="font-display text-4xl">{avg >= WEAK ? 'Xong bài rồi!' : 'Hoàn thành!'}</p>
        <p className={cx('mt-1 text-ink-600 dark:text-ink-400', zh && 'font-zh')}>
          {lesson.title} · {levelLabel(lesson.level)}
        </p>
      </div>
      <div className="grid grid-cols-3 gap-2 text-center">
        <Stat value={`${Math.round(avg * 100)}%`} label="điểm trung bình" tone="bg-brand-100" />
        <Stat value={`${good}/${lesson.lines.length}`} label="câu từ 80%" tone="bg-jade-300" />
        <Stat value={String(plays)} label="lần nghe" tone="bg-sun-200" />
      </div>

      <section className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl">Xem lại cả bài</h2>
          {zh && (
            <Button variant="secondary" className="py-1 text-sm" onClick={() => setShowPy((s) => !s)}>
              {showPy ? 'Ẩn pinyin' : 'Hiện pinyin'}
            </Button>
          )}
        </div>
        {lesson.lines.map((l, i) => (
          <div key={i} className="flex items-start gap-3 rounded-2xl border-[1.5px] border-edge bg-white px-3 py-2.5 dark:bg-ink-900">
            {l.speaker && (
              <span className={cx('grid size-7 shrink-0 place-items-center rounded-lg border-[1.5px] border-edge text-sm font-extrabold text-ink-950', l.speaker === 'A' ? 'bg-seal-100' : 'bg-brand-100')}>{l.speaker}</span>
            )}
            <span className="min-w-0 flex-1">
              {zh && showPy && l.pinyin && <span className="block text-sm font-semibold text-brand-600 dark:text-brand-300">{l.pinyin}</span>}
              <span className={cx('block', zh ? 'font-zh text-lg' : 'font-medium')}>{l.text}</span>
              {l.vi && <span className="block text-sm text-ink-600 dark:text-ink-400">{l.vi}</span>}
            </span>
            <span className="flex flex-col items-end gap-1.5">
              <span className={cx('rounded-full border-[1.5px] border-edge px-2 py-0.5 text-xs font-extrabold text-ink-950', scores[i] >= WEAK ? 'bg-jade-300' : scores[i] >= 0.5 ? 'bg-sun-200' : 'bg-seal-200')}>
                {Math.round(scores[i] * 100)}%
              </span>
              <button onClick={() => void player.play(i)} className={cx('grid size-8 place-items-center rounded-full border-[1.5px] border-edge', player.playing === i ? 'bg-sun-300' : 'bg-white dark:bg-ink-800')} aria-label="Nghe câu này">
                <Play className="size-3.5 fill-current" />
              </button>
            </span>
          </div>
        ))}
      </section>

      {weak.length > 0 &&
        (saved === null ? (
          <Button className="py-3" onClick={async () => setSaved(await saveLinesToLibrary(lesson, weak))}>
            <BookmarkPlus className="size-5" /> Lưu {weak.length} câu dưới 80% vào Kho để ôn
          </Button>
        ) : (
          <p className="rounded-2xl border-[1.5px] border-edge bg-jade-100 p-3 text-center font-bold text-jade-700 dark:bg-jade-500/15 dark:text-jade-300">
            {saved > 0 ? `Đã lưu ${saved} câu vào Kho. Chúng sẽ có trong lịch ôn tập.` : 'Các câu này đã có trong Kho rồi.'}
          </p>
        ))}

      <div className="grid grid-cols-2 gap-2">
        <Button variant="secondary" onClick={onRetry}>
          <RotateCcw className="size-4" /> Làm lại
        </Button>
        <Button variant="secondary" onClick={onExit}>
          Bài khác
        </Button>
      </div>
    </div>
  )
}

function Stat({ value, label, tone }: { value: string; label: string; tone: string }) {
  return (
    <div className={cx('rounded-2xl border-[1.5px] border-edge p-2.5 text-ink-950', tone)}>
      <p className="font-display text-3xl">{value}</p>
      <p className="text-xs font-semibold">{label}</p>
    </div>
  )
}
