import { useEffect, useReducer, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'
import { ArrowLeft, Check, ChevronDown, ChevronUp, Heart, Pause, Play, RotateCcw, Volume2, X, Zap } from 'lucide-react'
import type { Language, WordCard } from '@/db/types'
import { practiceHref } from '@/features/study/items'
import {
  LANES, MAX_HEARTS, MAX_ROUND_WORDS, MIN_WORDS, ROUND_SIZES, ROUND_WORDS, STAGES, matchesWord, move, newGame, pickBossWords, shoot, shortMeaning, update,
  type GameState, type Speed,
} from '@/features/games/boss'
import { SOURCES, SOURCE_LABEL, loadGameWords, type Source } from '@/features/games/wordSource'
import { BOSS_NAMES, burst, drawScene, laneY, newView, playerX, stepView, toX, type View } from '@/features/games/bossScene'
import { canSpeak, stopSpeaking } from '@/lib/speech'
import { playBoom, playCorrect, playLevelUp, playShoot, playWrong } from '@/lib/sounds'
import { useSettings } from '@/lib/settings'
import { useDefaultLanguage } from '@/hooks/useDefaultLanguage'
import { useKeys } from '@/hooks/useKeys'
import { useSpeak } from '@/hooks/useSpeak'
import { Confetti } from '@/components/Confetti'
import { Mascot } from '@/components/Mascot'
import { Button, Card, EmptyState, PageHeader, cx, inputClass, selectClass } from '@/components/ui'
import catUrl from '@/image/paper_plane.png'

const BEST_KEY = 'vm-boss-best'
const SPEED_KEY = 'vm-boss-speed'
const SIZE_KEY = 'vm-boss-words'

function readBest(): Record<string, number> {
  try {
    return JSON.parse(localStorage.getItem(BEST_KEY) ?? '{}')
  } catch {
    return {}
  }
}
function store(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* không lưu được thì vẫn chơi được */
  }
}
function readSpeed(): Speed {
  try {
    const v = localStorage.getItem(SPEED_KEY)
    return v === 'slow' || v === 'fast' ? v : 'normal'
  } catch {
    return 'normal'
  }
}

function readSize(): number {
  try {
    const n = Number(localStorage.getItem(SIZE_KEY))
    return ROUND_SIZES.includes(n) ? n : ROUND_WORDS
  } catch {
    return ROUND_WORDS
  }
}

export default function BossGamePage() {
  const [params] = useSearchParams()
  const settings = useSettings()
  const defaultLang = useDefaultLanguage()
  const [pickedLang, setLang] = useState<Language | null>(params.get('lang') === 'zh' ? 'zh' : params.get('lang') === 'en' ? 'en' : null)
  const lang = pickedLang ?? defaultLang
  const param = params.get('source') as Source | null
  const [source, setSource] = useState<Source>(param && SOURCES.includes(param) ? param : 'learning')
  const [speed, setSpeed] = useState<Speed>(readSpeed)
  const [loaded, setLoaded] = useState<Awaited<ReturnType<typeof loadGameWords>> | null>(null)
  const [size, setSize] = useState(readSize)
  /** Từ người chơi tự chọn; rỗng = bốc ngẫu nhiên `size` từ */
  const [chosen, setChosen] = useState<ReadonlySet<string>>(new Set())
  const [game, setGame] = useState<GameState | null>(null)
  const [ended, setEnded] = useState<{ game: GameState; newBest: boolean; best: number } | null>(null)
  const bestKey = `${lang}-${speed}`

  useEffect(() => {
    let stale = false
    setLoaded(null)
    setChosen(new Set())
    loadGameWords(lang, source).then((l) => !stale && setLoaded(l))
    return () => {
      stale = true
    }
  }, [lang, source])

  const start = async () => {
    const { words: random, candidates, pool } = await loadGameWords(lang, source, size)
    const words = chosen.size ? pickBossWords(candidates.filter((w) => chosen.has(w.id)), Math.random, MAX_ROUND_WORDS) : random
    if (!words.length) return
    const listening = settings.autoPlayAudio && (await canSpeak(lang, settings.enVoice))
    setEnded(null)
    setGame(newGame({ words, pool, speed, listening }))
  }

  const finish = (g: GameState) => {
    const all = readBest()
    const old = all[bestKey] ?? 0
    if (g.score > old) store(BEST_KEY, JSON.stringify({ ...all, [bestKey]: g.score }))
    setEnded({ game: g, newBest: g.score > old, best: Math.max(old, g.score) })
    setGame(null)
  }

  if (game) return <Battle game={game} lang={lang} onEnd={finish} onQuit={() => setGame(null)} />

  return (
    <>
      <Link to="/learn" className="mb-4 inline-flex items-center gap-1 text-sm text-ink-500 hover:text-brand-600">
        <ArrowLeft className="size-4" /> Học
      </Link>
      <PageHeader title="Mèo đấu Quái Quên" subtitle="Lái máy bay giấy bắn đá, né phi tiêu, bay qua cổng có từ đúng, rồi bắn trúng từ đúng để hạ ba con boss." />

      {ended ? (
        <Summary {...ended} onAgain={() => void start()} onSetup={() => setEnded(null)} />
      ) : (
        <Card className="flex flex-col gap-5">
          <div className="flex flex-wrap gap-2">
            <select className={selectClass} value={lang} onChange={(e) => setLang(e.target.value as Language)} aria-label="Ngôn ngữ">
              <option value="en">Tiếng Anh</option>
              <option value="zh">Tiếng Trung</option>
            </select>
            <select className={selectClass} value={source} onChange={(e) => setSource(e.target.value as Source)} aria-label="Nguồn từ">
              {SOURCES.map((s) => (
                <option key={s} value={s}>{SOURCE_LABEL[s]}</option>
              ))}
            </select>
            <select
              className={selectClass}
              value={speed}
              onChange={(e) => {
                setSpeed(e.target.value as Speed)
                store(SPEED_KEY, e.target.value)
              }}
              aria-label="Tốc độ"
            >
              <option value="slow">Thong thả</option>
              <option value="normal">Vừa</option>
              <option value="fast">Nhanh</option>
            </select>
            <select
              className={cx(selectClass, 'disabled:opacity-50')}
              value={size}
              disabled={chosen.size > 0}
              onChange={(e) => {
                setSize(Number(e.target.value))
                store(SIZE_KEY, e.target.value)
              }}
              aria-label="Số từ mỗi ván"
            >
              {ROUND_SIZES.map((n) => (
                <option key={n} value={n}>{n} từ</option>
              ))}
            </select>
          </div>

          {!!loaded?.candidates.length && <WordPicker key={`${lang}-${source}`} words={loaded.candidates} chosen={chosen} onChange={setChosen} />}

          {loaded && !loaded.words.length ? (
            <EmptyState mascot="sad" title="Chưa đủ từ để ra trận">
              Cần ít nhất {MIN_WORDS} từ đã học có nghĩa. <Link to="/learn/session" className="font-semibold text-brand-700 hover:underline dark:text-brand-300">Học thêm vài từ</Link> rồi quay lại nhé.
            </EmptyState>
          ) : (
            <div className="flex flex-col items-center gap-5 sm:flex-row">
              <Mascot name="paper_plane" className="hidden w-44 shrink-0 sm:block" />
              <div className="flex flex-col gap-4">
                <ul className="flex flex-col gap-1.5 text-ink-700 dark:text-ink-300">
                  <li><b>Di chuyển:</b> chạm vào làn muốn bay tới, hoặc phím ↑ ↓</li>
                  <li><b>Bắn:</b> nút Bắn, chạm lại làn đang đứng, hoặc phím cách</li>
                  <li><b>Đá</b> phải bắn vỡ, để lọt qua là mất tim</li>
                  <li><b>Phi tiêu</b> bắn không vỡ, chỉ né thôi</li>
                  <li><b>Đúng 5 câu liền</b> được hồi một tim</li>
                </ul>
                {loaded?.toppedUp && <p className="text-sm text-ink-500">Nguồn này chưa đủ {MIN_WORDS} từ, nên ván có thêm từ đang học.</p>}
                <div className="flex flex-wrap items-center gap-3">
                  <Button onClick={() => void start()} disabled={!loaded || (chosen.size > 0 && chosen.size < MIN_WORDS)}>
                    <Play className="size-4" /> Vào trận
                  </Button>
                  {loaded && (
                    <span className="text-sm text-ink-500">
                      {chosen.size > 0
                        ? chosen.size < MIN_WORDS ? `Chọn thêm ${MIN_WORDS - chosen.size} từ nữa` : `Ván này: ${chosen.size} từ đã chọn`
                        : `Ván này: ${loaded.candidates.length ? Math.min(size, loaded.candidates.length) : loaded.words.length} từ ngẫu nhiên`}
                    </span>
                  )}
                  {!!readBest()[bestKey] && <span className="text-sm text-ink-500">Kỷ lục: {readBest()[bestKey]} điểm</span>}
                </div>
              </div>
            </div>
          )}
        </Card>
      )}
    </>
  )
}

/** Số từ vẽ ra một lúc; kho lớn thì gõ để tìm */
const SHOWN = 120

function WordPicker({ words, chosen, onChange }: { words: WordCard[]; chosen: ReadonlySet<string>; onChange: (s: ReadonlySet<string>) => void }) {
  const [query, setQuery] = useState('')
  const found = query.trim() ? words.filter((w) => matchesWord(w, query)) : words
  const full = chosen.size >= MAX_ROUND_WORDS
  const toggle = (id: string) => {
    const next = new Set(chosen)
    if (!next.delete(id)) next.add(id)
    onChange(next)
  }
  return (
    <details className="rounded-xl border border-ink-200 p-3 dark:border-ink-800">
      <summary className="cursor-pointer text-sm font-semibold">
        Tự chọn từ {chosen.size > 0 ? `· đã chọn ${chosen.size}/${MAX_ROUND_WORDS}` : '(không chọn thì lấy ngẫu nhiên)'}
      </summary>
      <div className="mt-3 flex flex-col gap-3">
        <input type="search" className={inputClass} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Tìm từ hoặc nghĩa" aria-label="Tìm từ" />
        <div className="flex max-h-60 flex-wrap gap-2 overflow-y-auto">
          {found.slice(0, SHOWN).map((w) => {
            const on = chosen.has(w.id)
            return (
              <button
                key={w.id}
                type="button"
                aria-pressed={on}
                disabled={full && !on}
                onClick={() => toggle(w.id)}
                className={cx(
                  'rounded-lg border px-2.5 py-1 text-left text-sm disabled:opacity-40',
                  on ? 'border-brand-600 bg-brand-600 text-white' : 'border-ink-200 hover:border-brand-400 dark:border-ink-700',
                )}
              >
                <b>{w.word}</b> <span className={on ? undefined : 'text-ink-500'}>{shortMeaning(w)}</span>
              </button>
            )
          })}
          {!found.length && <p className="text-sm text-ink-500">Không có từ nào khớp.</p>}
        </div>
        {found.length > SHOWN && <p className="text-sm text-ink-500">Còn {found.length - SHOWN} từ nữa, gõ vào ô trên để tìm.</p>}
        {full && <p className="text-sm text-ink-500">Đã đủ {MAX_ROUND_WORDS} từ, vừa cho một ván. Bỏ bớt nếu muốn đổi từ.</p>}
        {chosen.size > 0 && (
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <p className="min-w-0 flex-1">Đã chọn: {words.filter((w) => chosen.has(w.id)).map((w) => w.word).join(', ')}</p>
            <Button variant="ghost" className="px-3 py-1.5 text-sm" onClick={() => onChange(new Set())}>Bỏ chọn hết</Button>
          </div>
        )}
      </div>
    </details>
  )
}

function Battle({ game: s, lang, onEnd, onQuit }: { game: GameState; lang: Language; onEnd: (g: GameState) => void; onQuit: () => void }) {
  const { say, autoPlay } = useSpeak()
  const canvas = useRef<HTMLCanvasElement>(null)
  const [paused, setPaused] = useState(false)
  const [banner, setBanner] = useState<string | null>(`Chặng 1/${STAGES}`)
  // Trạng thái game đổi 60 lần/giây trong canvas; React chỉ vẽ lại khi có sự kiện
  const [, redraw] = useReducer((n: number) => n + 1, 0)
  const view = useRef<View | null>(null)
  view.current ??= newView(window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  const onEvents = useRef<(w: number, h: number) => void>(() => {})
  onEvents.current = (w, h) => {
    if (!s.events.length) return
    const v = view.current!
    const catAt = [playerX(w), v.catY * h] as const
    for (const e of s.events.splice(0)) {
      if (e === 'shoot') playShoot()
      if (e === 'boom') {
        playBoom()
        burst(v, toX(s.boomAt.x, w), laneY(s.boomAt.lane, h), '#b39b84', 8)
      }
      if (e === 'hurt') {
        v.shake = 0.35
        burst(v, ...catAt, '#e5482d')
        if (!s.feedback) playBoom()
      }
      if (e === 'leak') setBanner('Lọt đá! Mất 1 tim')
      if (e === 'question') {
        setBanner(null)
        if (s.question?.mode === 'listen') void say(s.question.word.word, lang)
      }
      if (e === 'right') {
        playCorrect()
        if (s.boss) v.bossHurt = 0.5
        burst(v, toX(s.boss ? 0.86 : 0.1, w), s.boss ? h / 2 : laneY(s.lane, h), '#ffd23f', 22)
        if (autoPlay && s.question && s.question.mode !== 'listen') void say(s.question.word.word, lang)
      }
      if (e === 'wrong') {
        playWrong()
        if (autoPlay && s.question) void say(s.question.word.word, lang)
      }
      if (e === 'boss') setBanner(`Boss: ${BOSS_NAMES[s.stage]}`)
      if (e === 'stage') {
        playLevelUp()
        setBanner(`Hạ được boss! Chặng ${s.stage + 1}/${STAGES}`)
      }
      if (e === 'won') playLevelUp()
      if (e === 'won' || e === 'lost') setTimeout(() => onEnd(s), e === 'won' ? 700 : 2000)
    }
    redraw()
  }

  useEffect(() => {
    const el = canvas.current!
    const c = el.getContext('2d')!
    const cat = new Image()
    cat.src = catUrl
    let last = performance.now()
    let frame = 0
    const loop = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000)
      last = t
      const w = el.clientWidth
      const h = el.clientHeight
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      if (el.width !== Math.round(w * dpr) || el.height !== Math.round(h * dpr)) {
        el.width = Math.round(w * dpr)
        el.height = Math.round(h * dpr)
      }
      if (!paused) {
        update(s, dt)
        stepView(view.current!, s, dt)
        onEvents.current(w, h)
      }
      c.setTransform(dpr, 0, 0, dpr, 0, 0)
      drawScene(c, s, view.current!, w, h, cat)
      frame = requestAnimationFrame(loop)
    }
    frame = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(frame)
  }, [s, paused])

  useEffect(() => {
    const hide = () => document.hidden && setPaused(true)
    document.addEventListener('visibilitychange', hide)
    return () => {
      document.removeEventListener('visibilitychange', hide)
      stopSpeaking()
    }
  }, [])

  // Chặng đầu chưa có câu hỏi nào: tự ẩn biển báo để không che đường bay
  useEffect(() => {
    if (!banner) return
    const t = setTimeout(() => setBanner(null), 1800)
    return () => clearTimeout(t)
  }, [banner])

  const steer = (d: number) => !paused && move(s, s.lane + d)
  const fire = () => !paused && shoot(s)
  const replay = () => s.question?.mode === 'listen' && void say(s.question.word.word, lang)

  useKeys(true, (e) => {
    const k = e.key.toLowerCase()
    if (['arrowup', 'arrowdown', ' '].includes(k)) e.preventDefault()
    if (k === 'escape' || k === 'p') return setPaused((p) => !p)
    if (k === 'arrowup' || k === 'w') steer(-1)
    if (k === 'arrowdown' || k === 's') steer(1)
    if (k === ' ' && !e.repeat) fire()
    if (k === 'r') replay()
  })

  const q = s.question
  const fb = s.feedback
  const zhPrompt = q?.mode === 'word' && lang === 'zh'

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-ink-50 dark:bg-ink-950">
    <div className="mx-auto flex h-full max-w-4xl touch-manipulation flex-col gap-2.5 px-4 pt-[max(0.5rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] select-none sm:gap-3">
      <div className="flex items-center gap-3">
        <span className="flex gap-0.5" role="img" aria-label={`Còn ${s.hearts}/${MAX_HEARTS} tim`}>
          {Array.from({ length: MAX_HEARTS }, (_, i) => (
            <Heart key={i} className={cx('size-5 sm:size-6', i < s.hearts ? 'fill-seal-500 text-edge' : 'text-ink-300 dark:text-ink-700')} />
          ))}
        </span>
        <span className="ml-auto text-sm font-bold tabular-nums">
          {s.combo >= 2 && <span className="mr-2 rounded-full bg-sun-300 px-2 py-0.5 text-ink-950">{s.combo} liền</span>}
          {s.score} điểm
        </span>
        <button
          onClick={(e) => {
            e.currentTarget.blur() // giữ focus thì phím cách sẽ bấm lại nút này
            setPaused((p) => !p)
          }}
          className="grid size-10 place-items-center rounded-xl hover:bg-ink-200/60 dark:hover:bg-ink-800"
          aria-label={paused ? 'Chơi tiếp' : 'Tạm dừng'}
        >
          {paused ? <Play className="size-5" /> : <Pause className="size-5" />}
        </button>
      </div>

      <div className="grid min-h-20 place-items-center rounded-2xl border-[1.5px] border-edge bg-white px-4 py-2 text-center shadow-card dark:bg-ink-900" aria-live="polite">
        {q && fb ? (
          <p className={cx('text-lg font-bold', fb.ok ? 'text-jade-700 dark:text-jade-300' : 'text-seal-600 dark:text-seal-300')}>
            {!fb.ok && (fb.picked === null ? 'Hết giờ! ' : 'Chưa đúng. ')}
            {q.word.word}
            {lang === 'zh' && q.word.pinyin && <span className="font-normal"> ({q.word.pinyin})</span>} = {shortMeaning(q.word)}
          </p>
        ) : q ? (
          <div>
            <p className="text-xs font-semibold text-ink-500">
              {s.phase === 'boss' ? 'Bắn vào' : 'Bay qua'} {q.mode === 'word' ? 'nghĩa đúng' : 'từ đúng'}
            </p>
            {q.mode === 'listen' ? (
              <button
                onClick={(e) => {
                  e.currentTarget.blur()
                  replay()
                }}
                className="inline-flex items-center gap-2 text-xl font-bold text-brand-700 dark:text-brand-300"
              >
                <Volume2 className="size-6" /> Nghe lại
              </button>
            ) : (
              <p className={cx('font-bold', zhPrompt ? 'text-3xl' : 'text-xl')} lang={zhPrompt ? 'zh' : undefined}>{q.prompt}</p>
            )}
          </div>
        ) : (
          <p className="text-ink-500">{s.phase === 'boss' ? 'Boss đang tới, chuẩn bị bắn!' : 'Bắn vỡ đá, né phi tiêu!'}</p>
        )}
      </div>

      {s.boss && (
        <div className="flex items-center gap-3">
          <span className="shrink-0 text-sm font-bold">{BOSS_NAMES[s.stage]}</span>
          <span className="flex flex-1 gap-1" role="img" aria-label={`Boss còn ${s.boss.hp}/${s.boss.maxHp} máu`}>
            {Array.from({ length: s.boss.maxHp }, (_, i) => (
              <span key={i} className={cx('h-3.5 flex-1 rounded-full border-[1.5px] border-edge', i < s.boss!.hp ? 'bg-seal-500' : 'bg-white dark:bg-ink-800')} />
            ))}
          </span>
        </div>
      )}

      <div className="relative min-h-60 flex-1 overflow-hidden rounded-[1.375rem] border-[1.5px] border-edge shadow-card">
        <canvas
          ref={canvas}
          className="absolute inset-0 size-full"
          aria-label="Màn chơi: chạm vào một làn để bay tới, chạm lại làn đang đứng để bắn"
          onPointerDown={(e) => {
            const box = e.currentTarget.getBoundingClientRect()
            const lane = Math.floor(((e.clientY - box.top) / box.height) * LANES)
            if (lane === s.lane) fire()
            else if (!paused) move(s, lane)
          }}
        />
        {banner && !paused && (
          <p className="pointer-events-none absolute inset-x-0 top-1/3 mx-auto w-fit max-w-[90%] rounded-2xl border-[1.5px] border-edge bg-sun-300 px-5 py-2 text-center font-display text-xl text-ink-950 shadow-card sm:text-2xl">{banner}</p>
        )}
        {paused && (
          <div className="absolute inset-0 grid place-content-center gap-3 bg-ink-950/60">
            <Button variant="sun" onClick={() => setPaused(false)}>
              <Play className="size-4" /> Chơi tiếp
            </Button>
            <Button variant="light" onClick={onQuit}>Bỏ ván này</Button>
          </div>
        )}
      </div>

      <div className="hidden gap-3 pointer-coarse:flex">
        <Button variant="secondary" className="h-16 flex-1" onPointerDown={() => steer(-1)} aria-label="Bay lên">
          <ChevronUp className="size-7" />
        </Button>
        <Button variant="secondary" className="h-16 flex-1" onPointerDown={() => steer(1)} aria-label="Bay xuống">
          <ChevronDown className="size-7" />
        </Button>
        <Button variant="sun" className="h-16 flex-[1.6] text-lg" onPointerDown={fire}>
          <Zap className="size-6" /> Bắn
        </Button>
      </div>
      <p className="text-center text-sm text-ink-500 pointer-coarse:hidden">↑ ↓ di chuyển · phím cách để bắn · R nghe lại · P tạm dừng</p>
    </div>
    </div>
  )
}

function Summary({ game, newBest, best, onAgain, onSetup }: { game: GameState; newBest: boolean; best: number; onAgain: () => void; onSetup: () => void }) {
  const navigate = useNavigate()
  const won = game.status === 'won'
  const results = [...game.results.values()].sort((a, b) => b.wrong - a.wrong)
  const missed = results.filter((r) => r.wrong > 0)
  return (
    <Card className="flex flex-col items-center gap-3 text-center">
      {won && <Confetti />}
      <Mascot name={won ? 'trophy' : 'dizzy'} motion="hop" className="w-32" />
      <p className="font-display text-3xl">{won ? 'Hạ gục Vua Quên!' : `Mèo rơi ở chặng ${game.stage + 1}/${STAGES}`}</p>
      <p className="text-xl font-bold tabular-nums">{game.score} điểm</p>
      <p className="text-sm text-ink-500">
        Đúng liền nhiều nhất: {game.bestCombo} câu · {newBest ? 'Kỷ lục mới!' : `Kỷ lục: ${best}`}
      </p>
      <ul className="w-full max-w-md text-left text-sm">
        {results.map((r) => (
          <li key={r.word.id} className="flex items-center gap-2 border-b border-ink-100 py-1.5 last:border-0 dark:border-ink-800">
            {r.wrong ? <X className="size-4 shrink-0 text-seal-500" /> : <Check className="size-4 shrink-0 text-jade-500" />}
            <span className="shrink-0 font-semibold">{r.word.word}</span>
            <span className="truncate text-ink-500">{shortMeaning(r.word)}</span>
            {r.wrong > 0 && <span className="ml-auto shrink-0 text-ink-500">sai {r.wrong} lần</span>}
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap justify-center gap-2">
        {missed.length > 0 && (
          <Button variant="secondary" onClick={() => navigate(practiceHref(missed.map((r) => ({ cardType: 'word' as const, id: r.word.id }))))}>
            Ôn lại {missed.length} từ sai
          </Button>
        )}
        <Button variant="secondary" onClick={onSetup}>Đổi thiết lập</Button>
        <Button onClick={onAgain}>
          <RotateCcw className="size-4" /> Chơi lại
        </Button>
      </div>
    </Card>
  )
}
