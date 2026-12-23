import { useEffect, useReducer, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'
import { ArrowLeft, Coins, FlaskConical, Heart, Hourglass, Pause, Play, Search, Volume2 } from 'lucide-react'
import type { Language, WordCard } from '@/db/types'
import { practiceHref } from '@/features/study/items'
import { MIN_WORDS, SPEEDS, shortMeaning, type Speed } from '@/features/games/boss'
import {
  ITEMS, LANDS, PRICE, biome, buy, flee, newSave, pick, play, sealsNeeded, step, toSave, update, useItem as applyItem, walkTo, xpNeeded,
  type Adventure, type AskMode, type Item, type Save,
} from '@/features/games/adventure'
import { drawAdventure, newAdventureView, stepAdventureView, tileAt, type AdventureView } from '@/features/games/adventureScene'
import { SOURCES, SOURCE_LABEL, loadGameWords, type Source } from '@/features/games/wordSource'
import { canSpeak, stopSpeaking } from '@/lib/speech'
import { playBoom, playCorrect, playLevelUp, playWrong } from '@/lib/sounds'
import { useSettings } from '@/lib/settings'
import { useDefaultLanguage } from '@/hooks/useDefaultLanguage'
import { useKeys } from '@/hooks/useKeys'
import { useSpeak } from '@/hooks/useSpeak'
import { Mascot } from '@/components/Mascot'
import { Button, Card, EmptyState, PageHeader, ProgressBar, cx, selectClass } from '@/components/ui'
import catUrl from '@/image/happy.png'
import dizzyUrl from '@/image/dizzy.png'

/** Mỗi thứ tiếng một hành trình riêng */
const saveKey = (lang: Language) => `vm-adventure:${lang}`
const SPEED_KEY = 'vm-adventure-speed'
const WORDS = 40

function readSave(lang: Language): Save | null {
  try {
    const s = JSON.parse(localStorage.getItem(saveKey(lang)) ?? 'null') as Save | null
    return s?.v === 1 ? s : null
  } catch {
    return null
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

export default function AdventurePage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const settings = useSettings()
  const defaultLang = useDefaultLanguage()
  const [pickedLang, setLang] = useState<Language | null>(params.get('lang') === 'zh' ? 'zh' : params.get('lang') === 'en' ? 'en' : null)
  const lang = pickedLang ?? defaultLang
  const [source, setSource] = useState<Source>('learning')
  const [speed, setSpeed] = useState<Speed>(readSpeed)
  const [enough, setEnough] = useState<boolean | null>(null)
  const [game, setGame] = useState<Adventure | null>(null)
  const [missed, setMissed] = useState<WordCard[]>([])
  const [confirming, setConfirming] = useState(false)
  const saved = readSave(lang)

  useEffect(() => {
    let stale = false
    setEnough(null)
    setConfirming(false)
    loadGameWords(lang, source, WORDS).then((g) => !stale && setEnough(g.words.length > 0))
    return () => {
      stale = true
    }
  }, [lang, source])

  const start = async (from: Save | null) => {
    const { words, pool } = await loadGameWords(lang, source, WORDS)
    if (!words.length) return
    const listening = settings.autoPlayAudio && (await canSpeak(lang, settings.enVoice))
    setConfirming(false)
    setGame(play(from ?? newSave(), { words, pool, speed: SPEEDS[speed], listening }))
  }

  if (game)
    return (
      <Journey
        game={game}
        lang={lang}
        onQuit={() => {
          setMissed([...game.missed.values()])
          setGame(null)
        }}
      />
    )

  return (
    <>
      <Link to="/learn" className="mb-4 inline-flex items-center gap-1 text-sm text-ink-500 hover:text-brand-600">
        <ArrowLeft className="size-4" /> Học
      </Link>
      <PageHeader title="Mèo phiêu lưu ký" subtitle="Khám phá sáu vùng đất trong sương mù, đánh quái bằng từ bạn đang học, lên cấp và hạ trùm từng vùng." />

      {missed.length > 0 && (
        <Card className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <p>
            Chuyến vừa rồi bạn sai <b>{missed.length} từ</b>: {missed.slice(0, 5).map((w) => w.word).join(', ')}
            {missed.length > 5 && '…'}
          </p>
          <Button variant="secondary" onClick={() => navigate(practiceHref(missed.map((w) => ({ cardType: 'word' as const, id: w.id }))))}>
            Ôn lại {missed.length} từ sai
          </Button>
        </Card>
      )}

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
            aria-label="Tốc độ của quái"
          >
            <option value="slow">Quái chậm</option>
            <option value="normal">Quái vừa</option>
            <option value="fast">Quái nhanh</option>
          </select>
        </div>

        {enough === false ? (
          <EmptyState mascot="sad" title="Chưa đủ từ để lên đường">
            Cần ít nhất {MIN_WORDS} từ đã học có nghĩa. <Link to="/learn/session" className="font-semibold text-brand-700 hover:underline dark:text-brand-300">Học thêm vài từ</Link> rồi quay lại nhé.
          </EmptyState>
        ) : (
          <div className="flex flex-col items-center gap-5 sm:flex-row">
            <Mascot name="welcome" className="hidden w-44 shrink-0 sm:block" />
            <div className="flex flex-col gap-4">
              <ul className="flex flex-col gap-1.5 text-ink-700 dark:text-ink-300">
                <li><b>Đi:</b> bấm vào chỗ muốn tới, hoặc giữ phím mũi tên</li>
                <li><b>Đánh:</b> chọn đáp án đúng trước khi quái ra đòn; càng nhanh càng đau</li>
                <li><b>Mục tiêu:</b> hạ đủ quái để phá ấn, rồi tìm và hạ trùm</li>
                <li>Game tự lưu, nghỉ lúc nào cũng được</li>
              </ul>
              {saved && (
                <p className="text-sm text-ink-600 dark:text-ink-400">
                  Đang ở <b>{landTitle(saved.land)}</b> · Cấp {saved.hero.level} · {saved.hero.coins} xu
                </p>
              )}
              <div className="flex flex-wrap items-center gap-3">
                <Button onClick={() => void start(saved)} disabled={!enough}>
                  <Play className="size-4" /> {saved ? 'Đi tiếp' : 'Lên đường'}
                </Button>
                {saved && !confirming && <Button variant="ghost" onClick={() => setConfirming(true)}>Đi lại từ đầu</Button>}
                {saved && confirming && <Button variant="danger" onClick={() => void start(null)}>Xóa hành trình này và đi lại?</Button>}
              </div>
            </div>
          </div>
        )}
      </Card>
    </>
  )
}

const landTitle = (land: number) => `Vùng ${land + 1}: ${LANDS[biome(land)].name}`
const ASK: Record<AskMode, string> = {
  meaning: 'Chọn từ đúng', word: 'Chọn nghĩa đúng', listen: 'Nghe và chọn từ đúng', spell: 'Chọn từ viết đúng chính tả', tone: 'Chọn cách đọc đúng thanh điệu',
}
const ITEM_ICON: Record<Item, React.ReactNode> = { potion: <FlaskConical className="size-5" />, hourglass: <Hourglass className="size-5" />, lens: <Search className="size-5" /> }
const ITEM_KEYS: Record<string, Item> = { z: 'potion', x: 'hourglass', c: 'lens' }
const MOVES: Record<string, [number, number]> = { arrowup: [0, -1], w: [0, -1], arrowdown: [0, 1], s: [0, 1], arrowleft: [-1, 0], a: [-1, 0], arrowright: [1, 0], d: [1, 0] }

function Journey({ game: a, lang, onQuit }: { game: Adventure; lang: Language; onQuit: () => void }) {
  const { say, autoPlay } = useSpeak()
  const canvas = useRef<HTMLCanvasElement>(null)
  const chargeBar = useRef<HTMLDivElement>(null)
  const held = useRef<[number, number] | null>(null)
  const [paused, setPaused] = useState(false)
  const [shop, setShop] = useState(false)
  const [banner, setBanner] = useState<string | null>(landTitle(a.land))
  const [, redraw] = useReducer((n: number) => n + 1, 0)
  const view = useRef<AdventureView | null>(null)
  view.current ??= newAdventureView(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const stopped = paused || shop

  const onEvents = useRef(() => {})
  onEvents.current = () => {
    if (!a.events.length) return
    const v = view.current!
    const float = (text: string, x: number, y: number, color = '#ffd23f') => v.floats.push({ text, x, y, life: 1, color })
    for (const e of a.events.splice(0)) {
      const word = a.fight?.ask.word
      switch (e.type) {
        case 'fight':
          held.current = null
          setBanner(null)
          playBoom()
          break
        case 'ask':
          // `ask` ghi trước khi fight được gán: đọc câu nghe ở lượt vẽ kế tiếp
          queueMicrotask(() => a.fight?.ask.mode === 'listen' && void say(a.fight.ask.word.word, lang))
          break
        case 'right':
          Object.assign(v, { lunge: 1, lungeBy: 'cat' })
          float(`−${e.damage}`, 0.76, 0.3)
          playCorrect()
          if (autoPlay && word && a.fight!.ask.mode !== 'listen') void say(word.word, lang)
          break
        case 'wrong':
          Object.assign(v, { lunge: 1, lungeBy: 'mob', shake: 0.35 })
          float('−1 tim', 0.24, 0.3, '#ff8a75')
          playWrong()
          if (autoPlay && word) void say(word.word, lang)
          break
        case 'win':
          float(`+${e.coins} xu`, 0.5, 0.4)
          setBanner(a.seals >= sealsNeeded(a.land) ? 'Phá hết ấn rồi! Đi tìm trùm thôi' : null)
          break
        case 'level':
          playLevelUp()
          setBanner(`Lên cấp ${a.hero.level}! Hồi đầy tim`)
          break
        case 'loot':
          playCorrect()
          setBanner(e.item ? `Nhặt được ${ITEMS[e.item].name}` : `Nhặt được ${e.coins} xu`)
          break
        case 'spring':
          playLevelUp()
          setBanner('Suối hồi sinh: đầy tim!')
          break
        case 'sealed':
          setBanner(`Trùm còn bị ấn nhốt: hạ thêm ${sealsNeeded(a.land) - a.seals} quái`)
          break
        case 'faint':
          setBanner('Mèo ngất… tỉnh lại ở đầu vùng')
          break
        case 'land':
          playLevelUp()
          setBanner(a.land % LANDS.length === 0 ? 'Phá đảo! Quái vòng sau mạnh hơn' : landTitle(a.land))
          break
        case 'shop':
          held.current = null
          setShop(true)
      }
    }
    store(saveKey(lang), JSON.stringify(toSave(a)))
    redraw()
  }

  useEffect(() => {
    const el = canvas.current!
    const c = el.getContext('2d')!
    const [cat, dizzy] = [catUrl, dizzyUrl].map((src) => Object.assign(new Image(), { src }))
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
      if (!stopped) {
        if (held.current && a.stepIn <= 0) {
          a.path = []
          step(a, ...held.current)
        }
        update(a, dt)
        stepAdventureView(view.current!, a, dt)
        onEvents.current()
        if (chargeBar.current && a.fight) chargeBar.current.style.width = `${a.fight.charge * 100}%`
      }
      c.setTransform(dpr, 0, 0, dpr, 0, 0)
      drawAdventure(c, a, view.current!, w, h, cat, dizzy)
      frame = requestAnimationFrame(loop)
    }
    frame = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(frame)
  }, [a, stopped])

  useEffect(() => {
    const release = (e: KeyboardEvent) => {
      if (MOVES[e.key.toLowerCase()] === held.current) held.current = null
    }
    const hide = () => {
      held.current = null
      if (document.hidden) setPaused(true)
    }
    window.addEventListener('keyup', release)
    window.addEventListener('blur', hide)
    document.addEventListener('visibilitychange', hide)
    return () => {
      window.removeEventListener('keyup', release)
      window.removeEventListener('blur', hide)
      document.removeEventListener('visibilitychange', hide)
      stopSpeaking()
    }
  }, [])

  useEffect(() => {
    if (!banner) return
    const t = setTimeout(() => setBanner(null), 2200)
    return () => clearTimeout(t)
  }, [banner])

  const act = (fn: () => unknown) => {
    if (stopped) return
    fn()
    onEvents.current()
    redraw()
  }
  const consume = (item: Item) =>
    act(() => {
      if (applyItem(a, item)) playCorrect()
    })
  const replay = () => a.fight?.ask.mode === 'listen' && void say(a.fight.ask.word.word, lang)

  useKeys(true, (e) => {
    const k = e.key.toLowerCase()
    if (k.startsWith('arrow')) e.preventDefault()
    if (k === 'escape' || k === 'p') return shop ? setShop(false) : setPaused((p) => !p)
    if (e.repeat || stopped) return
    if (!a.fight && MOVES[k]) held.current = MOVES[k]
    else if (a.fight && ['1', '2', '3'].includes(k)) act(() => pick(a, Number(k) - 1))
    else if (ITEM_KEYS[k]) consume(ITEM_KEYS[k])
    else if (k === 'r') replay()
  })

  const { hero, fight: f } = a
  const fb = f?.feedback
  const zh = lang === 'zh'
  const hanOptions = zh && f && (f.ask.mode === 'meaning' || f.ask.mode === 'listen')

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-ink-50 dark:bg-ink-950">
      <div className="mx-auto flex h-full max-w-4xl touch-manipulation flex-col gap-2.5 px-4 pt-[max(0.5rem,env(safe-area-inset-top))] pb-[max(0.9rem,env(safe-area-inset-bottom))] select-none">
        <div className="flex items-center gap-3 text-sm font-bold tabular-nums">
          <span className="flex items-center gap-1" aria-label={`Còn ${hero.hp}/${hero.maxHp} tim`}>
            <Heart className="size-5 fill-seal-500 text-edge" /> {hero.hp}/{hero.maxHp}
          </span>
          <span className="flex items-center gap-1" aria-label={`${hero.coins} xu`}>
            <Coins className="size-5 text-sun-600" /> {hero.coins}
          </span>
          <span className="flex min-w-0 flex-1 items-center gap-2">
            <span className="shrink-0">Cấp {hero.level}</span>
            <ProgressBar value={hero.xp / xpNeeded(hero.level)} tone="sun" label="Kinh nghiệm trong game" />
          </span>
          <button
            onClick={(e) => {
              e.currentTarget.blur()
              setPaused((p) => !p)
            }}
            className="grid size-10 shrink-0 place-items-center rounded-xl hover:bg-ink-200/60 dark:hover:bg-ink-800"
            aria-label={paused ? 'Chơi tiếp' : 'Tạm dừng'}
          >
            {paused ? <Play className="size-5" /> : <Pause className="size-5" />}
          </button>
        </div>

        {f ? (
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-3">
              <span className="shrink-0 text-sm font-bold">{f.name}</span>
              <ProgressBar value={f.hp / f.maxHp} tone="seal" label={`Máu của ${f.name}`} />
            </div>
            <div className="flex items-center gap-3">
              <span className="shrink-0 text-xs font-semibold text-ink-500">{f.frozen ? 'Quái đứng yên' : 'Quái sắp đánh'}</span>
              <div className="h-2 w-full overflow-hidden rounded-full bg-ink-200 dark:bg-ink-800">
                <div ref={chargeBar} className="h-full bg-sun-500" />
              </div>
            </div>
          </div>
        ) : (
          <p className="text-center text-sm font-semibold text-ink-600 dark:text-ink-300">
            {landTitle(a.land)} ·{' '}
            {a.seals >= sealsNeeded(a.land) ? `Tìm trùm: ${LANDS[biome(a.land)].boss}` : `Đã phá ${a.seals}/${sealsNeeded(a.land)} ấn`}
          </p>
        )}

        <div className="relative min-h-44 flex-1 overflow-hidden rounded-[1.375rem] border-[1.5px] border-edge shadow-card">
          <canvas
            ref={canvas}
            className="absolute inset-0 size-full"
            aria-label="Bản đồ: bấm vào một ô để mèo đi tới"
            onPointerDown={(e) => {
              const box = e.currentTarget.getBoundingClientRect()
              const cell = tileAt(view.current!, box.width, box.height, e.clientX - box.left, e.clientY - box.top)
              if (cell && !stopped) walkTo(a, cell.x, cell.y)
            }}
          />
          {banner && !stopped && (
            <p className="pointer-events-none absolute inset-x-0 bottom-4 mx-auto w-fit max-w-[90%] rounded-2xl border-[1.5px] border-edge bg-sun-300 px-4 py-2 text-center font-display text-lg text-ink-950 shadow-card">{banner}</p>
          )}
          {paused && (
            <div className="absolute inset-0 grid place-content-center gap-3 bg-ink-950/60">
              <Button variant="sun" onClick={() => setPaused(false)}>
                <Play className="size-4" /> Chơi tiếp
              </Button>
              <Button variant="light" onClick={onQuit}>Lưu và nghỉ</Button>
            </div>
          )}
          {shop && !paused && (
            <div className="absolute inset-0 grid place-content-center overflow-y-auto bg-ink-950/60 p-3">
              <div className="flex w-72 max-w-full flex-col gap-2 rounded-[1.375rem] border-[1.5px] border-edge bg-white p-4 dark:bg-ink-900">
                <p className="font-display text-lg">Sạp hàng · bạn có {hero.coins} xu</p>
                {(Object.keys(ITEMS) as Item[]).map((item) => (
                  <Button key={item} variant="secondary" className="justify-start text-left text-sm" disabled={hero.coins < PRICE} onClick={() => {
                      buy(a, item)
                      store(saveKey(lang), JSON.stringify(toSave(a)))
                      redraw()
                    }}>
                    {ITEM_ICON[item]}
                    <span className="flex-1">{ITEMS[item].name}<span className="block text-xs font-normal">{ITEMS[item].hint}</span></span>
                    {PRICE} xu
                  </Button>
                ))}
                <Button onClick={() => setShop(false)}>Đi tiếp</Button>
              </div>
            </div>
          )}
        </div>

        {f && (
          <>
            <div className="grid min-h-16 place-items-center rounded-2xl border-[1.5px] border-edge bg-white px-3 py-1.5 text-center dark:bg-ink-900" aria-live="polite">
              {fb ? (
                <p className={cx('font-bold', fb.ok ? 'text-jade-700 dark:text-jade-300' : 'text-seal-600 dark:text-seal-300')}>
                  {!fb.ok && (fb.picked === null ? 'Chậm quá! ' : 'Chưa đúng. ')}
                  {f.ask.word.word}
                  {zh && f.ask.word.pinyin && <span className="font-normal"> ({f.ask.word.pinyin})</span>} = {shortMeaning(f.ask.word)}
                </p>
              ) : (
                <div>
                  <p className="text-xs font-semibold text-ink-500">{ASK[f.ask.mode]}</p>
                  {f.ask.mode === 'listen' ? (
                    <button onClick={replay} className="inline-flex items-center gap-2 text-xl font-bold text-brand-700 dark:text-brand-300">
                      <Volume2 className="size-6" /> Nghe lại
                    </button>
                  ) : (
                    <p className={cx('font-bold', zh && (f.ask.mode === 'word' || f.ask.mode === 'tone') ? 'font-zh text-3xl' : 'text-xl')}>{f.ask.prompt}</p>
                  )}
                </div>
              )}
            </div>
            <div className="grid gap-2 sm:grid-cols-3">
              {f.ask.options.map((text, i) => (
                <button
                  key={text}
                  onClick={() => act(() => pick(a, i))}
                  disabled={!!fb || f.ask.removed === i}
                  className={cx(
                    'pressable min-h-12 rounded-2xl px-3 py-2 font-bold sm:min-h-16',
                    hanOptions ? 'font-zh text-2xl' : 'text-lg leading-tight',
                    fb && i === f.ask.answer ? 'bg-jade-300 text-ink-950' : fb && i === fb.picked ? 'bg-seal-300 text-ink-950' : 'bg-white dark:bg-ink-800',
                    f.ask.removed === i && 'line-through opacity-30',
                  )}
                >
                  <span className="mr-1.5 hidden text-xs font-normal text-ink-400 sm:inline">{i + 1}</span>
                  {text}
                </button>
              ))}
            </div>
          </>
        )}

        <div className="flex flex-wrap items-center justify-center gap-2">
          {(Object.keys(ITEMS) as Item[]).map((item) => (
            <button
              key={item}
              onClick={() => consume(item)}
              disabled={!hero.items[item] || (item !== 'potion' && !f)}
              title={ITEMS[item].hint}
              aria-label={`${ITEMS[item].name}: ${ITEMS[item].hint}, còn ${hero.items[item]}`}
              className="pressable flex min-h-11 items-center gap-1.5 rounded-xl bg-white px-3 text-sm font-bold disabled:opacity-40 dark:bg-ink-800"
            >
              {ITEM_ICON[item]} <span className="hidden sm:inline">{ITEMS[item].name}</span> ×{hero.items[item]}
            </button>
          ))}
          {f && <Button variant="ghost" className="min-h-11 px-3 py-1.5 text-sm" disabled={!!fb} onClick={() => act(() => flee(a))}>Bỏ chạy</Button>}
        </div>
      </div>
    </div>
  )
}
