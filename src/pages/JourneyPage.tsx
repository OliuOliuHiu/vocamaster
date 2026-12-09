import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router'
import { useLiveQuery } from 'dexie-react-hooks'
import { ArrowLeft, Crown, Heart, Lock, Star, Volume2 } from 'lucide-react'
import { db } from '@/db/db'
import { deckScope } from '@/db/deckScope'
import type { WordCard } from '@/db/types'
import { THEMES, THEME_IDS, inTheme } from '@/features/topics/themes'
import { ThemeIcon } from '@/features/topics/ThemeIcon'
import {
  PLAYER_HP, REGION_STAGES, STAGE_QUESTIONS, bossHp, bossStars, catReply, chainQuestion, chainStart, frontier, isUnlocked, lastChar, stageKey, stageStars, toneQuestions,
  type Progress, type Question, type StageKind,
} from '@/features/journey/journey'
import { BOSS, catLine, toneRoast, type CatEvent } from '@/features/journey/roast'
import { Mascot, type MascotName } from '@/components/Mascot'
import { Confetti } from '@/components/Confetti'
import { playCorrect, playWrong } from '@/lib/sounds'
import { useSettings } from '@/lib/settings'
import { useSpeak } from '@/hooks/useSpeak'
import { useKeys } from '@/hooks/useKeys'
import { Button, Card, EmptyState, PageHeader, cx } from '@/components/ui'

const PROGRESS_KEY = 'vm-journey-progress'
const STAGE_TITLE: Record<StageKind, string> = { tone: 'Nghe đoán thanh điệu', chain: 'Nối chữ với mèo', boss: 'Đấu trùm' }
const TONE_MARK = ['', 'ˉ', 'ˊ', 'ˇ', 'ˋ']

function readProgress(): Progress {
  try {
    return JSON.parse(localStorage.getItem(PROGRESS_KEY) ?? '{}')
  } catch {
    return {}
  }
}

export default function JourneyPage() {
  const settings = useSettings()
  // Chỉ từ tiếng Trung thuộc bộ đang bật, đã duyệt (không lấy từ còn trong Inbox)
  const pool = useLiveQuery(async () => {
    const scope = await deckScope()
    return (await db.words.where('language').equals('zh').toArray()).filter((w) => scope.hasWord(w) && !w.inbox)
  }, [])
  const [progress, setProgress] = useState<Progress>(readProgress)
  const [playing, setPlaying] = useState<{ region: number; stage: number; round?: number } | null>(null)
  const front = frontier(progress)

  const save = (region: number, stage: number, stars: number) => {
    const key = stageKey(THEME_IDS[region], stage)
    if (stars <= (progress[key] ?? 0)) return
    const next = { ...progress, [key]: stars }
    setProgress(next)
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(next))
    } catch {
      /* không lưu được thì vẫn chơi được */
    }
  }

  if (playing && pool) {
    const nextStage = playing.stage + 1 < REGION_STAGES.length ? { region: playing.region, stage: playing.stage + 1 } : playing.region + 1 < THEME_IDS.length ? { region: playing.region + 1, stage: 0 } : null
    return (
      <StagePlay
        key={`${playing.region}-${playing.stage}-${playing.round ?? 0}`}
        region={playing.region}
        stage={playing.stage}
        pool={pool}
        sassy={settings.catSass}
        onDone={(stars) => save(playing.region, playing.stage, stars)}
        onExit={() => setPlaying(null)}
        onRetry={() => setPlaying({ ...playing, round: (playing.round ?? 0) + 1 })}
        onNext={nextStage ? () => setPlaying(nextStage) : undefined}
      />
    )
  }

  return (
    <>
      <Link to="/learn" className="mb-4 inline-flex items-center gap-1 text-sm text-ink-500 hover:text-brand-600">
        <ArrowLeft className="size-4" /> Học
      </Link>
      <PageHeader title="Hành trình chữ Hán" subtitle="Đi qua 19 vùng cùng mèo: nghe thanh điệu, nối chữ, đánh trùm. Chơi cho vui, không tính vào lịch ôn." />
      {pool && pool.length < 30 ? (
        <EmptyState mascot="empty_box" title="Chưa đủ từ tiếng Trung">
          Bật ít nhất một bộ tiếng Trung trong{' '}
          <Link to="/settings/decks" className="font-medium text-brand-600 hover:underline">
            Cài đặt → Bộ dữ liệu
          </Link>{' '}
          để lên đường.
        </EmptyState>
      ) : (
        <ol className="space-y-4">
          {THEMES.map((t, r) => {
            const open = isUnlocked(progress, r, 0)
            const stars = REGION_STAGES.reduce((n, _, s) => n + (progress[stageKey(t.id, s)] ?? 0), 0)
            return (
              <li key={t.id}>
                <Card className={cx(!open && 'opacity-55')}>
                  <div className="flex items-center gap-3">
                    <ThemeIcon theme={t.id} muted={!open} />
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-lg leading-tight">
                        <span className="text-ink-500">Vùng {r + 1} ·</span> {t.title}
                      </p>
                      <p className="truncate text-sm text-ink-500">Trùm: {BOSS[t.id]}</p>
                    </div>
                    <span className="flex items-center gap-1 text-sm font-semibold tabular-nums">
                      <Star className="size-4 fill-sun-400 text-sun-500" /> {stars}/{REGION_STAGES.length * 3}
                    </span>
                  </div>
                  <div className="mt-4 flex items-end justify-between gap-1 px-1">
                    {REGION_STAGES.map((kind, s) => {
                      const unlocked = isUnlocked(progress, r, s)
                      const got = progress[stageKey(t.id, s)] ?? 0
                      const here = front.region === r && front.stage === s
                      return (
                        <div key={s} className="flex flex-1 flex-col items-center gap-1">
                          {here && <Mascot name="happy" motion="hop" className="w-10" />}
                          <button
                            disabled={!unlocked}
                            onClick={() => setPlaying({ region: r, stage: s })}
                            aria-label={`${STAGE_TITLE[kind]}${unlocked ? '' : ' (chưa mở)'}`}
                            title={STAGE_TITLE[kind]}
                            className={cx(
                              'grid place-items-center rounded-full border-[1.5px] border-edge font-bold transition',
                              kind === 'boss' ? 'size-14' : 'size-11',
                              !unlocked && 'bg-ink-100 text-ink-400 dark:bg-ink-800',
                              unlocked && (got ? 'bg-jade-300 text-ink-950' : kind === 'boss' ? 'bg-seal-500 text-white' : 'bg-sun-300 text-ink-950'),
                              unlocked && 'shadow-[0_3px_0_var(--color-edge)] hover:-translate-y-0.5 active:translate-y-0.5',
                            )}
                          >
                            {!unlocked ? <Lock className="size-4" /> : kind === 'boss' ? <Crown className="size-6" /> : s + 1}
                          </button>
                          <span className="h-4 text-xs text-sun-500" aria-label={`${got} sao`}>
                            {got > 0 && '★'.repeat(got)}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                </Card>
              </li>
            )
          })}
        </ol>
      )}
    </>
  )
}

// ───────────────────────────── Một màn chơi ─────────────────────────────

const MOOD: Record<CatEvent, MascotName> = { right: 'happy', streak: 'cool', wrong: 'dizzy', wrongAgain: 'sad', win: 'celebrate', lose: 'sad', bossStart: 'surprised' }

function StagePlay({ region, stage, pool, sassy, onDone, onExit, onRetry, onNext }: {
  region: number
  stage: number
  pool: WordCard[]
  sassy: boolean
  onDone: (stars: number) => void
  onExit: () => void
  onRetry: () => void
  onNext?: () => void
}) {
  const { say } = useSpeak()
  const theme = THEME_IDS[region]
  const kind = REGION_STAGES[stage]
  const regionWords = useMemo(() => pool.filter((w) => inTheme(w, theme)), [pool, theme])
  const tones = useMemo(() => toneQuestions(regionWords, pool, kind === 'boss' ? 40 : STAGE_QUESTIONS), [regionWords, pool, kind])
  const [used] = useState(() => new Set<string>())

  /** Câu hỏi thứ n. Nối chữ: tiếp từ mèo vừa nối (`from`), bí thì mở lượt mới. */
  const makeQuestion = (n: number, from?: WordCard | null): Question | null => {
    const wantTone = kind === 'tone' || (kind === 'boss' && n % 2 === 0)
    if (wantTone) return tones[n % Math.max(tones.length, 1)] ?? null
    const start = (kind === 'chain' && from) || chainStart(regionWords, pool, used)
    const q = start && chainQuestion(start, pool, used)
    if (q) return q
    const fresh = chainStart(regionWords, pool, used)
    return fresh && chainQuestion(fresh, pool, used)
  }

  const [q, setQ] = useState<Question | null>(() => makeQuestion(0))
  const [n, setN] = useState(0)
  const [correct, setCorrect] = useState(0)
  const [streak, setStreak] = useState(0) // dương: đúng liên tiếp, âm: sai liên tiếp
  const [hp, setHp] = useState({ me: PLAYER_HP, boss: bossHp(region) })
  const [picked, setPicked] = useState<{ value: string; ok: boolean } | null>(null)
  const [cat, setCat] = useState<{ line: string; mood: MascotName }>(() =>
    kind === 'boss' ? { line: catLine('bossStart', sassy), mood: 'surprised' } : { line: sassy ? 'Bắt đầu đi, mèo đang xem đó.' : 'Cùng chơi nào!', mood: 'welcome' },
  )
  const [chainNext, setChainNext] = useState<WordCard | null>(null)
  const [done, setDone] = useState<number | null>(null)

  useEffect(() => {
    if (q?.kind === 'tone') void say(q.word.word, 'zh')
    if (q?.kind === 'chain') void say(q.from.word, 'zh')
  }, [q]) // eslint-disable-line react-hooks/exhaustive-deps

  const answer = (value: string) => {
    if (!q || picked) return
    const ok = q.kind === 'tone' ? Number(value) === q.tone : value === q.answerId
    setPicked({ value, ok })
    const s = ok ? Math.max(streak, 0) + 1 : Math.min(streak, 0) - 1
    setStreak(s)
    if (ok) {
      setCorrect((c) => c + 1)
      playCorrect()
    } else playWrong()
    if (kind === 'boss') setHp((h) => (ok ? { ...h, boss: h.boss - 1 } : { ...h, me: h.me - 1 }))
    const event: CatEvent = ok ? (s >= 3 ? 'streak' : 'right') : s <= -2 ? 'wrongAgain' : 'wrong'
    const line = !ok && q.kind === 'tone' && s > -2 ? toneRoast(q.tone, Number(value), sassy) : catLine(event, sassy)
    setCat({ line, mood: MOOD[event] })
    if (q.kind === 'chain') {
      // Ván nối tiếp từ đáp án đúng; mèo nối lượt của mình
      const ans = q.options.find((o) => o.id === q.answerId)!
      used.add(q.from.word).add(ans.word)
      const reply = catReply(ans, pool, used)
      if (reply) used.add(reply.word)
      setChainNext(reply)
    }
  }

  const finished = (h = hp) => (kind === 'boss' ? h.boss <= 0 || h.me <= 0 : n + 1 >= STAGE_QUESTIONS)

  const next = () => {
    if (!picked) return
    if (finished()) {
      const stars = kind === 'boss' ? bossStars(hp.boss <= 0, hp.me) : stageStars(correct, STAGE_QUESTIONS)
      setDone(stars)
      onDone(stars)
      setCat({ line: catLine(stars ? 'win' : 'lose', sassy), mood: stars ? 'celebrate' : 'sad' })
      return
    }
    setN(n + 1)
    setPicked(null)
    if (q?.kind === 'chain' && kind === 'chain') {
      if (!chainNext) setCat({ line: sassy ? 'Mèo bí rồi… lần này thôi đó. Ván mới!' : 'Mèo hết từ để nối rồi, mình chơi ván mới nhé!', mood: 'dizzy' })
      else setCat({ line: `Mèo nối: ${chainNext.word}. Tới lượt bạn!`, mood: 'cool' })
    }
    setQ(makeQuestion(n + 1, chainNext))
  }

  useKeys(!done, (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      next()
      return
    }
    const i = Number(e.key)
    if (!picked && q && i >= 1 && i <= 4) answer(q.kind === 'tone' ? String(i) : q.options[i - 1].id)
  })

  return (
    <>
      <button onClick={onExit} className="mb-4 inline-flex items-center gap-1 text-sm text-ink-500 hover:text-brand-600">
        <ArrowLeft className="size-4" /> Bản đồ
      </button>
      <div className="mb-3 flex items-center justify-between gap-2">
        <p className="font-display text-xl">
          {kind === 'boss' ? `Trùm: ${BOSS[theme]}` : STAGE_TITLE[kind]}
          <span className="ml-2 text-sm text-ink-500">Vùng {region + 1} · {THEMES[region].title}</span>
        </p>
        {kind !== 'boss' && !done && <span className="text-sm font-semibold tabular-nums">{Math.min(n + 1, STAGE_QUESTIONS)}/{STAGE_QUESTIONS}</span>}
      </div>

      {kind === 'boss' && (
        <div className="mb-3 grid grid-cols-2 gap-3 text-sm">
          <HpBar label="Bạn" hp={hp.me} max={PLAYER_HP} tone="text-seal-500" />
          <HpBar label={BOSS[theme]} hp={hp.boss} max={bossHp(region)} tone="text-ink-700 dark:text-ink-300" />
        </div>
      )}

      <div className="mb-4 flex items-end gap-3" aria-live="polite">
        <Mascot key={cat.line} name={cat.mood} motion="hop" className="w-20 shrink-0" />
        <p className="relative mb-3 rounded-2xl border-[1.5px] border-edge bg-white px-4 py-2.5 text-sm font-medium dark:bg-ink-900">{cat.line}</p>
      </div>

      {done !== null ? (
        <Card className="flex flex-col items-center gap-3 text-center">
          {done === 3 && <Confetti />}
          <p className="text-3xl text-sun-500" aria-label={`${done} sao`}>
            {'★'.repeat(done)}
            <span className="text-ink-200 dark:text-ink-700">{'★'.repeat(3 - done)}</span>
          </p>
          <p className="text-lg font-bold">{done ? 'Qua màn!' : 'Chưa qua màn'}</p>
          {kind !== 'boss' && <p className="text-sm text-ink-500">Đúng {correct}/{STAGE_QUESTIONS} · cần 6 câu để qua</p>}
          <div className="flex flex-wrap justify-center gap-2">
            <Button variant="secondary" onClick={onExit}>Về bản đồ</Button>
            <Button variant={done > 0 && onNext ? 'secondary' : 'primary'} onClick={onRetry}>Chơi lại</Button>
            {done > 0 && onNext && <Button onClick={onNext}>Màn tiếp</Button>}
          </div>
        </Card>
      ) : !q ? (
        <EmptyState mascot="search" title="Vùng này chưa đủ từ để chơi">
          Bật thêm bộ tiếng Trung (HSK cao hơn) để có thêm từ.
        </EmptyState>
      ) : (
        <Card className="flex flex-col items-center gap-4">
          {q.kind === 'tone' ? (
            <ToneView q={q} picked={picked} onPick={answer} onReplay={() => void say(q.word.word, 'zh')} />
          ) : (
            <ChainView q={q} picked={picked} onPick={answer} onReplay={() => void say(q.from.word, 'zh')} />
          )}
          {picked && <Button onClick={next}>{finished() ? 'Xem kết quả' : 'Tiếp'}</Button>}
        </Card>
      )}
    </>
  )
}

function HpBar({ label, hp, max, tone }: { label: string; hp: number; max: number; tone: string }) {
  return (
    <div className="min-w-0">
      <p className="truncate font-semibold">{label}</p>
      <p className={cx('flex flex-wrap gap-0.5', tone)} aria-label={`${label}: còn ${Math.max(hp, 0)}/${max} máu`}>
        {Array.from({ length: max }, (_, i) => (
          <Heart key={i} className={cx('size-4', i < hp ? 'fill-current' : 'opacity-25')} />
        ))}
      </p>
    </div>
  )
}

function ToneView({ q, picked, onPick, onReplay }: { q: Extract<Question, { kind: 'tone' }>; picked: { value: string; ok: boolean } | null; onPick: (v: string) => void; onReplay: () => void }) {
  return (
    <>
      <p className="text-sm text-ink-500">Nghe rồi chọn thanh điệu (phím 1–4)</p>
      <Button variant="secondary" onClick={onReplay} className="size-16 rounded-full p-0" aria-label="Nghe lại">
        <Volume2 className="size-7" />
      </Button>
      {picked && (
        <p className="text-center">
          <span className="font-zh text-5xl">{q.word.word}</span>
          <span className="block text-lg">{q.word.pinyin}</span>
          <span className="block text-sm text-ink-500">{q.word.meaningVi}</span>
        </p>
      )}
      {/* 4 bậc thang: thanh 1 → 4 cao dần */}
      <div className="flex items-end gap-2">
        {[1, 2, 3, 4].map((t) => {
          const isAnswer = picked && t === q.tone
          const isWrongPick = picked && !picked.ok && String(t) === picked.value
          return (
            <button
              key={t}
              disabled={!!picked}
              onClick={() => onPick(String(t))}
              className={cx(
                'flex w-16 flex-col items-center justify-end rounded-xl border-[1.5px] border-edge pb-2 font-bold shadow-[0_3px_0_var(--color-edge)] transition active:translate-y-0.5',
                ['h-16', 'h-20', 'h-24', 'h-28'][t - 1],
                isAnswer ? 'bg-jade-300' : isWrongPick ? 'bg-seal-300' : 'bg-white dark:bg-ink-900',
              )}
            >
              <span className="text-2xl leading-none">{TONE_MARK[t]}</span>
              <span>Thanh {t}</span>
            </button>
          )
        })}
      </div>
    </>
  )
}

function ChainView({ q, picked, onPick, onReplay }: { q: Extract<Question, { kind: 'chain' }>; picked: { value: string; ok: boolean } | null; onPick: (v: string) => void; onReplay: () => void }) {
  const c = lastChar(q.from)
  return (
    <>
      <button onClick={onReplay} className="text-center" aria-label={`Nghe ${q.from.word}`}>
        <span className="font-zh text-5xl">{q.from.word}</span>
        <span className="block text-lg">{q.from.pinyin}</span>
        <span className="block text-sm text-ink-500">{q.from.meaningVi}</span>
      </button>
      <p className="text-sm">
        Chọn từ bắt đầu bằng <span className="font-zh text-xl font-bold text-seal-500">{c}</span> (phím 1–4)
      </p>
      <div className="grid w-full grid-cols-2 gap-2">
        {q.options.map((o, i) => (
          <button
            key={o.id}
            disabled={!!picked}
            onClick={() => onPick(o.id)}
            className={cx(
              'rounded-xl border-[1.5px] border-edge px-3 py-3 text-center shadow-[0_3px_0_var(--color-edge)] transition active:translate-y-0.5',
              picked && o.id === q.answerId ? 'bg-jade-300' : picked && picked.value === o.id ? 'bg-seal-300' : 'bg-white dark:bg-ink-900',
            )}
          >
            <span className="mr-1 text-xs text-ink-400">{i + 1}</span>
            <span className="font-zh text-2xl">{o.word}</span>
            {picked && (
              <span className="block text-xs text-ink-600">
                {o.pinyin} · {o.meaningVi}
              </span>
            )}
          </button>
        ))}
      </div>
    </>
  )
}
