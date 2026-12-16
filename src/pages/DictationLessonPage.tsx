import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { ArrowLeft, BookmarkPlus, Check, Eye, Flag, Gauge, History, Lightbulb, Pencil, Play, RotateCcw, Square, Volume2, X } from 'lucide-react'
import { useSettings } from '@/lib/settings'
import { isRoboticVoice, listVoices, speakAndWait, stopSpeaking } from '@/lib/speech'
import { RenameForm } from '@/features/dictation/RenameForm'
import { Badge, Button, Card, EmptyState, ProgressBar, StickyActions, cx, inputClass, selectClass } from '@/components/ui'
import { Mascot } from '@/components/Mascot'
import { themeById } from '@/features/topics/themes'
import { attemptScore, gradeLine, isPerfect, MAX_TRIES, MODE_NOTE, type GradedToken, type LineGrade, type TypedToken } from '@/features/dictation/grade'
import { clozeParts, estimateSeconds, formatDuration, gapsReading, hintText, lineSeed, pickGaps } from '@/features/dictation/lesson'
import {
  clearLessonProgress,
  findLesson,
  renameVideoLesson,
  nextLineIndex,
  saveLessonProgress,
  saveLessonResult,
  saveLinesToLibrary,
  saveVideoLesson,
  setDictationVoice,
  usableProgress,
  useDictationState,
  type LessonProgress,
} from '@/features/dictation/store'
import { KIND_LABEL, levelLabel, type DictationLesson, type DictationLine } from '@/features/dictation/types'
import { useVideoPlayer, type LinePlayer } from '@/features/dictation/videoPlayer'
import { formatClock, youtubeUrl } from '@/features/dictation/youtube'

type Phase = 'intro' | 'run' | 'done'
type Mode = 'full' | 'cloze'

/** Cấp thấp đọc chậm hơn một chút */
const LEVEL_RATE: Record<string, number> = {
  HSK1: 0.8,
  A1: 0.85,
  HSK2: 0.9,
  A2: 0.92,
}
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
  if (lesson.video) return <VideoLesson key={lesson.id} lesson={lesson} onExit={exit} />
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
const isTimed = (l: DictationLesson) => l.lines.every((x) => x.start !== undefined && x.end !== undefined)

function VideoLesson({ lesson: given, onExit }: { lesson: DictationLesson; onExit: () => void }) {
  // Lời tự dán không có mốc: canh giờ xong mới vào bài
  const [lesson, setLesson] = useState(given)
  const { host, ready, error, player, playFrom, currentTime } = useVideoPlayer(lesson)
  const video = lesson.video!
  const timed = isTimed(lesson)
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
      {timed ? (
        <Lesson lesson={lesson} player={player} onExit={onExit} />
      ) : (
        <SyncStep
          lesson={lesson}
          ready={ready}
          playFrom={playFrom}
          currentTime={currentTime}
          onPause={player.stop}
          onExit={onExit}
          onDone={async (synced) => {
            await saveVideoLesson(synced)
            setLesson(synced)
          }}
        />
      )}
    </>
  )
}

/**
 * Canh giờ cho lời tự dán không có mốc thời gian: video phát, người học bấm khi mỗi câu bắt đầu.
 * Mốc kết thúc của một câu là mốc bắt đầu câu sau; câu cuối thì bấm "Hết câu cuối".
 */
function SyncStep({
  lesson,
  ready,
  playFrom,
  currentTime,
  onPause,
  onExit,
  onDone,
}: {
  lesson: DictationLesson
  ready: boolean
  playFrom: (sec: number) => void
  currentTime: () => number
  onPause: () => void
  onExit: () => void
  onDone: (l: DictationLesson) => Promise<void>
}) {
  const zh = lesson.language === 'zh'
  const [marks, setMarks] = useState<number[]>([])
  const [started, setStarted] = useState(false)
  const [saving, setSaving] = useState(false)
  const n = lesson.lines.length
  const i = marks.length
  const allStarted = i >= n

  const start = () => {
    setStarted(true)
    playFrom(marks.at(-1) !== undefined ? Math.max(0, marks.at(-1)! - 2) : lesson.video!.start)
  }
  const mark = () => {
    const t = Math.round(currentTime() * 10) / 10
    setMarks((m) => [...m, Math.max(t, (m.at(-1) ?? -1) + 0.3)])
  }
  const undo = () => {
    const prev = marks.slice(0, -1)
    setMarks(prev)
    playFrom(Math.max(0, (prev.at(-1) ?? lesson.video!.start) - 1))
  }
  const finish = async () => {
    const end = Math.max(Math.round(currentTime() * 10) / 10, marks[n - 1] + 0.8)
    onPause()
    setSaving(true)
    const lines = lesson.lines.map((l, k) => ({
      ...l,
      start: marks[k],
      end: k + 1 < n ? marks[k + 1] : end,
    }))
    await onDone({
      ...lesson,
      lines,
      video: { ...lesson.video!, start: marks[0], end },
    })
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-4 px-4 pt-4 pb-40 sm:pb-10">
      <button onClick={onExit} className="inline-flex items-center gap-1 self-start text-sm text-ink-500 hover:text-brand-600">
        <ArrowLeft className="size-4" /> Chép chính tả
      </button>
      <div>
        <h1 className="text-3xl leading-tight">Canh giờ theo video</h1>
        <p className="mt-1 text-ink-600 dark:text-ink-300">
          Lời em dán chưa có mốc thời gian. Bấm phát video, mỗi khi nghe <b>câu được tô vàng bắt đầu</b> thì bấm nút to bên dưới. Làm một lần, lần sau vào bài là nghe đúng từng câu.
        </p>
      </div>

      <ProgressBar value={i / n} tone="jade" label="Tiến độ canh giờ" />

      <div className="flex flex-col gap-1.5">
        {lesson.lines.map((l, k) => {
          if (k < i - 1 || k > i + 2) return null
          const cur = k === i
          return (
            <p
              key={k}
              className={cx('rounded-xl border-[1.5px] px-3 py-2 transition', cur ? 'border-edge bg-sun-200 text-ink-950 text-lg font-bold' : 'border-transparent text-ink-500', zh && 'font-zh')}
            >
              <span className="mr-2 text-xs font-extrabold tabular-nums">{k < i ? formatClock(marks[k]) : `${k + 1}/${n}`}</span>
              {l.text}
            </p>
          )
        })}
        {allStarted && <p className="rounded-xl bg-jade-100 px-3 py-2 font-semibold text-jade-800 dark:bg-jade-500/15 dark:text-jade-200">Câu cuối đang phát. Hết câu thì bấm “Hết câu cuối”.</p>}
      </div>

      <StickyActions className="space-y-2 sm:mt-2">
        {!started ? (
          <Button className="w-full rounded-[1.25rem] py-4 text-xl [--press:5px]" onClick={start} disabled={!ready}>
            <Play className="size-5 fill-current" /> {ready ? 'Phát video và bắt đầu canh' : 'Đang tải video…'}
          </Button>
        ) : allStarted ? (
          <Button className="w-full rounded-[1.25rem] py-4 text-xl [--press:5px]" onClick={finish} disabled={saving}>
            <Check className="size-5" /> Hết câu cuối
          </Button>
        ) : (
          <Button className="w-full rounded-[1.25rem] py-4 text-xl [--press:5px]" onClick={mark}>
            {i === 0 ? 'Câu đầu bắt đầu!' : `Câu ${i + 1} bắt đầu!`}
          </Button>
        )}
        {started && (
          <div className="grid grid-cols-2 gap-2">
            <Button variant="secondary" className="py-2 text-sm" onClick={undo} disabled={!marks.length || saving}>
              <RotateCcw className="size-4" /> Lùi một câu
            </Button>
            <Button variant="secondary" className="py-2 text-sm" onClick={start} disabled={saving}>
              <Play className="size-4" /> Phát lại đoạn này
            </Button>
          </div>
        )}
      </StickyActions>
    </div>
  )
}

function useLinePlayer(lesson: DictationLesson): LinePlayer {
  const settings = useSettings()
  const voices = useDictationState()?.voices?.[lesson.language]
  const ctrl = useRef<AbortController | null>(null)
  const [playing, setPlaying] = useState<number | 'all' | null>(null)
  useEffect(() => () => (ctrl.current?.abort(), stopSpeaking()), [])

  const rate = (slow: boolean) => settings.speechRate * (LEVEL_RATE[lesson.level] ?? 1) * (slow ? 0.75 : 1)
  const sayLine = (line: DictationLine, slow: boolean, signal: AbortSignal) =>
    speakAndWait(line.text, lesson.language, {
      rate: rate(slow),
      enVoice: settings.enVoice,
      alt: line.speaker === 'B',
      voiceName: line.speaker === 'B' ? voices?.B : voices?.A,
      signal,
    })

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
  const canCloze = lesson.lines.some((l) => pickGaps(lesson.language, l.text, l.blank, 1).length > 0)
  const [phase, setPhase] = useState<Phase>('intro')
  const [mode, setMode] = useState<Mode>(easy && canCloze ? 'cloze' : 'full')
  const [index, setIndex] = useState(0)
  const [grades, setGrades] = useState<(LineGrade | null)[]>([])
  const [plays, setPlays] = useState(0)
  /** Hạt giống chọn chỗ che của lượt làm này */
  const [seed, setSeed] = useState(0)
  // Bài đang làm dở (lưu sau mỗi câu, cả khi thoát hẳn khỏi app; đồng bộ qua tài khoản)
  const saved = usableProgress(useDictationState(), lesson)
  // Phần dở vừa tải xong: chọn sẵn cách làm lần trước (em vẫn đổi được trước khi làm tiếp)
  const savedMode = saved?.mode
  const pickedSaved = useRef(false)
  useEffect(() => {
    if (!savedMode || pickedSaved.current) return
    pickedSaved.current = true
    setMode(savedMode === 'cloze' && !canCloze ? 'full' : savedMode)
  }, [savedMode, canCloze])

  const start = () => {
    void clearLessonProgress(lesson.id)
    setSeed(Math.floor(Math.random() * 2 ** 31))
    setGrades([])
    setIndex(0)
    setPlays(1)
    setPhase('run')
    void player.play(0)
  }
  const resume = (p: LessonProgress) => {
    const at = nextLineIndex(p)
    setSeed(p.seed ?? 0)
    setGrades(p.grades)
    setPlays(p.plays + 1)
    if (at >= lesson.lines.length) return setPhase('done')
    setIndex(at)
    setPhase('run')
    void player.play(at)
  }

  if (phase === 'intro')
    return <Intro lesson={lesson} mode={mode} setMode={setMode} canCloze={canCloze} player={player} onStart={start} onExit={onExit} saved={saved} onResume={saved && (() => resume(saved))} />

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
      seed={lineSeed(seed, index)}
      done={grades[index] ?? null}
      player={player}
      onPlayed={() => setPlays((p) => p + 1)}
      onExit={() => (player.stop(), setPhase('intro'))}
      onGraded={(g) => {
        const next = Object.assign([...grades], {
          [index]: g,
        }) as (LineGrade | null)[]
        setGrades(next)
        void saveLessonProgress(lesson.id, {
          mode,
          grades: Array.from({ length: lesson.lines.length }, (_, i) => next[i] ?? null),
          plays,
          n: lesson.lines.length,
          seed,
        })
      }}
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
      onPrev={
        index > 0
          ? () => {
              setIndex(index - 1)
              setPlays((p) => p + 1)
              void player.play(index - 1)
            }
          : undefined
      }
    />
  )
}

type Player = LinePlayer

/** "hôm nay", "hôm qua", "3 ngày trước" */
function relativeDay(iso: string, now = new Date()): string {
  const day = (d: Date) => Math.floor((d.getTime() - d.getTimezoneOffset() * 60_000) / 86_400_000)
  const diff = day(now) - day(new Date(iso))
  return diff <= 0 ? 'hôm nay' : diff === 1 ? 'hôm qua' : `${diff} ngày trước`
}

function Intro({
  lesson,
  mode,
  setMode,
  canCloze,
  player,
  onStart,
  onExit,
  saved,
  onResume,
}: {
  lesson: DictationLesson
  mode: Mode
  setMode: (m: Mode) => void
  canCloze: boolean
  player: Player
  onStart: () => void
  onExit: () => void
  saved?: LessonProgress
  onResume?: () => void
}) {
  const [title, setTitle] = useState(lesson.title)
  const [renaming, setRenaming] = useState(false)
  const doneLines = saved ? saved.grades.filter(Boolean).length : 0
  const finished = saved ? nextLineIndex(saved) >= saved.n : false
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
        {renaming ? (
          <RenameForm
            title={title}
            zh={zh}
            onSave={(t) => {
              setTitle(t)
              setRenaming(false)
              void renameVideoLesson(lesson.id, t)
            }}
            onCancel={() => setRenaming(false)}
          />
        ) : (
          <h1 className={cx('text-4xl leading-tight', zh && 'font-zh tracking-normal')}>
            {title}
            {lesson.id.startsWith('yt-') && (
              <button
                onClick={() => setRenaming(true)}
                className="ml-2 inline-grid size-9 place-items-center rounded-full align-middle text-ink-400 hover:bg-ink-100 hover:text-ink-700 dark:hover:bg-ink-800"
                aria-label="Đổi tên bài"
                title="Đổi tên bài"
              >
                <Pencil className="size-5" />
              </button>
            )}
          </h1>
        )}
        <p className="mt-1 text-lg text-ink-600 dark:text-ink-400">
          {lesson.titleVi} · {lesson.lines.length} câu · {formatDuration(estimateSeconds(lesson))}
        </p>
      </div>

      {saved && onResume && (
        <Card className="flex flex-col gap-3 bg-sun-100 dark:bg-sun-500/10">
          <div className="flex items-center gap-3">
            <History className="size-6 shrink-0 text-amber-700" aria-hidden />
            <div className="min-w-0 flex-1">
              <p className="font-display text-xl">{finished ? 'Em đã làm hết câu, chưa xem kết quả' : 'Em đang làm dở bài này'}</p>
              <p className="text-sm text-ink-600 dark:text-ink-300">
                Đã xong {doneLines}/{saved.n} câu · {relativeDay(saved.at)}
              </p>
            </div>
          </div>
          <ProgressBar value={doneLines / saved.n} tone="jade" label="Phần đã làm" />
          <Button variant="ghost" className="self-start py-1.5 text-sm" onClick={onStart}>
            <RotateCcw className="size-4" /> Làm lại từ đầu
          </Button>
        </Card>
      )}

      <Card className="flex flex-col gap-3">
        {!lesson.video && <SpeakerVoices lesson={lesson} two={two} onBeforeSample={player.stop} />}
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
          <ModeOption on={mode === 'cloze'} onClick={() => setMode('cloze')} title="Điền từ còn thiếu" sub="Dễ hơn: câu hiện sẵn, chỉ gõ 2–3 từ bị che (mỗi lần làm che chỗ khác)." />
        )}
      </section>

      <StickyActions>
        {saved && onResume ? (
          <Button className="w-full rounded-[1.25rem] py-4 text-xl [--press:5px]" onClick={onResume}>
            <Play className="size-5 fill-current" /> {finished ? 'Xem kết quả' : `Làm tiếp từ câu ${nextLineIndex(saved) + 1}`}
          </Button>
        ) : (
          <Button className="w-full rounded-[1.25rem] py-4 text-xl [--press:5px]" onClick={onStart}>
            <Play className="size-5 fill-current" /> Bắt đầu
          </Button>
        )}
      </StickyActions>
    </div>
  )
}

/** Chọn giọng máy cho từng người nói, có nút nghe thử câu đầu tiên của người đó. */
function SpeakerVoices({ lesson, two, onBeforeSample }: { lesson: DictationLesson; two: boolean; onBeforeSample: () => void }) {
  const settings = useSettings()
  const chosen = useDictationState()?.voices?.[lesson.language]
  const [voices, setVoices] = useState<SpeechSynthesisVoice[] | null>(null)
  const [sampling, setSampling] = useState<'A' | 'B' | null>(null)
  useEffect(() => {
    listVoices(lesson.language, settings.enVoice).then(setVoices)
  }, [lesson.language, settings.enVoice])

  const speakers: ('A' | 'B')[] = two ? ['A', 'B'] : ['A']
  const sample = async (sp: 'A' | 'B') => {
    onBeforeSample()
    stopSpeaking()
    const line = lesson.lines.find((l) => (l.speaker ?? 'A') === sp) ?? lesson.lines[0]
    setSampling(sp)
    await speakAndWait(line.text, lesson.language, {
      rate: settings.speechRate * (LEVEL_RATE[lesson.level] ?? 1),
      enVoice: settings.enVoice,
      alt: sp === 'B',
      voiceName: chosen?.[sp],
    })
    setSampling(null)
  }

  if (voices && !voices.length)
    return <p className="text-sm text-ink-600 dark:text-ink-300">Máy chưa có giọng đọc {lesson.language === 'zh' ? 'tiếng Trung' : 'tiếng Anh'}. Cài thêm giọng trong cài đặt của máy nhé.</p>

  return (
    <div className="flex flex-col gap-2">
      {speakers.map((sp) => (
        <div key={sp} className="flex items-center gap-2">
          <span className={cx('shrink-0 rounded-lg border-[1.5px] border-edge px-2.5 py-1.5 text-sm font-bold text-ink-950', sp === 'A' ? 'bg-seal-100' : 'bg-brand-100')}>{two ? sp : 'Giọng'}</span>
          <select
            value={chosen?.[sp] ?? ''}
            onChange={(e) => void setDictationVoice(lesson.language, sp, e.target.value || undefined)}
            className={cx(selectClass, 'min-w-0 flex-1')}
            aria-label={two ? `Giọng người nói ${sp}` : 'Giọng đọc'}
            disabled={!voices}
          >
            <option value="">{sp === 'B' ? 'Tự động (khác giọng A)' : 'Tự động (giọng trong Cài đặt)'}</option>
            {(voices ?? []).map((v) => (
              <option key={v.voiceURI} value={v.name}>
                {v.name}
                {isRoboticVoice(v) ? ' (máy móc)' : ''}
              </option>
            ))}
          </select>
          <button
            onClick={() => (sampling === sp ? (stopSpeaking(), setSampling(null)) : void sample(sp))}
            className={cx('pressable grid size-10 shrink-0 place-items-center rounded-xl [--press:2px]', sampling === sp ? 'bg-sun-300 text-ink-950' : 'bg-white dark:bg-ink-800')}
            aria-label={sampling === sp ? 'Dừng nghe thử' : `Nghe thử giọng ${two ? sp : ''}`}
          >
            {sampling === sp ? <Square className="size-4 fill-current" /> : <Volume2 className="size-4" />}
          </button>
        </div>
      ))}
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
  seed,
  player,
  onPlayed,
  onExit,
  onGraded,
  onNext,
  onPrev,
  done: doneGrade,
}: {
  lesson: DictationLesson
  zh: boolean
  index: number
  mode: Mode
  seed: number
  player: Player
  onPlayed: () => void
  onExit: () => void
  onGraded: (g: LineGrade) => void
  onNext: () => void
  /** Quay lại câu trước (xem lại đáp án, nghe lại); không có ở câu đầu */
  onPrev?: () => void
  /** Câu đã làm xong (quay lại xem): hiện luôn kết quả, không làm lại */
  done: LineGrade | null
}) {
  const line = lesson.lines[index]
  // Điền từ: che 2–3 từ ngẫu nhiên (theo hạt giống của lượt làm), gõ lần lượt vào một ô
  const gaps = useMemo(() => (mode === 'cloze' ? pickGaps(lesson.language, line.text, line.blank, seed) : []), [mode, lesson.language, line.text, line.blank, seed])
  const parts = gaps.length ? clozeParts(line.text, gaps) : null
  const [value, setValue] = useState('')
  const [slow, setSlow] = useState(false)
  const [hint, setHint] = useState(0)
  /** Kết quả chốt của câu (đúng, xem đáp án, hoặc hết lượt): lúc này mới hiện đáp án */
  const [grade, setGrade] = useState<LineGrade | null>(doneGrade)
  /** Lần gõ gần nhất chưa đúng: chỉ tô màu chữ em gõ, chưa lộ đáp án */
  const [lastTry, setLastTry] = useState<LineGrade | null>(null)
  const [tries, setTries] = useState(doneGrade?.tries ?? (doneGrade ? 1 : 0))
  const [revealed, setRevealed] = useState(doneGrade?.revealed ?? false)
  const [reported, setReported] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  useEffect(() => inputRef.current?.focus(), [])

  const target = parts ? gaps.map((g) => g.text).join(' ') : line.text
  const targetReading = parts ? gapsReading(line.text, line.pinyin, gaps) : line.pinyin
  const replay = (s = slow) => {
    onPlayed()
    void player.play(index, s)
  }
  const settle = (g: LineGrade, n: number, reveal: boolean) => {
    const final = { ...g, score: attemptScore(g, n, reveal), tries: n, revealed: reveal }
    setRevealed(reveal)
    setLastTry(null)
    setGrade(final)
    onGraded(final)
  }
  const check = () => {
    if (grade || !value.trim()) return
    const g = gradeLine(lesson.language, target, targetReading, value)
    const n = tries + 1
    setTries(n)
    if (isPerfect(g)) settle(g, n, false)
    else if (n >= MAX_TRIES) settle(g, n, true)
    else {
      setLastTry(g)
      inputRef.current?.focus()
    }
  }
  /** Bí quá: xem đáp án ngay (tính điểm theo lần gõ gần nhất, chưa gõ thì 0) */
  const reveal = () => {
    if (grade) return
    settle(lastTry ?? gradeLine(lesson.language, target, targetReading, value), Math.max(tries, 1), true)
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
        <button
          onClick={() => {
            player.stop()
            onPrev?.()
          }}
          disabled={!onPrev}
          className="pressable grid size-10 shrink-0 place-items-center rounded-xl bg-white text-ink-700 [--press:2px] disabled:opacity-35 dark:bg-ink-900 dark:text-ink-200"
          aria-label="Câu trước"
          title="Quay lại câu trước"
        >
          <ArrowLeft className="size-5" strokeWidth={2.4} />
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
          {parts.map((p, i) =>
            p.gap === undefined ? (
              <span key={i}>{p.text}</span>
            ) : (
              <span
                key={i}
                className={cx(
                  'relative mx-1 inline-block min-w-12 rounded-t-md border-b-[3px] border-brand-600 bg-brand-50 px-1 align-baseline dark:bg-brand-500/15',
                  grade && 'font-bold',
                )}
              >
                {grade ? p.text : ' '}
                {gaps.length > 1 && (
                  <span className="absolute -top-2.5 left-1/2 grid size-5 -translate-x-1/2 place-items-center rounded-full bg-brand-600 font-sans text-[0.7rem] leading-none font-bold text-white" aria-hidden>
                    {p.gap + 1}
                  </span>
                )}
              </span>
            ),
          )}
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
          placeholder={
            parts
              ? gaps.length > 1
                ? zh
                  ? `Gõ ${gaps.length} chỗ che theo thứ tự…`
                  : `Gõ ${gaps.length} từ bị che theo thứ tự 1, 2${gaps.length > 2 ? ', 3' : ''}…`
                : zh
                  ? 'Gõ phần bị che (chữ Hán hoặc pinyin)…'
                  : 'Gõ từ bị che…'
              : zh
                ? 'Gõ cả câu (chữ Hán hoặc pinyin)…'
                : 'Gõ cả câu…'
          }
          className={cx(inputClass, 'py-3 text-center text-xl', zh && 'font-zh', doneGrade && 'hidden')}
          aria-label="Câu em nghe được"
        />
        {doneGrade && <p className="text-center text-sm font-semibold text-ink-500">Em đang xem lại câu đã làm. Bấm “Câu tiếp theo” để làm tiếp.</p>}
        {!grade && hint > 0 && <p className={cx('text-center text-ink-600 dark:text-ink-300', zh && 'font-zh')}>💡 {hintText(lesson.language, target, targetReading, hint)}</p>}
        {!grade && (
          <div className="flex flex-wrap justify-center gap-2">
            <Button type="button" variant="ghost" onClick={() => setHint((h) => Math.min(3, h + 1))} disabled={hint >= 3}>
              <Lightbulb className="size-4" /> Gợi ý
            </Button>
            <Button type="button" variant="ghost" onClick={reveal}>
              <Eye className="size-4" /> Xem đáp án
            </Button>
          </div>
        )}
      </form>

      {lastTry && !grade && (
        <Card className="mt-4 flex flex-col gap-2 bg-seal-50 dark:bg-seal-500/10" aria-live="polite">
          <div className="flex items-center justify-between gap-2">
            <p className="font-display text-xl">Chưa đúng, sửa lại nhé</p>
            <span className="shrink-0 rounded-full border-[1.5px] border-edge bg-white px-2.5 py-0.5 text-sm font-extrabold whitespace-nowrap text-ink-950 tabular-nums">
              Lần thử {tries}/{MAX_TRIES}
            </span>
          </div>
          <TypedLine tokens={lastTry.typed} zh={zh} />
          <p className="text-xs text-ink-600 dark:text-ink-300">
            <span className="font-bold text-jade-700 dark:text-jade-300">Xanh</span> là đúng, <span className="font-bold text-seal-600">đỏ</span> là sai hoặc thừa
            {lastTry.typed.some((t) => t.status === 'near') && (
              <>
                , <span className="font-bold text-amber-700">vàng</span> là sai chính tả một chút
              </>
            )}
            {lastTry.typed.some((t) => t.status === 'missing') && <>, ô trống là chỗ còn thiếu {zh ? 'chữ' : 'từ'}</>}. Nghe lại rồi sửa trong ô ở trên.
          </p>
        </Card>
      )}

      {grade && (
        <Card className={cx('mt-4 flex flex-col gap-3', revealed ? 'bg-sun-100 dark:bg-sun-500/10' : 'bg-jade-100 dark:bg-jade-500/15')}>
          <div className="flex items-center justify-between gap-2">
            <p className="font-display text-2xl">{revealed ? (tries >= MAX_TRIES ? 'Hết lượt, đáp án đây' : 'Đáp án đây') : tries <= 1 ? 'Chính xác!' : `Đúng rồi! Lần thử thứ ${tries}`}</p>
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
          <Button className="w-full rounded-[1.25rem] py-4 text-xl [--press:5px]" onClick={check} disabled={!value.trim()}>
            {tries ? `Kiểm tra lại (${tries}/${MAX_TRIES})` : 'Kiểm tra'}
          </Button>
        )}
      </StickyActions>
    </div>
  )
}

/** Những gì em gõ, tô xanh (đúng) / đỏ (sai, thừa) / vàng (sai chính tả nhẹ); ô trống = còn thiếu */
function TypedLine({ tokens, zh }: { tokens: TypedToken[]; zh: boolean }) {
  return (
    <p className={cx('flex flex-wrap items-center gap-1', zh ? 'font-zh text-2xl' : 'text-lg')} aria-label="Chữ em gõ, đã tô màu">
      {tokens.map((t, i) =>
        t.status === 'missing' ? (
          <span key={i} className="inline-block h-8 w-8 rounded-lg border-[1.5px] border-dashed border-seal-500 bg-white dark:bg-ink-900" aria-label="còn thiếu" />
        ) : (
          <span
            key={i}
            className={cx(
              'rounded-lg border-[1.5px] px-1.5 font-semibold',
              t.status === 'ok' && 'border-jade-600 bg-jade-100 text-jade-800 dark:bg-jade-500/20 dark:text-jade-200',
              t.status === 'near' && 'border-amber-500 bg-sun-100 text-amber-800',
              (t.status === 'wrong' || t.status === 'extra') && 'border-seal-500 bg-seal-100 text-seal-700 line-through decoration-2 dark:bg-seal-500/20 dark:text-seal-200',
            )}
          >
            {t.text}
          </span>
        ),
      )}
    </p>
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
