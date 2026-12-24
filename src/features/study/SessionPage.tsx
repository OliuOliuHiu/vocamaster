import { Mascot } from '@/components/Mascot'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'
import { ArrowUp, CheckCircle2, Loader2, Play, RotateCcw, Star, X, XCircle } from 'lucide-react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '@/db/db'
import type { LadderLevel } from '@/db/types'
import { RoboticVoiceNotice, SpeechNotice } from '@/components/SpeechNotice'
import type { Language } from '@/lib/data-schema'
import { useSettings } from '@/lib/settings'
import { useSpeak } from '@/hooks/useSpeak'
import { SPEECH_ERRORS, canSpeak, usesRoboticVoice } from '@/lib/speech'
import { getCharProgress, hanChars, handwritingOn, markTraced, markWritten, untraced, unwritten, type CharProgress } from '@/features/chinese/charProgress'
import { playCorrect, playLevelUp, playWrong } from '@/lib/sounds'
import { WritingQuiz } from '@/features/chinese/HanziWriterViews'
import { Badge, Button, Card, ProgressBar, StickyActions, cx } from '@/components/ui'
import { Confetti } from '@/components/Confetti'
import { LangMark } from '@/components/Notebook'
import { RankSeal, StreakFlame, XpBar } from '@/components/Reward'
import { useProgress } from '@/features/stats/useProgress'
import { XP_CORRECT, XP_WRONG } from '@/features/stats/level'
import { EXERCISE_LABEL, LADDER_LABEL, availableExercises, pickExercise, practiceExercises, suggestRating, type ExerciseKind, type Rating } from './ladder'
import { decodeItems, encodeItems } from './items'
import { buildSpec, capabilities, meaningOf, type ExampleRef, type ExerciseSpec, type SpecContext, type StudyCard } from './spec'
import { clearActiveSession, dayOf, loadActiveSession, newSessionId, saveActiveSession, sessionScope, stillSuitable, type SavedSession, type SessionOutcome } from './resume'
import { addExtraTime, buildSessionQueue, exampleForWord, getDailyCounts, loadPools, loadStudyCard, promoteCard, recordAnswer, studyClock, type AnswerOutcome, type DailyCounts } from './store'
import { EXTRA_ROUND_SEC, countedMs, dailyGoal } from './time'
import { useActiveClock } from './activeClock'
import { parseTopicScope, topicSessionHref } from '@/features/topics/links'
import { themeById } from '@/features/topics/themes'
import { ThemeIcon } from '@/features/topics/ThemeIcon'
import type { TopicScope } from './store'
import { getSettings } from '@/lib/settings'
import { quickReview, readyQueue, reinsertOffset, type QueueItem } from './queue'
import { isShortTerm, waitsForDue } from './fsrs'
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
  /** Máy có giọng đọc ngôn ngữ của thẻ */
  canListen: boolean
  /** Giọng đọc là loại máy móc (espeak…) */
  robotic: boolean
  /** Chữ Hán gặp lần đầu cần tập tô ở bước làm quen */
  trace: string[]
  /** Từ tiếng Trung: chấm xong thì sang màn riêng viết lại chữ từ trí nhớ */
  writeAfter: boolean
}

/** Trả lời đúng (không phải tự chấm/bài nói) thì tự sang thẻ sau chừng này ms. */
/** Đủ thời gian để đọc lại đáp án và đổi mức chấm (vd. đoán may thì bấm Quên/Khó) */
const AUTO_ADVANCE_MS = 3000

type Pools = Awaited<ReturnType<typeof loadPools>>
const MAX_RESHOW = 3

export default function SessionPage() {
  const [params] = useSearchParams()
  const deckId = params.get('deck') ?? undefined
  // Học theo chủ đề: từ mới trong chủ đề, ôn mọi thẻ đến hạn cùng ngôn ngữ
  const topicKey = [params.get('theme'), params.get('lang'), params.get('level')].join('|')
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const topic = useMemo(() => parseTopicScope(params), [topicKey])
  const extra = params.get('extra') === '1'
  const mode = params.get('mode')
  const leech = mode === 'leech'
  const starred = mode === 'starred'
  /** Ôn ngay: luyện tự do — không ghi lịch ôn, không đổi bậc (cuối buổi hỏi người dùng có muốn nâng bậc) */
  const practice = mode === 'practice'
  const itemsParam = mode === 'review' || practice ? params.get('cards') : null
  const navigate = useNavigate()
  const settings = useSettings()
  const scope = useMemo(() => sessionScope({ deckId, topic, extra }), [deckId, topic, extra])
  /** Phiên hằng ngày: kiểm tra phiên đang dở trước ('check'), rồi tạo mới hoặc tiếp tục */
  const [start, setStart] = useState<'check' | 'new' | 'resume'>(mode ? 'new' : 'check')
  const [saved, setSaved] = useState<SavedSession | null>(null)
  /** ID phiên (ghi kèm vào mỗi lượt ôn) và ID nhật ký của lượt chấm cuối cùng đã tính vào trạng thái phiên */
  const [sessionId, setSessionId] = useState(newSessionId)
  const [lastLogId, setLastLogId] = useState(0)
  const { say: speakRaw, error: speechError, autoPlay } = useSpeak()

  const [queue, setQueue] = useState<QueueItem[] | null>(null)
  const [pos, setPos] = useState(0)
  const [current, setCurrent] = useState<Current | null>(null)
  const [result, setResult] = useState<{ r: ExerciseResult; suggested: Rating } | null>(null)
  const [saving, setSaving] = useState(false)
  const [summary, setSummary] = useState({ answered: 0, correct: 0, levelUps: 0, newCards: 0 })
  const [outcomes, setOutcomes] = useState<Outcome[]>([])
  /** Số lượt nhớ đúng liên tiếp trong phiên: quên một thẻ là về 0 */
  const [combo, setCombo] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const recent = useRef<ExerciseKind[]>([])
  const pools = useRef(new Map<Language, Pools>())
  const reshown = useRef(new Map<string, number>())
  const swipe = useRef<number | null>(null)
  const voices = useRef(new Map<Language, { canListen: boolean; robotic: boolean }>())
  const chars = useRef<CharProgress | null>(null)
  const settingsRef = useRef(settings)
  settingsRef.current = settings
  /** Số thẻ của phiên lúc bắt đầu: tiến độ chỉ tính trên các thẻ này để con số không tăng lên giữa chừng */
  const [baseTotal, setBaseTotal] = useState(0)
  const [baseDone, setBaseDone] = useState(0)
  const [autoNext, setAutoNext] = useState(false)
  /** Phiên học hằng ngày (không phải ôn thẻ ghim / hay quên / danh sách riêng): chia theo thời gian */
  const daily = !mode
  const clock = useActiveClock()
  /** Số giây đã học hôm nay, gồm cả phiên này */
  const [studiedSec, setStudiedSec] = useState(0)
  /** Mốc dừng tiếp theo: đủ mục tiêu ngày, hoặc hết một lượt học thêm */
  const [checkpointSec, setCheckpointSec] = useState(Infinity)
  /** Đang ở màn hình nghỉ "Hoàn thành hôm nay / Học tiếp" */
  const [paused, setPaused] = useState(false)
  /** Đã hết bài phù hợp để lấy thêm */
  const [exhausted, setExhausted] = useState(false)
  const topUps = useRef(0)
  /** Màn viết lại chữ Hán vừa ôn, hiện riêng giữa hai thẻ */
  const [writeStep, setWriteStep] = useState<WriteStepData | null>(null)
  /** Người học chọn "Ôn nhanh" ở màn nghỉ: làm hết các lượt ôn nhanh rồi nghỉ lại */
  const [quickRun, setQuickRun] = useState<'no' | 'running' | 'done'>('no')
  const autoTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const cancelAuto = () => {
    if (autoTimer.current) clearTimeout(autoTimer.current)
    autoTimer.current = null
    setAutoNext(false)
  }

  useEffect(() => {
    if (start !== 'check') return
    loadActiveSession(scope)
      .then((s) => (s ? setSaved(s) : setStart('new')))
      .catch(() => setStart('new'))
  }, [start, scope])

  useEffect(() => {
    if (start === 'check') return
    const items = itemsParam ? decodeItems(itemsParam) : undefined
    const resume = start === 'resume' ? saved : null
    // Tiếp tục: chỉ lấy lại danh sách ID; thời gian đã học đọc lại từ nhật ký ôn nên không bị cộng trùng
    const build = resume
      ? Promise.resolve(resume.items)
      : buildSessionQueue({ deckId, extra, leech, starred, items, topic }).then((q) =>
          // Ôn ngay: mỗi thẻ luyện vài lượt, mỗi lượt một dạng bài khác (pickExercise tránh lặp dạng vừa làm)
          practice ? Array.from({ length: PRACTICE_ROUNDS }, () => q.map((x) => ({ ...x, isNew: false }))).flat() : q,
        )
    Promise.all([build, studyClock(), getSettings()])
      .then(([q, { studiedSec: studied }, s]) => {
        const goal = dailyGoal(studied, s.dailyMinutes)
        setStudiedSec(studied)
        setCheckpointSec(goal.reached ? studied + EXTRA_ROUND_SEC : goal.goalSec)
        setExhausted(q.length === 0)
        setQueue(q)
        setBaseTotal(resume ? resume.baseTotal : q.length)
        setBaseDone(resume ? resume.baseDone : 0)
        if (resume) {
          setSummary(resume.summary)
          setOutcomes(resume.outcomes)
          setSessionId(resume.id)
          setLastLogId(resume.lastLogId)
        }
      })
      .catch((e: Error) => setError(`Không tạo được phiên học: ${e.message}`))
  }, [deckId, extra, leech, starred, itemsParam, topic, start, saved, practice])

  // Chuẩn bị thẻ hiện tại: chọn dạng bài theo bậc, dựng đề
  useEffect(() => {
    if (!queue || pos >= queue.length) return setCurrent(null)
    let cancelled = false
    ;(async () => {
      // Thẻ ôn ngay chưa tới giờ hỏi lại: đổi chỗ với thẻ sẵn sàng phía sau (hoặc để buổi sau)
      const ready = readyQueue(queue, pos, Date.now())
      if (ready) return !cancelled && setQueue(ready)
      const item = queue[pos]
      const sc = await loadStudyCard(item)
      // Thẻ đã xóa, tạm ngưng, về Inbox, bộ bị tắt, hoặc thẻ mới đã được đánh dấu biết: bỏ qua
      // Ôn ngay: người dùng chủ động chọn thẻ này → không bỏ qua vì bộ đang tắt
      if (!sc || (!practice && !(await stillSuitable(sc, item)))) return !cancelled && setPos((p) => p + 1)
      const lang = sc.card.language
      let pool = pools.current.get(lang)
      if (!pool) {
        pool = await loadPools(lang)
        pools.current.set(lang, pool)
      }
      let voice = voices.current.get(lang)
      if (!voice) {
        const enVoice = settingsRef.current.enVoice
        voice = { canListen: await canSpeak(lang, enVoice), robotic: await usesRoboticVoice(lang, enVoice) }
        voices.current.set(lang, voice)
      }
      const { canListen, robotic } = voice
      if (lang === 'zh' && !chars.current) chars.current = await getCharProgress()
      const progress = chars.current ?? {}
      const mode = settingsRef.current.handwriting
      const ctx: SpecContext = {
        rng: Math.random,
        wordPool: pool.words,
        sentencePool: pool.sentences,
        exampleFor: (w) => exampleForWord(w, pool!.sentenceByWord, pool!.known),
        canListen,
        showEmoji: settingsRef.current.showEmoji,
        hanViet: settingsRef.current.showHanViet,
        writing: (w) => (!handwritingOn(mode, w.level) ? 'off' : unwritten(w.word, progress).length ? 'required' : 'optional'),
      }
      const level = sc.card.srs ? sc.card.ladderLevel : 0
      const kind = pickExercise(practice ? practiceExercises(capabilities(sc, ctx)) : availableExercises(level, capabilities(sc, ctx)), recent.current)
      const spec = buildSpec(sc, kind, ctx)
      const example = sc.cardType === 'word' ? ctx.exampleFor(sc.card) : undefined
      // Từ tiếng Trung mới, có luyện viết: tập tô những chữ chưa gặp bao giờ
      const trace =
        kind === 'intro' && sc.cardType === 'word' && lang === 'zh' && handwritingOn(mode, sc.card.level) && hanChars(sc.card.word).length <= 4
          ? untraced(sc.card.word, progress)
          : []
      const writeAfter =
        sc.cardType === 'word' && lang === 'zh' && kind !== 'intro' && kind !== 'write-hanzi' && ctx.writing!(sc.card) !== 'off' && hanChars(sc.card.word).length <= 4
      if (!cancelled) {
        setCurrent({ item, sc, kind, spec, example, canListen, robotic, trace, writeAfter })
        setResult(null)
      }
    })().catch((e: Error) => setError(`Lỗi khi chuẩn bị thẻ: ${e.message}`))
    return () => {
      cancelled = true
    }
  }, [queue, pos])

  // Mỗi thẻ đo lại từ lúc hiện ra; thời gian ở màn hình nghỉ hay lúc tải không tính
  useEffect(() => {
    if (current) clock.reset()
  }, [current, clock])

  // Hết bài đã xếp mà chưa tới mốc: lấy thêm một ít bài vừa với phần thời gian còn lại
  const needTopUp = !!queue && pos >= queue.length && daily && !paused && !exhausted && studiedSec < checkpointSec
  useEffect(() => {
    if (!needTopUp) return
    if (topUps.current >= 5) return setExhausted(true)
    topUps.current++
    let cancelled = false
    buildSessionQueue({ deckId, extra, topic, budgetSec: checkpointSec - studiedSec })
      .then((more) => {
        if (cancelled) return
        if (!more.length) return setExhausted(true)
        setQueue((q) => [...(q ?? []), ...more])
        setBaseTotal((t) => t + more.length)
      })
      .catch((e: Error) => setError(`Không lấy thêm được bài: ${e.message}`))
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [needTopUp])

  // Lưu phiên đang dở sau mỗi thay đổi; hết bài (và không lấy thêm) thì xóa
  useEffect(() => {
    if (!daily || !queue || start === 'check') return
    const rest = queue.slice(pos)
    if (!rest.length) {
      if (!needTopUp) void clearActiveSession()
      return
    }
    void saveActiveSession({ id: sessionId, scope, href: window.location.pathname + window.location.search, day: dayOf(new Date()), lastLogId, items: rest, baseTotal, baseDone, summary, outcomes })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queue, pos, baseTotal, baseDone, summary, outcomes, needTopUp, lastLogId])

  const onContinue = () => {
    setCheckpointSec(studiedSec + EXTRA_ROUND_SEC)
    setExhausted(false)
    setPaused(false)
    setQuickRun('no')
    topUps.current = 0
    clock.reset()
  }

  /** Ở màn nghỉ, người học chọn ôn nhanh các từ vừa học (không tính điểm) */
  const onQuickReview = () => {
    if (!queue) return
    setQueue([...queue.slice(0, pos), ...quickReview(queue.slice(pos), Date.now()), ...queue.slice(pos)])
    setQuickRun('running')
    setPaused(false)
    clock.reset()
  }

  /** Viết xong (hoặc bỏ qua): tính giờ rồi sang thẻ sau, đủ mốc thì nghỉ */
  const onWriteStepDone = (ms: number) => {
    const total = studiedSec + countedMs(ms) / 1000
    void addExtraTime(ms)
    setStudiedSec(total)
    setWriteStep(null)
    if (total >= checkpointSec && (daily || (!!queue && pos < queue.length))) setPaused(true)
    clock.reset()
  }

  // Thẻ mới hay màn viết chữ luôn bắt đầu từ đầu trang, không phải kéo mới thấy
  useEffect(() => window.scrollTo(0, 0), [pos, writeStep, paused])

  useEffect(() => {
    if (!notice) return
    const t = setTimeout(() => setNotice(null), 3500)
    return () => clearTimeout(t)
  }, [notice])

  const language = current?.sc.card.language ?? 'en'
  const say = useCallback((text: string, rate?: number) => speakRaw(text, language, rate), [speakRaw, language])

  const onTraced = (list: string[]) => {
    const now = new Date().toISOString()
    for (const c of list) chars.current = { ...chars.current, [c]: { ...chars.current?.[c], tracedAt: now } }
    void markTraced(list)
  }

  const onWritten = (list: string[]) => {
    const now = new Date().toISOString()
    for (const c of list) chars.current = { ...chars.current, [c]: { ...chars.current?.[c], writtenAt: now } }
    void markWritten(list)
  }

  const onAnswer = (r: ExerciseResult) => {
    if (!current || result) return
    // Tự viết đúng chữ Hán từ trí nhớ → các chữ này không bắt viết lại ở từ khác
    if (current.kind === 'write-hanzi' && r.correct && current.sc.cardType === 'word') onWritten(hanChars(current.sc.card.word))
    const ms = clock.read()
    const suggested = r.suggested ?? (r.selfRated ? 3 : suggestRating({ ...r, ms, kind: r.altKind ?? current.kind }))
    if (settings.soundEffects && !r.selfRated && r.speechScore === undefined) (r.correct ? playCorrect : playWrong)()
    setResult({ r, suggested })
  }

  /** Từ mới mà người học đã biết: đánh dấu "đã biết" rồi sang thẻ tiếp. Không ghi lượt học nên không tính vào số từ mới hôm nay. */
  const onKnown = async () => {
    if (!current || current.sc.cardType !== 'word' || result || saving || !queue) return
    setSaving(true)
    try {
      await db.words.update(current.sc.card.id, { knownAt: new Date(), updatedAt: new Date() })
      pools.current.get(current.sc.card.language)?.known.add(current.sc.card.word)
      setNotice(`Đã đánh dấu “${current.sc.card.word}” là đã biết. Bấm nhầm thì bỏ đánh dấu trong Kho.`)
      if (!current.item.added) setBaseDone((d) => d + 1)
      setPos(pos + 1)
    } catch (e) {
      setError(`Không lưu được: ${(e as Error).message}`)
    } finally {
      setSaving(false)
    }
  }

  const onRate = async (rating: Rating) => {
    if (!current || !result || saving || !queue) return
    cancelAuto()
    setSaving(true)
    const ms = clock.read()
    /** Ôn nhanh trước khi nghỉ: không ghi điểm, không đổi lịch (thời gian vẫn tính) */
    const quick = current.item.added === 'quick'
    try {
      const out: AnswerOutcome = practice || quick
        ? // Không ghi gì vào thẻ; quên thì cho thẻ quay lại vài thẻ sau như phiên thường
          { logId: lastLogId, ladder: { ladderLevel: current.sc.card.ladderLevel, correctStreak: current.sc.card.correctStreak, change: 'same' }, due: rating === 1 ? new Date() : new Date(Date.now() + 86400_000) }
        : await recordAnswer(
            { item: current.item, card: current.sc, kind: result.r.altKind ?? current.kind, rating, correct: result.r.correct, ms, speechScore: result.r.speechScore, holdLadder: result.r.holdLadder, ...(daily ? { sessionId } : {}) },
            settings,
          )
      if (practice || quick) await addExtraTime(ms)
      setLastLogId(out.logId)
      if (out.ladder.change === 'up' && settings.soundEffects) playLevelUp()
      // Từ vừa học thành "đã biết": các câu sau trong phiên được phép chứa nó
      if (current.sc.cardType === 'word') pools.current.get(current.sc.card.language)?.known.add(current.sc.card.word)
      if (!quick) setSummary((s) => ({
        answered: s.answered + 1,
        correct: s.correct + (rating > 1 ? 1 : 0),
        levelUps: s.levelUps + (out.ladder.change === 'up' ? 1 : 0),
        newCards: s.newCards + (current.kind === 'intro' && !current.sc.card.srs ? 1 : 0),
      }))
      setCombo((c) => (rating > 1 ? c + 1 : 0))
      recent.current = [...recent.current.slice(-5), current.kind]
      if (!quick) setOutcomes((o) => [
        ...o,
        {
          cardType: current.sc.cardType,
          id: current.sc.card.id,
          language: current.sc.card.language,
          label: current.sc.cardType === 'word' ? current.sc.card.word : current.sc.card.text,
          meaning: current.sc.cardType === 'word' ? meaningOf(current.sc.card) : current.sc.card.translationVi,
          forgot: rating === 1,
          levelUp: out.ladder.change === 'up' ? out.ladder.ladderLevel : null,
        },
      ])

      const next = [...queue]
      const insertAt = pos + 1
      // Từ mới → học thêm một câu chứa từ đó, cách vài thẻ để không lặp lại câu ví dụ vừa thấy
      if (out.companionSentenceId && !next.slice(pos + 1).some((q) => q.id === out.companionSentenceId)) {
        next.splice(insertAt + Math.min(next.length - insertAt, 2), 0, { cardType: 'sentence', id: out.companionSentenceId, isNew: true, added: 'companion' })
        setNotice('+1 câu đi kèm từ mới')
      }
      // Đến hạn lại ngay trong phiên (bước học ngắn) → chèn lại vài thẻ sau, nhưng chưa tới giờ hẹn thì chưa hỏi
      const shown = reshown.current.get(current.item.id) ?? 0
      if (!quick && isShortTerm({ due: out.due } as never, new Date()) && shown < MAX_RESHOW) {
        reshown.current.set(current.item.id, shown + 1)
        next.splice(insertAt + reinsertOffset(next.length - insertAt), 0, { ...current.item, isNew: false, added: 'review', ...(waitsForDue(current.sc.card.srs) ? { notBefore: out.due.getTime() } : { notBefore: undefined }) })
        if (rating === 1) setNotice('Thẻ này sẽ quay lại sau vài thẻ để ôn ngay')
      }
      // Mọi lượt đều tính giờ, kể cả ôn nhanh và Ôn ngay
      const total = studiedSec + countedMs(ms) / 1000
      setStudiedSec(total)
      const reached = total >= checkpointSec
      setQueue(next)
      if (!current.item.added) setBaseDone((d) => d + 1)
      if (reached) {
        // Đủ mốc là nghỉ ngay; chỉ đi tiếp khi người học đã chọn ôn nhanh và còn lượt ôn nhanh.
        // Danh sách tự chọn (Ôn ngay, thẻ ghim…) vừa hết thì sang thẳng màn tổng kết.
        const more = quickRun === 'running' && next[insertAt]?.added === 'quick'
        if (!more && (daily || insertAt < next.length)) {
          setPaused(true)
          if (quickRun === 'running') setQuickRun('done')
        }
      } else if (current.writeAfter && current.sc.cardType === 'word') {
        const w = current.sc.card
        setWriteStep({ word: w.word, pinyin: w.pinyin, meaning: meaningOf(w) })
      }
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

  // Đúng rồi thì tự sang thẻ sau với mức gợi ý; bấm mức khác (hoặc "Giữ lại") trước khi hết giờ để đổi
  const onRateRef = useRef(onRate)
  onRateRef.current = onRate
  useEffect(() => {
    if (!result) return
    const { r } = result
    // Bài viết chữ: để người học tự luyện viết thêm bao lâu tùy thích, không tự chuyển thẻ
    // Tắt trong Cài đặt → luôn chờ người học tự chấm
    if (!settingsRef.current.autoAdvance) return
    if (!r.correct || r.near || r.selfRated || r.speechScore !== undefined || current?.kind === 'write-hanzi') return
    setAutoNext(true)
    autoTimer.current = setTimeout(() => {
      autoTimer.current = null
      onRateRef.current(result.suggested)
    }, AUTO_ADVANCE_MS)
    return () => {
      if (autoTimer.current) clearTimeout(autoTimer.current)
      autoTimer.current = null
      setAutoNext(false)
    }
  }, [result])

  if (error) {
    return (
      <Shell onExit={() => navigate('/learn')}>
        <div role="alert" className="rounded-2xl border-[1.5px] border-edge bg-seal-100 px-4 py-3 font-medium text-seal-700 dark:bg-seal-500/10 dark:text-seal-300">
          {error}
        </div>
      </Shell>
    )
  }
  if (start === 'check') {
    if (!saved) return <Shell onExit={() => navigate('/learn')} />
    const left = Math.max(0, saved.baseTotal - saved.baseDone)
    return (
      <Shell onExit={() => navigate('/learn')}>
        <Card className="mx-auto max-w-md space-y-4 text-center">
          <h1 className="font-display text-3xl text-balance">Bạn có một phiên đang dở</h1>
          <p className="text-ink-600 dark:text-ink-400">
            Đã làm {saved.summary.answered} lượt, còn {left > 0 ? `${left} thẻ` : `${saved.items.length} thẻ ôn lại`}. Kết quả các thẻ đã làm đã được lưu; thẻ đang làm dở sẽ bắt đầu lại.
          </p>
          <div className="flex flex-col gap-2">
            <Button onClick={() => setStart('resume')}>
              <Play className="size-4 fill-current" /> Tiếp tục phiên đang dở
            </Button>
            <Button
              variant="secondary"
              onClick={async () => {
                await clearActiveSession()
                setSaved(null)
                setStart('new')
              }}
            >
              Bắt đầu phiên mới
            </Button>
          </div>
        </Card>
      </Shell>
    )
  }
  if (!queue) {
    return (
      <Shell onExit={() => navigate('/learn')}>
        <p className="flex items-center justify-center gap-2 py-20 text-ink-500">
          <Loader2 className="size-5 animate-spin" /> Đang chuẩn bị phiên học…
        </p>
      </Shell>
    )
  }
  if (writeStep)
    return (
      <Shell onExit={() => navigate('/learn')} progress={baseTotal ? Math.min(1, baseDone / baseTotal) : 0}>
        <WriteStep key={pos} data={writeStep} onWritten={onWritten} onDone={onWriteStepDone} />
      </Shell>
    )
  const quickCount = quickRun === 'done' ? 0 : quickReview(queue.slice(pos), Date.now()).length
  const doneProps = { summary, outcomes, total: queue.length, deckId, topic, mode, daily, remaining: queue.length - pos, ranOut: exhausted, onContinue: daily ? onContinue : undefined }
  if (paused && !daily)
    return <PauseCard minutes={Math.floor(studiedSec / 60)} goal={settings.dailyMinutes} left={queue.length - pos} onContinue={onContinue} onStop={() => (setPaused(false), setPos(queue.length))} />
  if (paused) return <SessionDone {...doneProps} quickCount={quickCount} onQuickReview={onQuickReview} key={`pause-${baseDone}-${quickRun}`} />
  if (pos >= queue.length && practice) return <PracticeDone outcomes={outcomes} />
  if (pos >= queue.length) {
    if (needTopUp)
      return (
        <Shell onExit={() => navigate('/learn')}>
          <p className="flex items-center justify-center gap-2 py-20 text-ink-500">
            <Loader2 className="size-5 animate-spin" /> Đang lấy thêm bài…
          </p>
        </Shell>
      )
    return <SessionDone {...doneProps} />
  }
  const progress = baseTotal ? Math.min(1, baseDone / baseTotal) : 0
  // Thẻ chèn thêm (câu đi kèm, thẻ quay lại ôn) đếm riêng để số "còn lại" chỉ giảm
  const extraLeft = queue.slice(pos).filter((q) => q.added).length
  const counter = baseTotal - baseDone > 0 ? `Còn ${baseTotal - baseDone} thẻ` : `Ôn lại ${extraLeft} thẻ`
  if (!current) return <Shell onExit={() => navigate('/learn')} progress={progress} />

  const { sc, spec } = current
  const common = { language, answered: !!result, onAnswer, say, autoPlay }

  return (
    <Shell onExit={() => navigate('/learn')} progress={progress} counter={counter} combo={combo}>
      {topic && <TopicBanner topic={topic} />}
      {practice && (
        <p className="mb-3 rounded-2xl border-[1.5px] border-edge bg-white px-3 py-2 text-center text-sm dark:bg-ink-900">
          <strong>Ôn ngay</strong> · luyện tự do, không đổi bậc và lịch ôn của thẻ
        </p>
      )}
      <p className="mb-4 flex flex-wrap justify-center gap-x-1.5 text-center text-xs text-ink-500" aria-live="polite">
        <span>
          Hôm nay {Math.floor(studiedSec / 60)}/{settings.dailyMinutes} phút · Đã làm {summary.answered} lượt
        </span>
        {notice ? (
          <span className="font-semibold text-brand-600 dark:text-brand-400">· {notice}</span>
        ) : (
          extraLeft > 0 && baseTotal - baseDone > 0 && <span>· +{extraLeft} thẻ ôn lại</span>
        )}
      </p>
      {current.canListen && current.robotic && <RoboticVoiceNotice />}
      {(speechError || !current.canListen) && (
        <SpeechNotice message={speechError ?? (language === 'zh' ? SPEECH_ERRORS.noZhVoice : SPEECH_ERRORS.noEnVoice)} language={language} />
      )}

      <div
        key={`${current.item.id}-${pos}`}
        className="animate-[rise_.35s_var(--ease-out-soft)]"
        // Không tính vuốt khi đang viết chữ trong ô luyện viết
        onPointerDown={(e) => (swipe.current = (e.target as HTMLElement).closest('.touch-none') ? null : e.clientX)}
        onPointerUp={(e) => {
          if (!result || swipe.current === null) return
          const dx = e.clientX - swipe.current
          swipe.current = null
          if (dx > 90) onRate(result.suggested)
          else if (dx < -90) onRate(1)
        }}
      >
        <Card className="relative overflow-hidden !p-0">
          <CardHeader current={current} />
          <div className="px-5 pt-7 pb-8 md:px-10 md:pt-9 md:pb-11">
          {spec.kind === 'intro' && <IntroExercise {...common} spec={spec} card={sc} example={current.example} canListen={current.canListen} trace={current.trace} onTraced={onTraced}
            // Chỉ từ thật sự mới (chưa vào lịch ôn), ngoài chế độ Ôn ngay
            onKnown={sc.cardType === 'word' && !sc.card.srs && !practice ? onKnown : undefined} />}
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
          </div>
        </Card>
      </div>

      {result && (
        <StickyActions className="animate-[fade-in_.25s_ease-out] space-y-3 sm:mt-4">
          <Feedback current={current} result={result.r} />
          <RatingBar suggested={result.suggested} onRate={onRate} disabled={saving} />
          {autoNext && (
            <button onClick={cancelAuto} className="block w-full text-center text-xs font-semibold text-brand-700 dark:text-brand-300">
              Tự sang thẻ tiếp… <span className="underline">Giữ lại để xem kỹ</span>
            </button>
          )}
        </StickyActions>
      )}
    </Shell>
  )
}

interface WriteStepData {
  word: string
  pinyin?: string
  meaning?: string
}

/** Màn riêng sau khi chấm một từ tiếng Trung: viết lại chữ từ trí nhớ. Không ảnh hưởng mức chấm, bỏ qua được. */
function WriteStep({ data, onWritten, onDone }: { data: WriteStepData; onWritten: (chars: string[]) => void; onDone: (ms: number) => void }) {
  const { word, pinyin, meaning } = data
  const clock = useActiveClock()
  const [mistakes, setMistakes] = useState<number | null>(null)
  const done = mistakes !== null
  const finish = () => onDone(clock.read())
  useKeys(done, (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return
    e.preventDefault()
    finish()
  })
  return (
    <>
      <Card className="flex animate-[rise_.35s_var(--ease-out-soft)] flex-col items-center gap-3 text-center">
        <h1 className="font-display text-2xl">Viết lại từ vừa ôn</h1>
        <p className="text-ink-600 dark:text-ink-300">
          {pinyin && <strong>{pinyin}</strong>}
          {pinyin && meaning && ' · '}
          {meaning}
        </p>
        {done ? (
          <>
            <p className="py-4 font-zh text-7xl">{word}</p>
            <p className={cx('font-semibold', mistakes === 0 ? 'text-emerald-600' : 'text-ink-600 dark:text-ink-300')}>{mistakes === 0 ? 'Viết đúng hết!' : `Sai ${mistakes} nét`}</p>
          </>
        ) : (
          <>
            <WritingQuiz
              word={word}
              size={240}
              onDone={(r) => {
                setMistakes(r.mistakes)
                // Như bài write-hanzi: sai trung bình ≤ 2 nét mỗi chữ vẫn tính là nhớ
                if (r.mistakes <= r.chars * 2 && !r.hintsUsed) onWritten(hanChars(word))
              }}
            />
            <p className="text-xs text-ink-500">Quên mặt chữ thì bấm “Gợi ý” để hiện chữ mờ rồi tô theo.</p>
          </>
        )}
      </Card>
      <StickyActions className="flex justify-center sm:mt-4">
        <Button variant={done ? 'primary' : 'secondary'} onClick={finish} className="w-full px-8 sm:w-auto">
          {done ? 'Tiếp tục' : 'Bỏ qua phần viết'}
        </Button>
      </StickyActions>
    </>
  )
}

/** Đủ mốc thời gian khi đang ôn danh sách tự chọn (Ôn ngay, thẻ ghim, hay quên, thẻ sai). */
function PauseCard({ minutes, goal, left, onContinue, onStop }: { minutes: number; goal: number; left: number; onContinue: () => void; onStop: () => void }) {
  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center gap-4 px-4 text-center">
      <Mascot name="celebrate" motion="hop" className="w-40" />
      <h1 className="text-4xl text-balance">Nghỉ một chút nhé!</h1>
      <p className="text-ink-600 dark:text-ink-400">
        Hôm nay bạn đã học {minutes} phút (mục tiêu {goal} phút). Danh sách này còn {left} lượt.
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        <Button onClick={onStop}>Nghỉ ở đây</Button>
        <Button variant="secondary" onClick={onContinue}>
          Ôn tiếp 5 phút
        </Button>
      </div>
    </div>
  )
}

/** Đầu thẻ: ngôn ngữ, loại thẻ, dạng bài; bên phải là thang 5 bậc của thẻ. */
function CardHeader({ current }: { current: Current }) {
  const { sc, item, kind } = current
  const level = sc.card.srs ? sc.card.ladderLevel : 0
  return (
    <div className="flex items-center justify-between gap-3 border-b-[1.5px] border-dashed border-ink-300 bg-ink-100/70 px-4 py-2.5 md:px-6 dark:border-ink-700 dark:bg-ink-950/40">
      <div className="flex min-w-0 items-center gap-2">
        <LangMark lang={sc.card.language} size="sm" />
        <span className="truncate text-xs font-semibold text-ink-700 dark:text-ink-300">
          <span className="hidden sm:inline">{sc.cardType === 'word' ? 'Từ' : 'Câu'} · </span>
          {EXERCISE_LABEL[kind]}
        </span>
        {item.added === 'companion' && <Badge tone="emerald">Câu đi kèm</Badge>}
        {item.added === 'review' && <Badge tone="rose">Ôn lại</Badge>}
        {item.added === 'quick' && <Badge tone="emerald">Ôn nhanh · không tính điểm</Badge>}
        {sc.cardType === 'sentence' && sc.card.contentChangedAt && sc.card.ladderLevel === 0 && <Badge tone="amber">Câu ví dụ mới</Badge>}
        {item.isNew && !sc.card.srs && !item.added && <Badge tone="amber">Mới</Badge>}
      </div>
      <div className="flex shrink-0 items-center gap-2" title={`Bậc ${level}: ${LADDER_LABEL[level]}`}>
        <StarButton cardType={sc.cardType} id={sc.card.id} initial={!!sc.card.starred} />
        <span className="hidden text-xs text-ink-500 sm:inline">{LADDER_LABEL[level]}</span>
        <span className="flex items-end gap-[3px]" role="img" aria-label={`Bậc ${level} trên 4: ${LADDER_LABEL[level]}`}>
          {[0, 1, 2, 3, 4].map((i) => (
            <span
              key={i}
              className={cx('w-2 rounded-[3px]', i <= level ? ['bg-brand-300', 'bg-brand-500', 'bg-jade-500', 'bg-sun-500', 'bg-seal-500'][i] : 'bg-ink-200 dark:bg-ink-700')}
              style={{ height: `${7 + i * 3}px` }}
            />
          ))}
        </span>
      </div>
    </div>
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
        'flex animate-[pop_.3s_var(--ease-out-soft)] items-start gap-3 rounded-2xl border-[1.5px] border-edge px-4 py-2.5 text-sm sm:py-3.5 sm:text-base',
        tone === 'emerald' && 'bg-jade-300 text-ink-950 dark:bg-jade-500/20 dark:text-jade-100',
        tone === 'rose' && 'bg-seal-200 text-ink-950 dark:bg-seal-500/20 dark:text-seal-100',
        tone === 'indigo' && 'bg-brand-100 text-ink-950 dark:bg-brand-500/15 dark:text-brand-100',
      )}
      role="status"
    >
      {result.correct ? <CheckCircle2 className="mt-0.5 size-6 shrink-0" strokeWidth={2.4} /> : <XCircle className="mt-0.5 size-6 shrink-0" strokeWidth={2.4} />}
      <div className="min-w-0">
        <p className="font-display text-lg leading-tight">
          {result.selfRated ? 'Bạn tự chấm nhé' : result.speechScore !== undefined ? `Bài nói: ${Math.round(result.speechScore * 100)}%` : result.correct ? (result.near ? 'Gần đúng!' : 'Chính xác!') : 'Chưa đúng'}
        </p>
        {sc.cardType === 'word' ? (
          <p className="line-clamp-2">
            <span className={cx('font-semibold', zhFont(lang))}>{sc.card.word}</span>
            {(sc.card.pinyin || sc.card.ipa) && <span className="opacity-75"> {sc.card.pinyin ?? sc.card.ipa}</span>}: {meaningOf(sc.card) ?? ''}
          </p>
        ) : (
          <p>
            <span className={cx('line-clamp-2 font-semibold', zhFont(lang))}>{sc.card.text}</span>
            <span className="line-clamp-2 opacity-80">{sc.card.translationVi}</span>
          </p>
        )}
        {result.holdLadder && <p className="mt-1 text-xs opacity-80">Bài gõ thay cho bài nói: không tính là đã nói được.</p>}
      </div>
    </div>
  )
}

function Shell({ children, onExit, progress, counter, combo = 0 }: { children?: React.ReactNode; onExit: () => void; progress?: number; counter?: string; combo?: number }) {
  return (
    <div className="mx-auto flex min-h-dvh max-w-2xl flex-col px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-80 sm:pb-10">
      <div className="sticky top-0 z-10 -mx-4 mb-6 flex items-center gap-3 border-b-[1.5px] border-edge bg-ink-50 px-4 py-2.5 dark:bg-ink-950">
        <button onClick={onExit} className="pressable grid size-10 shrink-0 place-items-center rounded-xl bg-white text-ink-700 [--press:2px] hover:bg-ink-100 dark:bg-ink-900 dark:text-ink-200" aria-label="Thoát phiên học">
          <X className="size-5" strokeWidth={2.4} />
        </button>
        {progress !== undefined && <ProgressBar value={progress} label="Tiến độ phiên học" tone="jade" thick />}
        {/* Chuỗi đúng liên tiếp: hiện từ 3 lượt, nảy lên mỗi lần tăng */}
        {combo >= 3 && (
          <span key={combo} className="flex shrink-0 animate-[pop_.35s_var(--ease-out-soft)] items-center gap-0.5 rounded-full border-[1.5px] border-edge bg-seal-500 px-2 py-1 text-sm font-bold text-white tabular-nums" aria-label={`${combo} lượt đúng liên tiếp`}>
            <StreakFlame on className="size-4 !text-white" />
            {combo}
          </span>
        )}
        {counter && <span className="shrink-0 rounded-full border-[1.5px] border-edge bg-white px-3 py-1 text-sm font-bold text-ink-800 tabular-nums dark:bg-ink-900 dark:text-ink-200">{counter}</span>}
      </div>
      {children}
    </div>
  )
}

type Outcome = SessionOutcome

/** Ôn ngay: số lượt luyện mỗi thẻ */
const PRACTICE_ROUNDS = 3


/** Gộp kết quả theo thẻ: quên ít nhất một lần trong phiên → vào danh sách cần ôn lại. */
function summarizeOutcomes(list: Outcome[]) {
  const byId = new Map<string, Outcome>()
  for (const o of list) {
    const key = `${o.cardType}:${o.id}`
    const prev = byId.get(key)
    byId.set(key, { ...o, forgot: o.forgot || !!prev?.forgot, levelUp: o.levelUp ?? prev?.levelUp ?? null })
  }
  const all = [...byId.values()]
  return { forgot: all.filter((o) => o.forgot), levelUps: all.filter((o) => o.levelUp !== null) }
}

function StarButton({ cardType, id, initial }: { cardType: 'word' | 'sentence'; id: string; initial: boolean }) {
  const [on, setOn] = useState(initial)
  useEffect(() => setOn(initial), [id, initial])
  return (
    <button
      onClick={async () => {
        const next = !on
        setOn(next)
        await (cardType === 'word' ? db.words.update(id, { starred: next }) : db.sentences.update(id, { starred: next }))
      }}
      className={cx('grid size-7 place-items-center rounded-lg transition', on ? 'text-amber-500' : 'text-ink-400 hover:text-amber-500')}
      aria-pressed={on}
      aria-label={on ? 'Bỏ ghim thẻ này' : 'Ghim thẻ này để ôn riêng'}
      title={on ? 'Đã ghim' : 'Ghim để ôn riêng'}
    >
      <Star className={cx('size-4', on && 'fill-current')} />
    </button>
  )
}

function OutcomeList({ title, items, tone, render }: { title: string; items: Outcome[]; tone: 'rose' | 'emerald'; render: (o: Outcome) => React.ReactNode }) {
  const [all, setAll] = useState(false)
  const shown = all ? items : items.slice(0, 6)
  return (
    <Card className="w-full overflow-hidden !p-0 text-left">
      <h2 className={cx('border-b-[1.5px] border-edge px-4 py-2.5 text-sm font-bold text-ink-950', tone === 'rose' ? 'bg-seal-200 dark:bg-seal-500/25 dark:text-seal-100' : 'bg-jade-300 dark:bg-jade-500/25 dark:text-jade-100')}>
        {title}
      </h2>
      <ul className="divide-y divide-ink-100 dark:divide-ink-800">
        {shown.map((o) => (
          <li key={`${o.cardType}:${o.id}`} className="grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] items-baseline gap-3 px-4 py-2 text-sm">
            <span className={cx('truncate font-medium', zhFont(o.language))} title={o.label}>
              {o.label}
            </span>
            <span className="truncate text-right text-xs text-ink-500">{render(o)}</span>
          </li>
        ))}
      </ul>
      {items.length > 6 && (
        <button className="w-full border-t border-ink-100 py-2 text-xs font-medium text-brand-700 dark:border-ink-800 dark:text-brand-300" onClick={() => setAll((a) => !a)}>
          {all ? 'Thu gọn' : `Xem cả ${items.length} thẻ`}
        </button>
      )}
    </Card>
  )
}

function SessionDone({
  summary,
  outcomes,
  total,
  deckId,
  topic,
  mode,
  daily,
  remaining,
  ranOut,
  onContinue,
  quickCount = 0,
  onQuickReview,
}: {
  summary: { answered: number; correct: number; levelUps: number; newCards: number }
  outcomes: Outcome[]
  total: number
  deckId?: string
  topic?: TopicScope
  mode: string | null
  /** Phiên hằng ngày (chia theo thời gian) */
  daily: boolean
  /** Số thẻ còn trong hàng đợi của phiên này */
  remaining: number
  /** Không còn bài phù hợp để lấy thêm */
  ranOut: boolean
  /** Học tiếp ngay trong phiên này (chỉ phiên hằng ngày) */
  onContinue?: () => void
  /** Số từ vừa học có thể ôn nhanh trước khi nghỉ (không tính điểm) */
  quickCount?: number
  onQuickReview?: () => void
}) {
  const { forgot, levelUps } = summarizeOutcomes(outcomes)
  const settings = useSettings()
  const [counts, setCounts] = useState<DailyCounts | null>(null)
  /** Số thẻ mới còn lấy được nếu học thêm ngoài mức tối đa mỗi ngày */
  const [extraLeft, setExtraLeft] = useState<number | null>(null)
  useEffect(() => {
    getDailyCounts({ deckId, topic }).then(setCounts)
    getDailyCounts({ deckId, topic, extra: true }).then((c) => setExtraLeft(c.newWordsLeft + c.newSentencesLeft))
  }, [deckId, topic])
  // Mục tiêu hôm nay = đủ số phút; ôn hết thẻ đến hạn là chuyện khác
  const goalDone = !!counts?.goal.reached
  const dueLeft = counts ? counts.dueWords + counts.dueSentences : 0
  const newLeft = counts ? counts.newWordsLeft + counts.newSentencesLeft : 0
  // Còn bài để học tiếp: trong hàng đợi, hoặc thẻ đến hạn / thẻ mới trong mức tối đa hôm nay
  const canContinue = !!onContinue && (remaining > 0 || dueLeft + newLeft > 0)
  const extraHref = topic ? topicSessionHref(topic, true) : `/learn/session?extra=1${deckId ? `&deck=${encodeURIComponent(deckId)}` : ''}`
  /** Chủ đề đã hết từ mới ở cấp đang học (khác với "đã đủ số từ mới tối đa hôm nay") */
  const topicExhausted = !!topic && !!counts && counts.newWordsAvailable === 0
  const topicName = topic ? `“${themeById(topic.theme).title}”${topic.level ? ` (${topic.level})` : ''}` : ''
  const minutes = counts ? Math.floor(counts.goal.studiedSec / 60) : null
  const enabledDecks = useLiveQuery(() => db.decks.filter((d) => d.enabled).count(), [])
  const progress = useProgress()

  if (total === 0 && enabledDecks === 0) {
    return (
      <div className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center gap-4 px-4 text-center">
        <Mascot name="empty_box" motion="hop" className="w-40" />
        <h1 className="text-4xl text-balance">Chưa có gì để học.</h1>
        <p className="text-ink-500">Bạn chưa bật bộ dữ liệu nào. Chọn một bộ (vd. Tiếng Anh A2 hoặc HSK 1) là có thể bắt đầu ngay.</p>
        <div className="flex gap-2">
          <Link to="/">
            <Button variant="secondary">Về trang chủ</Button>
          </Link>
          <Link to="/settings/decks">
            <Button>Chọn bộ dữ liệu</Button>
          </Link>
        </div>
      </div>
    )
  }
  if (total === 0 && enabledDecks === undefined) return null
  if (total === 0 && (mode === 'starred' || mode === 'review')) {
    return (
      <div className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center gap-4 px-4 text-center">
        <Mascot name="search" motion="hop" className="w-40" />
        <h1 className="text-4xl text-balance">{mode === 'starred' ? 'Chưa ghim thẻ nào.' : 'Không còn thẻ để ôn lại.'}</h1>
        <p className="text-ink-500">{mode === 'starred' ? 'Bấm ngôi sao trên thẻ trong phiên học, hoặc ở trang chi tiết từ, để ghim từ bạn muốn ôn riêng.' : 'Các thẻ này đã được ôn xong.'}</p>
        <Link to="/learn">
          <Button variant="secondary">Về trang Học</Button>
        </Link>
      </div>
    )
  }

  if (total === 0 && topic) {
    if (!counts) return null
    return (
      <div className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center gap-4 px-4 text-center">
        <ThemeIcon theme={topic.theme} size="lg" />
        <h1 className="text-4xl text-balance">{topicExhausted ? 'Chủ đề đã hết từ mới.' : 'Đã đủ từ mới tối đa hôm nay.'}</h1>
        <p className="text-ink-500">
          {topicExhausted
            ? `Chủ đề ${topicName} không còn từ mới học được ngay (đã học/đã biết hết, hoặc các từ còn lại đang tạm ngưng).`
            : `Hôm nay đã học đủ ${counts.newWordsCap} từ mới tối đa; chủ đề ${topicName} còn ${counts.newWordsAvailable} từ chưa học.`}{' '}
          Không có thẻ {topic.language === 'zh' ? 'tiếng Trung' : 'tiếng Anh'} nào đến hạn ôn lúc này.
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          <Link to="/learn/topics">
            <Button variant="secondary">Chọn chủ đề khác</Button>
          </Link>
          {topicExhausted ? (
            <Link to="/learn/session">
              <Button>Học phiên chung</Button>
            </Link>
          ) : (
            <Button onClick={() => (window.location.href = extraHref)}>Học thêm từ chủ đề này</Button>
          )}
        </div>
      </div>
    )
  }

  if (total === 0) {
    return (
      <div className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center gap-4 px-4 text-center">
        <Mascot name="cool" motion="hop" className="w-40" />
        <h1 className="text-4xl text-balance">Đã ôn hết thẻ đến hạn.</h1>
        <p className="text-ink-500">
          Không còn thẻ đến hạn, và hôm nay đã học đủ số từ, câu mới tối đa ({counts?.newWordsCap ?? settings.newWordsPerDay} từ, {settings.newSentencesPerDay} câu).
          {counts && (goalDone ? ' Bạn cũng đã đạt mục tiêu thời gian hôm nay.' : ` Hôm nay bạn đã học ${minutes}/${settings.dailyMinutes} phút.`)}
        </p>
        <div className="flex gap-2">
          <Link to="/">
            <Button variant="secondary">Về trang chủ</Button>
          </Link>
          {!!extraLeft && (
            <Button onClick={() => (window.location.href = extraHref)}>
              Học thêm thẻ mới
            </Button>
          )}
        </div>
        {extraLeft === 0 && <p className="text-sm text-ink-500">Bộ đang bật đã hết từ mới. Bật thêm bộ trong Cài đặt → Bộ dữ liệu để học tiếp.</p>}
      </div>
    )
  }
  const xp = summary.correct * XP_CORRECT + (summary.answered - summary.correct) * XP_WRONG
  const accuracy = summary.answered ? Math.round((summary.correct / summary.answered) * 100) : 0
  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center gap-5 px-4 py-10 text-center">
      {/* Khoảnh khắc thưởng: mèo bật lên theo kết quả, con dấu son dập xuống, rồi mới tới con số */}
      <Mascot name={goalDone ? 'celebrate' : accuracy >= 90 ? 'trophy' : accuracy >= 70 ? 'proud' : 'calm'} motion="hop" className="-mb-3 w-40 md:w-48" />
      <span className="stamp animate-[stamp-in_.6s_var(--ease-out-soft)_.15s_both] px-5 py-3 text-3xl [--stamp-rot:-7deg]" aria-hidden>
        Đã học
      </span>
      <h1 className="text-5xl text-balance">{daily && goalDone ? 'Đã đạt mục tiêu hôm nay!' : accuracy >= 90 ? 'Xuất sắc!' : accuracy >= 70 ? 'Làm tốt lắm!' : 'Xong phiên học.'}</h1>
      {goalDone && <Confetti />}
      {goalDone && !daily && <p className="rounded-full border-[1.5px] border-edge bg-jade-300 px-4 py-1.5 font-bold text-ink-950">🎯 Đã đạt mục tiêu hôm nay!</p>}
      {daily && counts && (
        <p className="max-w-sm text-pretty text-ink-600 dark:text-ink-400">
          {goalDone
            ? canContinue
              ? `Bạn đã học đủ ${settings.dailyMinutes} phút. Hôm nay vẫn còn ${[dueLeft && `${dueLeft} thẻ đến hạn`, newLeft && `${newLeft} thẻ mới`].filter(Boolean).join(' và ') || 'vài thẻ trong phiên'}, học tiếp nếu bạn muốn.`
              : `Bạn đã học đủ ${settings.dailyMinutes} phút và đã hết bài phù hợp hôm nay.`
            : ranOut
              ? topic
                ? `Đã hết bài phù hợp: không còn thẻ đến hạn, và ${topicExhausted ? `chủ đề ${topicName} đã hết từ mới` : 'đã đủ số từ mới tối đa hôm nay'}. Bạn đã học ${minutes}/${settings.dailyMinutes} phút.`
                : `Đã hết bài phù hợp hôm nay: không còn thẻ đến hạn và đã đủ số từ, câu mới tối đa. Bạn đã học ${minutes}/${settings.dailyMinutes} phút.`
              : null}
        </p>
      )}
      {topicExhausted && (
        <p className="rounded-2xl border-[1.5px] border-edge bg-sun-200 px-4 py-2.5 text-sm font-medium text-pretty text-ink-950 dark:bg-sun-500/15 dark:text-sun-100">
          Chủ đề {topicName} đã hết từ mới. Học tiếp sẽ chỉ còn thẻ ôn; muốn học từ mới, hãy{' '}
          <Link to="/learn/topics" className="font-bold underline">
            chọn chủ đề khác
          </Link>{' '}
          hoặc{' '}
          <Link to="/learn/session" reloadDocument className="font-bold underline">
            học phiên chung
          </Link>
          .
        </p>
      )}

      <div className="grid w-full grid-cols-2 gap-3">
        <div className="animate-[pop_.4s_var(--ease-out-soft)_.5s_both] rounded-[1.375rem] border-[1.5px] border-edge bg-sun-300 p-4 text-ink-950 shadow-card">
          <p className="font-display text-5xl leading-none tabular-nums">+{xp}</p>
          <p className="mt-1.5 text-sm font-semibold">điểm kinh nghiệm</p>
        </div>
        <div className="animate-[pop_.4s_var(--ease-out-soft)_.65s_both] rounded-[1.375rem] border-[1.5px] border-edge bg-seal-500 p-4 text-white shadow-card">
          <p className="flex items-center justify-center gap-1 font-display text-5xl leading-none tabular-nums">
            <StreakFlame on className="size-9 !text-white" />
            {progress?.streak ?? 1}
          </p>
          <p className="mt-1.5 text-sm font-semibold">ngày liên tiếp</p>
        </div>
      </div>

      {progress && (
        <Card className="flex w-full items-center gap-3.5 p-4 text-left">
          <RankSeal level={progress.level} />
          <div className="min-w-0 flex-1">
            <p className="flex items-baseline justify-between gap-2">
              <span className="font-display text-lg leading-tight">{progress.level.title}</span>
              <span className="text-xs font-semibold text-ink-500 tabular-nums">Cấp {progress.level.level}</span>
            </p>
            <XpBar level={progress.level} className="mt-2" />
            <p className="mt-1.5 text-xs font-medium text-ink-500 tabular-nums">Còn {progress.level.toNext.toLocaleString('vi-VN')} điểm nữa lên cấp {progress.level.level + 1}</p>
          </div>
        </Card>
      )}

      <Card className="grid w-full grid-cols-3 divide-x-[1.5px] divide-edge !p-0">
        <div className="px-2 py-4">
          <p className="font-display text-3xl leading-none tabular-nums">{summary.answered}</p>
          <p className="mt-1.5 text-xs font-medium text-ink-500">lượt ôn</p>
        </div>
        <div className="px-2 py-4">
          <p className="font-display text-3xl leading-none tabular-nums">
            {accuracy}
            <span className="text-xl text-ink-400">%</span>
          </p>
          <p className="mt-1.5 text-xs font-medium text-ink-500">nhớ đúng</p>
        </div>
        <div className="px-2 py-4">
          <p className="flex items-center justify-center gap-1 font-display text-3xl leading-none tabular-nums">
            <ArrowUp className="size-5 text-jade-600" strokeWidth={3} />
            {summary.levelUps}
          </p>
          <p className="mt-1.5 text-xs font-medium text-ink-500">lần lên bậc</p>
        </div>
      </Card>
      {counts && (
        <p className="text-sm font-medium text-ink-500">
          Hôm nay: {minutes}/{settings.dailyMinutes} phút · {counts.newWordsToday} từ mới · {counts.newSentencesToday} câu mới
        </p>
      )}
      {forgot.length > 0 && <OutcomeList title={`Cần ôn lại (${forgot.length})`} items={forgot} tone="rose" render={(o) => o.meaning ?? ''} />}
      {levelUps.length > 0 && (
        <OutcomeList title={`Vừa lên bậc (${levelUps.length})`} items={levelUps} tone="emerald" render={(o) => `→ ${LADDER_LABEL[o.levelUp as 0]}`} />
      )}
      {daily ? (
        <div className="flex w-full flex-col gap-2 sm:flex-row sm:justify-center">
          {/* Chủ động kết thúc hôm nay: bỏ phiên đang dở; "Về trang chủ" khi chưa đạt mục tiêu thì giữ để tiếp tục sau */}
          <Link to="/" onClick={() => goalDone && void clearActiveSession()}>
            <Button variant={canContinue ? 'secondary' : 'primary'} className="w-full">{goalDone ? 'Hoàn thành hôm nay' : 'Về trang chủ'}</Button>
          </Link>
          {canContinue ? (
            <Button onClick={onContinue}>Học tiếp</Button>
          ) : (
            !!extraLeft && <Button onClick={() => (window.location.href = extraHref)}>{topic ? 'Học thêm từ chủ đề này' : 'Học thêm thẻ mới'}</Button>
          )}
        </div>
      ) : (
      <div className="flex flex-wrap justify-center gap-2">
        <Link to="/">
          <Button variant="secondary">Về trang chủ</Button>
        </Link>
        {forgot.length > 0 ? (
          <Button onClick={() => (window.location.href = `/learn/session?mode=review&cards=${encodeItems(forgot)}`)}>
            <RotateCcw className="size-4" /> Ôn lại ngay {forgot.length} thẻ sai
          </Button>
        ) : (
          <Button onClick={() => window.location.reload()}>Học tiếp</Button>
        )}
      </div>
      )}
      {quickCount > 0 && onQuickReview && (
        <button className="text-sm font-semibold text-brand-700 hover:underline dark:text-brand-300" onClick={onQuickReview}>
          Ôn nhanh {quickCount} thẻ vừa học trước khi nghỉ (không tính điểm)
        </button>
      )}
      {outcomes.some((o) => o.cardType === 'word' && o.language === 'en') && (
        <Link to="/learn/hangman?source=today" className="text-sm font-semibold text-brand-700 hover:underline dark:text-brand-300">
          🐱 Chơi Mèo leo thang với từ vừa học
        </Link>
      )}
      {outcomes.some((o) => o.cardType === 'word') && (
        <Link to={`/learn/boss?source=today&lang=${outcomes.find((o) => o.cardType === 'word')!.language}`} className="text-sm font-semibold text-brand-700 hover:underline dark:text-brand-300">
          🚀 Đấu boss với từ vừa học
        </Link>
      )}
      {daily && forgot.length > 0 && (
        <button className="text-sm font-semibold text-brand-700 hover:underline dark:text-brand-300" onClick={() => (window.location.href = `/learn/session?mode=review&cards=${encodeItems(forgot)}`)}>
          <RotateCcw className="mr-1 inline size-4" /> Ôn lại ngay {forgot.length} thẻ vừa sai
        </button>
      )}
    </div>
  )
}

/**
 * Kết thúc Ôn ngay: thẻ làm đúng hết (không quên lần nào) và đang học → hỏi người dùng có muốn nâng bậc.
 * Chỉ nâng khi người dùng bấm xác nhận; thẻ chưa học / bậc cao nhất thì không hỏi.
 */
function PracticeDone({ outcomes }: { outcomes: Outcome[] }) {
  const navigate = useNavigate()
  const cards = [...new Map(outcomes.map((o) => [o.id, o])).values()]
  const cleanIds = new Set(cards.filter((c) => !outcomes.some((o) => o.id === c.id && o.forgot)).map((c) => c.id))
  const eligible = useLiveQuery(async () => {
    const out: { o: Outcome; level: number }[] = []
    for (const c of cards.filter((x) => cleanIds.has(x.id))) {
      const card = c.cardType === 'word' ? await db.words.get(c.id) : await db.sentences.get(c.id)
      if (card?.srs && card.ladderLevel < 4) out.push({ o: c, level: card.ladderLevel })
    }
    return out
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [outcomes])
  const [picked, setPicked] = useState<Set<string> | null>(null)
  const [done, setDone] = useState<number | null>(null)
  const chosen = picked ?? new Set((eligible ?? []).map((e) => e.o.id))
  const correct = cards.filter((c) => cleanIds.has(c.id)).length
  const promote = async () => {
    let n = 0
    for (const e of eligible ?? []) if (chosen.has(e.o.id) && (await promoteCard(e.o.cardType, e.o.id))) n++
    setDone(n)
  }
  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col justify-center gap-4 px-4">
      <h1 className="text-center text-4xl">Xong buổi ôn!</h1>
      <p className="text-center text-ink-500">
        Đúng hết {correct}/{cards.length} thẻ. Lịch ôn và bậc của thẻ chưa thay đổi.
      </p>
      {done !== null ? (
        <p className="rounded-2xl bg-emerald-50 px-4 py-3 text-center font-medium text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-300">
          {done ? `Đã nâng bậc ${done} thẻ.` : 'Không nâng bậc thẻ nào.'}
        </p>
      ) : eligible && eligible.length > 0 ? (
        <Card className="space-y-3">
          <p className="font-semibold">Bạn thấy đã nhớ rồi? Nâng bậc để lần sau gặp dạng bài khó hơn.</p>
          <ul className="space-y-2">
            {eligible.map(({ o, level }) => (
              <li key={o.id}>
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    className="mt-1 size-4 accent-brand-500"
                    checked={chosen.has(o.id)}
                    onChange={() => {
                      const n = new Set(chosen)
                      if (n.has(o.id)) n.delete(o.id)
                      else n.add(o.id)
                      setPicked(n)
                    }}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium">{o.label}</span>
                    <span className="block text-sm text-ink-500">
                      {LADDER_LABEL[level as LadderLevel]} → {LADDER_LABEL[(level + 1) as LadderLevel]}
                    </span>
                  </span>
                </label>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2">
            <Button onClick={promote} disabled={chosen.size === 0}>
              Đồng ý nâng bậc
            </Button>
            <Button variant="ghost" onClick={() => setDone(0)}>
              Giữ nguyên
            </Button>
          </div>
        </Card>
      ) : (
        cards.length > 0 && (
          <p className="text-center text-sm text-ink-500">
            {correct < cards.length ? 'Thẻ còn sai thì giữ nguyên bậc — ôn thêm lần nữa nhé.' : 'Thẻ chưa vào lịch học hoặc đã ở bậc cao nhất nên không cần nâng bậc.'}
          </p>
        )
      )}
      <div className="flex flex-wrap justify-center gap-2">
        <Button variant="secondary" onClick={() => navigate(-1)}>
          Quay lại
        </Button>
        <Button onClick={() => window.location.reload()}>
          <RotateCcw className="size-4" /> Ôn lại lần nữa
        </Button>
      </div>
    </div>
  )
}

/** Dải cho biết đang học theo chủ đề nào: từ mới lấy từ đâu, thẻ ôn lấy từ đâu. */
function TopicBanner({ topic }: { topic: TopicScope }) {
  const t = themeById(topic.theme)
  return (
    <div className="mb-3 flex items-center gap-3 rounded-2xl border-[1.5px] border-edge bg-white px-3 py-2 dark:bg-ink-900">
      <ThemeIcon theme={topic.theme} />
      <div className="min-w-0 text-sm">
        <p className="truncate font-bold">{t.title}</p>
        <p className="truncate text-xs text-ink-500">
          {topic.language === 'zh' ? 'Tiếng Trung' : 'Tiếng Anh'}
          {topic.level && ` ${topic.level}`} · từ mới trong chủ đề, kèm thẻ ôn đến hạn
        </p>
      </div>
    </div>
  )
}
