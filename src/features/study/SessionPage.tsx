import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'
import { ArrowUp, CheckCircle2, Loader2, PartyPopper, X, XCircle } from 'lucide-react'
import type { Language } from '@/lib/data-schema'
import { useSettings } from '@/lib/settings'
import { useSpeak } from '@/hooks/useSpeak'
import { playCorrect, playLevelUp, playWrong } from '@/lib/sounds'
import { Badge, Button, Card, ProgressBar, cx } from '@/components/ui'
import { Confetti } from '@/components/Confetti'
import { EXERCISE_LABEL, LADDER_LABEL, availableExercises, pickExercise, suggestRating, type ExerciseKind, type Rating } from './ladder'
import { buildSpec, capabilities, meaningOf, type ExampleRef, type ExerciseSpec, type SpecContext, type StudyCard } from './spec'
import { buildSessionQueue, exampleForWord, getDailyCounts, loadPools, loadStudyCard, recordAnswer, type DailyCounts } from './store'
import { reinsertOffset, type QueueItem } from './queue'
import { isShortTerm } from './fsrs'
import { RatingBar } from './RatingBar'
import {
  ChoiceExercise,
  IntroExercise,
  ReorderExercise,
  SpeakExercise,
  WriteHanziExercise,
  TypeExercise,
  useKeys,
  zhFont,
  type ExerciseResult,
} from './Exercises'

interface Current {
  item: QueueItem
  sc: StudyCard
  kind: ExerciseKind
  spec: ExerciseSpec
  example?: ExampleRef
  startedAt: number
}

type Pools = Awaited<ReturnType<typeof loadPools>>
const MAX_RESHOW = 3

export default function SessionPage() {
  const [params] = useSearchParams()
  const deckId = params.get('bo') ?? undefined
  const extra = params.get('them') === '1'
  const leech = params.get('che-do') === 'hay-quen'
  const navigate = useNavigate()
  const settings = useSettings()
  const { say: speakRaw, error: speechError, autoPlay } = useSpeak()

  const [queue, setQueue] = useState<QueueItem[] | null>(null)
  const [pos, setPos] = useState(0)
  const [current, setCurrent] = useState<Current | null>(null)
  const [result, setResult] = useState<{ r: ExerciseResult; suggested: Rating } | null>(null)
  const [saving, setSaving] = useState(false)
  const [summary, setSummary] = useState({ answered: 0, correct: 0, levelUps: 0, newCards: 0 })
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const recent = useRef<ExerciseKind[]>([])
  const pools = useRef(new Map<Language, Pools>())
  const reshown = useRef(new Map<string, number>())
  const swipe = useRef<number | null>(null)

  useEffect(() => {
    buildSessionQueue({ deckId, extra, leech })
      .then(setQueue)
      .catch((e: Error) => setError(`Không tạo được phiên học: ${e.message}`))
  }, [deckId, extra, leech])

  // Chuẩn bị thẻ hiện tại: chọn dạng bài theo bậc, dựng đề
  useEffect(() => {
    if (!queue || pos >= queue.length) return setCurrent(null)
    let cancelled = false
    ;(async () => {
      const item = queue[pos]
      const sc = await loadStudyCard(item)
      if (!sc) return !cancelled && setPos((p) => p + 1)
      const lang = sc.card.language
      let pool = pools.current.get(lang)
      if (!pool) {
        pool = await loadPools(lang)
        pools.current.set(lang, pool)
      }
      const ctx: SpecContext = {
        rng: Math.random,
        wordPool: pool.words,
        sentencePool: pool.sentences,
        exampleFor: (w) => exampleForWord(w, pool!.sentenceByWord),
      }
      const level = sc.card.srs ? sc.card.ladderLevel : 0
      const kind = pickExercise(availableExercises(level, capabilities(sc, ctx)), recent.current)
      const spec = buildSpec(sc, kind, ctx)
      const example = sc.cardType === 'word' ? ctx.exampleFor(sc.card) : undefined
      if (!cancelled) {
        setCurrent({ item, sc, kind, spec, example, startedAt: Date.now() })
        setResult(null)
      }
    })().catch((e: Error) => setError(`Lỗi khi chuẩn bị thẻ: ${e.message}`))
    return () => {
      cancelled = true
    }
  }, [queue, pos])

  useEffect(() => {
    if (!notice) return
    const t = setTimeout(() => setNotice(null), 3500)
    return () => clearTimeout(t)
  }, [notice])

  const language = current?.sc.card.language ?? 'en'
  const say = useCallback((text: string, rate?: number) => speakRaw(text, language, rate), [speakRaw, language])

  const onAnswer = (r: ExerciseResult) => {
    if (!current || result) return
    const ms = Date.now() - current.startedAt
    const suggested = r.suggested ?? (r.selfRated ? 3 : suggestRating({ ...r, ms, kind: current.kind }))
    if (settings.soundEffects && !r.selfRated && r.speechScore === undefined) (r.correct ? playCorrect : playWrong)()
    setResult({ r, suggested })
  }

  const onRate = async (rating: Rating) => {
    if (!current || !result || saving || !queue) return
    setSaving(true)
    try {
      const out = await recordAnswer(
        { item: current.item, card: current.sc, kind: current.kind, rating, correct: result.r.correct, ms: Date.now() - current.startedAt, speechScore: result.r.speechScore },
        settings,
      )
      if (out.ladder.change === 'up' && settings.soundEffects) playLevelUp()
      setSummary((s) => ({
        answered: s.answered + 1,
        correct: s.correct + (rating > 1 ? 1 : 0),
        levelUps: s.levelUps + (out.ladder.change === 'up' ? 1 : 0),
        newCards: s.newCards + (current.kind === 'intro' && !current.sc.card.srs ? 1 : 0),
      }))
      recent.current = [...recent.current.slice(-5), current.kind]

      const next = [...queue]
      let insertAt = pos + 1
      // Từ mới → học ngay một câu chứa từ đó
      if (out.companionSentenceId && !next.slice(pos + 1).some((q) => q.id === out.companionSentenceId)) {
        next.splice(insertAt++, 0, { cardType: 'sentence', id: out.companionSentenceId, isNew: true, added: 'companion' })
        setNotice('+1 câu đi kèm từ mới')
      }
      // Đến hạn lại ngay trong phiên (bước học ngắn) → chèn lại vài thẻ sau
      const shown = reshown.current.get(current.item.id) ?? 0
      if (isShortTerm({ due: out.due } as never, new Date()) && shown < MAX_RESHOW) {
        reshown.current.set(current.item.id, shown + 1)
        next.splice(insertAt + reinsertOffset(next.length - insertAt), 0, { ...current.item, isNew: false, added: 'review' })
        if (rating === 1) setNotice('Thẻ này sẽ quay lại sau vài thẻ để ôn ngay')
      }
      setQueue(next)
      setPos(pos + 1)
    } catch (e) {
      setError(`Không lưu được kết quả: ${(e as Error).message}`)
    } finally {
      setSaving(false)
    }
  }

  useKeys(!!result && !saving, (e) => {
    const n = Number(e.key)
    if (n >= 1 && n <= 4) onRate(n as Rating)
    else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onRate(result!.suggested)
    } else if (e.key.toLowerCase() === 'r' && current) say(audioOf(current))
  })
  // Enter trong ô gõ đã dùng để nộp bài — sau khi chấm thì Enter để sang thẻ tiếp
  useEffect(() => {
    if (!result) return
    const on = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && (e.target as HTMLElement).tagName === 'INPUT') {
        e.preventDefault()
        onRate(result.suggested)
      }
    }
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  })

  if (error) {
    return (
      <Shell onExit={() => navigate('/hoc')}>
        <div role="alert" className="rounded-2xl bg-rose-50 px-4 py-3 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300">
          {error}
        </div>
      </Shell>
    )
  }
  if (!queue) {
    return (
      <Shell onExit={() => navigate('/hoc')}>
        <p className="flex items-center justify-center gap-2 py-20 text-slate-500">
          <Loader2 className="size-5 animate-spin" /> Đang chuẩn bị phiên học…
        </p>
      </Shell>
    )
  }
  if (pos >= queue.length) return <SessionDone summary={summary} total={queue.length} deckId={deckId} />
  if (!current) return <Shell onExit={() => navigate('/hoc')} progress={pos / queue.length} />

  const { sc, spec, kind } = current
  const common = { language, answered: !!result, onAnswer, say, autoPlay }

  return (
    <Shell onExit={() => navigate('/hoc')} progress={pos / queue.length} counter={`Còn ${queue.length - pos} thẻ`}>
      <div className="mb-4 flex flex-wrap items-center justify-center gap-1.5">
        {current.item.added === 'companion' && <Badge tone="emerald">Câu đi kèm từ mới</Badge>}
        {current.item.added === 'review' && <Badge tone="rose">Ôn lại</Badge>}
        {current.item.isNew && !sc.card.srs && !current.item.added && <Badge tone="amber">Mới</Badge>}
        <Badge tone="slate">{sc.cardType === 'word' ? 'Từ' : 'Câu'}</Badge>
        <Badge>
          Bậc {sc.card.srs ? sc.card.ladderLevel : 0} · {LADDER_LABEL[sc.card.srs ? sc.card.ladderLevel : 0]}
        </Badge>
        <Badge tone="slate">{EXERCISE_LABEL[kind]}</Badge>
      </div>
      <p className="-mt-3 mb-3 text-center text-xs text-slate-500" aria-live="polite">
        Đã làm {summary.answered} lượt{notice ? <span className="ml-2 font-medium text-indigo-600 dark:text-indigo-400">· {notice}</span> : null}
      </p>
      {speechError && <p className="mb-3 rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-800 dark:bg-amber-500/10 dark:text-amber-200">🔇 {speechError}</p>}

      <div
        key={`${current.item.id}-${pos}`}
        className="animate-[fade-in_.25s_ease-out]"
        onPointerDown={(e) => (swipe.current = e.clientX)}
        onPointerUp={(e) => {
          if (!result || swipe.current === null) return
          const dx = e.clientX - swipe.current
          swipe.current = null
          if (dx > 90) onRate(result.suggested)
          else if (dx < -90) onRate(1)
        }}
      >
        <Card className="p-6 md:p-8">
          {spec.kind === 'intro' && <IntroExercise {...common} spec={spec} card={sc} example={current.example} />}
          {(spec.kind === 'choose-meaning' ||
            spec.kind === 'listen-choose-meaning' ||
            spec.kind === 'image-choose-word' ||
            spec.kind === 'choose-word' ||
            spec.kind === 'cloze' ||
            spec.kind === 'tone' ||
            spec.kind === 'choose-translation' ||
            spec.kind === 'listen-choose-translation') && <ChoiceExercise {...common} spec={spec} />}
          {spec.kind === 'reorder' && <ReorderExercise {...common} spec={spec} />}
          {(spec.kind === 'type-word' || spec.kind === 'dictation' || spec.kind === 'type-sentence') && <TypeExercise {...common} spec={spec} />}
          {spec.kind === 'speak-self' && <SpeakExercise {...common} spec={spec} />}
          {spec.kind === 'write-hanzi' && <WriteHanziExercise {...common} spec={spec} />}
        </Card>
      </div>

      {result && (
        <div className="mt-4 space-y-4">
          <Feedback current={current} result={result.r} />
          <RatingBar suggested={result.suggested} onRate={onRate} disabled={saving} />
        </div>
      )}
    </Shell>
  )
}

function audioOf(c: Current): string {
  return c.sc.cardType === 'word' ? c.sc.card.word : c.sc.card.text
}

function Feedback({ current, result }: { current: Current; result: ExerciseResult }) {
  const { sc } = current
  const lang = sc.card.language
  const tone = result.selfRated ? 'indigo' : result.correct ? 'emerald' : 'rose'
  return (
    <div
      className={cx(
        'flex items-start gap-3 rounded-2xl px-4 py-3',
        tone === 'emerald' && 'bg-emerald-50 text-emerald-900 dark:bg-emerald-500/10 dark:text-emerald-100',
        tone === 'rose' && 'bg-rose-50 text-rose-900 dark:bg-rose-500/10 dark:text-rose-100',
        tone === 'indigo' && 'bg-indigo-50 text-indigo-900 dark:bg-indigo-500/10 dark:text-indigo-100',
      )}
      role="status"
    >
      {result.correct ? <CheckCircle2 className="mt-0.5 size-5 shrink-0" /> : <XCircle className="mt-0.5 size-5 shrink-0" />}
      <div className="min-w-0">
        <p className="font-semibold">
          {result.selfRated ? 'Bạn tự chấm nhé' : result.speechScore !== undefined ? `Bài nói: ${Math.round(result.speechScore * 100)}%` : result.correct ? (result.near ? 'Gần đúng!' : 'Chính xác!') : 'Chưa đúng'}
        </p>
        {sc.cardType === 'word' ? (
          <p>
            <span className={cx('font-semibold', zhFont(lang))}>{sc.card.word}</span>
            {(sc.card.pinyin || sc.card.ipa) && <span className="opacity-75"> {sc.card.pinyin ?? sc.card.ipa}</span>} — {meaningOf(sc.card) ?? ''}
          </p>
        ) : (
          <p>
            <span className={cx('font-semibold', zhFont(lang))}>{sc.card.text}</span>
            <span className="block opacity-80">{sc.card.translationVi}</span>
          </p>
        )}
      </div>
    </div>
  )
}

function Shell({ children, onExit, progress, counter }: { children?: React.ReactNode; onExit: () => void; progress?: number; counter?: string }) {
  return (
    <div className="mx-auto flex min-h-dvh max-w-2xl flex-col px-4 pt-4 pb-10">
      <div className="mb-6 flex items-center gap-3">
        <button onClick={onExit} className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Thoát phiên học">
          <X className="size-5" />
        </button>
        {progress !== undefined && <ProgressBar value={progress} label="Tiến độ phiên học" />}
        {counter && <span className="shrink-0 text-sm text-slate-500 tabular-nums">{counter}</span>}
      </div>
      {children}
    </div>
  )
}

function SessionDone({ summary, total, deckId }: { summary: { answered: number; correct: number; levelUps: number; newCards: number }; total: number; deckId?: string }) {
  const settings = useSettings()
  const [counts, setCounts] = useState<DailyCounts | null>(null)
  useEffect(() => {
    getDailyCounts({ deckId }).then(setCounts)
  }, [deckId])
  const goalDone = counts && counts.newWordsToday >= settings.newWordsPerDay && counts.newSentencesToday >= settings.newSentencesPerDay

  if (total === 0) {
    return (
      <div className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center gap-4 px-4 text-center">
        <span className="text-6xl">🎉</span>
        <h1 className="text-2xl font-bold">Hôm nay không còn thẻ nào!</h1>
        <p className="text-slate-500">
          Bạn đã ôn hết thẻ đến hạn và học đủ mục tiêu từ mới hôm nay ({settings.newWordsPerDay} từ, {settings.newSentencesPerDay} câu).
        </p>
        <div className="flex gap-2">
          <Link to="/">
            <Button variant="secondary">Về trang chủ</Button>
          </Link>
          <Button onClick={() => (window.location.href = `/hoc/phien?them=1${deckId ? `&bo=${encodeURIComponent(deckId)}` : ''}`)}>
            Học thêm thẻ mới
          </Button>
        </div>
      </div>
    )
  }
  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center gap-5 px-4 text-center">
      <span className="grid size-20 place-items-center rounded-3xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">
        <PartyPopper className="size-10" />
      </span>
      <h1 className="text-3xl font-bold">Xong phiên học!</h1>
      {goalDone && <Confetti />}
      {goalDone && <p className="rounded-2xl bg-emerald-50 px-4 py-2 font-medium text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">🎯 Bạn đã hoàn thành mục tiêu hôm nay!</p>}
      <div className="grid w-full grid-cols-3 gap-2">
        <Card className="p-3">
          <p className="text-2xl font-bold">{summary.answered}</p>
          <p className="text-xs text-slate-500">lượt ôn</p>
        </Card>
        <Card className="p-3">
          <p className="text-2xl font-bold">{summary.answered ? Math.round((summary.correct / summary.answered) * 100) : 0}%</p>
          <p className="text-xs text-slate-500">nhớ đúng</p>
        </Card>
        <Card className="p-3">
          <p className="flex items-center justify-center gap-1 text-2xl font-bold">
            <ArrowUp className="size-5 text-emerald-500" />
            {summary.levelUps}
          </p>
          <p className="text-xs text-slate-500">lần lên bậc</p>
        </Card>
      </div>
      {counts && (
        <p className="text-sm text-slate-500">
          Hôm nay: {counts.newWordsToday}/{settings.newWordsPerDay} từ mới · {counts.newSentencesToday}/{settings.newSentencesPerDay} câu mới
        </p>
      )}
      <div className="flex gap-2">
        <Link to="/">
          <Button variant="secondary">Về trang chủ</Button>
        </Link>
        <Button onClick={() => window.location.reload()}>Học tiếp</Button>
      </div>
    </div>
  )
}
