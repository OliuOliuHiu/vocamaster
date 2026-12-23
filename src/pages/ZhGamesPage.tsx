/** Hai game tiếng Trung chơi riêng: "Nghe đoán thanh điệu" và "Nối chữ với mèo". */
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { ArrowLeft, GraduationCap, RotateCcw, Volume2 } from 'lucide-react'
import type { WordCard } from '@/db/types'
import { practiceHref } from '@/features/study/items'
import {
  MIN_TONES, ROUND_QUESTIONS, catReply, chainPool, chainQuestion, chainStart, isLearned, lastChar, roundStars, toneRound,
  type Question, type Tone,
} from '@/features/games/zhGames'
import { SOURCES, SOURCE_LABEL, loadSource, type Source } from '@/features/games/wordSource'
import { catLine, toneRoast, type CatEvent } from '@/features/games/catLines'
import { ViReading } from '@/components/ChineseText'
import { Confetti } from '@/components/Confetti'
import { Mascot, type MascotName } from '@/components/Mascot'
import { playCorrect, playWrong } from '@/lib/sounds'
import { useSettings } from '@/lib/settings'
import { useSpeak } from '@/hooks/useSpeak'
import { useKeys } from '@/hooks/useKeys'
import { Button, Card, EmptyState, cx, selectClass } from '@/components/ui'

type Kind = 'tone' | 'chain'
const CHOICES_KEY = 'vm-tone-choices'

const INFO: Record<Kind, { title: string; subtitle: string }> = {
  tone: { title: 'Nghe đoán thanh điệu', subtitle: 'Nghe một chữ rồi chọn đúng thanh của nó. Mỗi ván 10 câu.' },
  chain: { title: 'Nối chữ với mèo', subtitle: 'Chọn từ bắt đầu bằng chữ cuối của từ trước, ví dụ 学生 → 生日. Mèo sẽ nối tiếp lượt của mình.' },
}

const TONE_MARK = ['', 'ˉ', 'ˊ', 'ˇ', 'ˋ']
/** Mẹo so với dấu tiếng Việt */
const TONE_TIP = ['', 'cao, đều, kéo dài', 'đi lên, như dấu sắc', 'xuống rồi lên, như dấu hỏi', 'rơi mạnh, dứt khoát']
/** Ví dụ kinh điển mā má mǎ mà */
const TONE_DEMO = [
  { tone: 1, char: '妈', py: 'mā', vi: 'mẹ' },
  { tone: 2, char: '麻', py: 'má', vi: 'cây gai' },
  { tone: 3, char: '马', py: 'mǎ', vi: 'con ngựa' },
  { tone: 4, char: '骂', py: 'mà', vi: 'mắng' },
] as const

function read(key: string): string | null {
  try {
    return localStorage.getItem(key)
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

type Words = Awaited<ReturnType<typeof loadSource>>

export const ToneGamePage = () => <ZhGame key="tone" kind="tone" />
export const ChainGamePage = () => <ZhGame key="chain" kind="chain" />

function ZhGame({ kind }: { kind: Kind }) {
  const [source, setSource] = useState<Source>('learning')
  const [words, setWords] = useState<Words | null>(null)
  const [choices, setChoices] = useState(() => Number(read(CHOICES_KEY)) || 2)
  const [round, setRound] = useState(0)
  const [lesson, setLesson] = useState(false)

  useEffect(() => {
    let stale = false
    setWords(null)
    loadSource('zh', source).then((w) => {
      if (stale) return
      setWords(w)
      setRound((n) => n + 1)
    })
    return () => {
      stale = true
    }
  }, [source])

  return (
    <main className="mx-auto min-h-dvh max-w-2xl px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-8">
      <Link to="/learn" className="mb-2 inline-flex items-center gap-1 text-sm text-ink-500 hover:text-brand-600">
        <ArrowLeft className="size-4" /> Học
      </Link>
      <h1 className="text-3xl leading-tight">{INFO[kind].title}</h1>
      <p className="mt-1 mb-3 text-sm text-ink-600 dark:text-ink-400">{INFO[kind].subtitle}</p>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <select
          className={selectClass}
          value={source}
          onChange={(e) => {
            setSource(e.target.value as Source)
            e.currentTarget.blur() // ô chọn giữ focus thì phím 1–4 sẽ đổi nguồn
          }}
          aria-label="Nguồn từ"
        >
          {SOURCES.map((s) => (
            <option key={s} value={s}>{SOURCE_LABEL[s]}</option>
          ))}
        </select>
        {kind === 'tone' && (
          <>
            <select
              className={selectClass}
              value={choices}
              onChange={(e) => {
                setChoices(Number(e.target.value))
                store(CHOICES_KEY, e.target.value)
                e.currentTarget.blur()
              }}
              aria-label="Độ khó"
            >
              <option value={2}>Dễ: chọn 1 trong 2 thanh</option>
              <option value={3}>Vừa: 1 trong 3 thanh</option>
              <option value={4}>Khó: đủ 4 thanh</option>
            </select>
            {!lesson && (
              <Button variant="ghost" className="px-3 py-1.5 text-sm" onClick={() => setLesson(true)}>
                <GraduationCap className="size-4" /> Học 4 thanh trước
              </Button>
            )}
          </>
        )}
      </div>
      {lesson ? (
        <ToneLesson onFinish={() => setLesson(false)} />
      ) : words ? (
        <Round key={`${choices}-${round}`} kind={kind} words={words} choices={choices} onAgain={() => setRound(round + 1)} />
      ) : null}
    </main>
  )
}

const MOOD: Record<CatEvent, MascotName> = { right: 'happy', streak: 'cool', wrong: 'dizzy', wrongAgain: 'sad', win: 'celebrate', lose: 'sad' }

function Round({ kind, words, choices, onAgain }: { kind: Kind; words: Words; choices: number; onAgain: () => void }) {
  const navigate = useNavigate()
  const { catSass: sassy } = useSettings()
  const { say } = useSpeak()
  const [pool] = useState(() => chainPool(words.all))
  const [tones] = useState(() => (kind === 'tone' ? toneRound(words, choices) : []))
  const [used] = useState(() => new Set<string>())
  const total = kind === 'tone' ? tones.length : ROUND_QUESTIONS

  /** Câu thứ n. Nối chữ: nối tiếp từ mèo vừa đáp, bí thì mở lượt mới. */
  const makeQuestion = (n: number, from?: WordCard | null): Question | null => {
    if (kind === 'tone') return tones[n] ?? null
    const next = from && chainQuestion(from, pool, used)
    if (next) return next
    const fresh = chainStart([words.picked, words.learning], pool, used, undefined, false)
    return fresh && chainQuestion(fresh, pool, used)
  }

  const [q, setQ] = useState<Question | null>(() => makeQuestion(0))
  const [n, setN] = useState(0)
  const [correct, setCorrect] = useState(0)
  const [streak, setStreak] = useState(0) // dương: đúng liên tiếp, âm: sai liên tiếp
  const [missed, setMissed] = useState<WordCard[]>([])
  const [picked, setPicked] = useState<{ value: string; ok: boolean } | null>(null)
  const [cat, setCat] = useState<{ line: string; mood: MascotName }>({ line: sassy ? 'Bắt đầu đi, mèo đang xem đó.' : 'Cùng chơi nào!', mood: 'welcome' })
  const [chainNext, setChainNext] = useState<WordCard | null>(null)
  const [stars, setStars] = useState<number | null>(null)

  useEffect(() => {
    if (q) void say(q.kind === 'tone' ? q.word.word : q.from.word, 'zh')
  }, [q]) // eslint-disable-line react-hooks/exhaustive-deps

  const answer = (value: string) => {
    if (!q || picked) return
    const ok = q.kind === 'tone' ? Number(value) === q.tone : value === q.answerId
    const target = q.kind === 'tone' ? q.word : q.options.find((o) => o.id === q.answerId)!
    setPicked({ value, ok })
    const s = ok ? Math.max(streak, 0) + 1 : Math.min(streak, 0) - 1
    setStreak(s)
    if (ok) {
      setCorrect(correct + 1)
      playCorrect()
    } else {
      setMissed([...missed, target])
      playWrong()
    }
    const event: CatEvent = ok ? (s >= 3 ? 'streak' : 'right') : s <= -2 ? 'wrongAgain' : 'wrong'
    setCat({ line: !ok && q.kind === 'tone' && s > -2 ? toneRoast(q.tone, Number(value), sassy) : catLine(event, sassy), mood: MOOD[event] })
    if (q.kind === 'chain') {
      used.add(q.from.word).add(target.word)
      const reply = catReply(target, pool, used)
      if (reply) used.add(reply.word)
      setChainNext(reply)
    }
  }

  const next = () => {
    if (!picked) return
    const following = n + 1 < total ? makeQuestion(n + 1, chainNext) : null
    if (!following) {
      const got = roundStars(correct, n + 1)
      setStars(got)
      setCat({ line: catLine(got ? 'win' : 'lose', sassy), mood: got ? 'celebrate' : 'sad' })
      return
    }
    setN(n + 1)
    setPicked(null)
    if (kind === 'chain') {
      if (chainNext) setCat({ line: `Mèo nối: ${chainNext.word}. Tới lượt bạn!`, mood: 'cool' })
      else setCat({ line: sassy ? 'Mèo bí rồi… lần này thôi đó. Từ mới!' : 'Mèo hết từ để nối rồi, mình bắt đầu từ mới nhé!', mood: 'dizzy' })
    }
    setQ(following)
  }

  useKeys(stars === null, (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      next()
      return
    }
    const i = Number(e.key)
    if (!q || !(i >= 1 && i <= 4)) return
    if (q.kind === 'chain') answer(q.options[i - 1].id)
    else if (q.choices.includes(i as Tone)) answer(String(i))
  })

  if (!q)
    return (
      <EmptyState mascot="search" title="Chưa đủ từ để chơi">
        {kind === 'tone' ? `Cần ít nhất ${MIN_TONES} từ một chữ đã học, như 马, 好, 茶.` : 'Cần một từ đã học có thể nối tiếp, như 学生 → 生日.'}{' '}
        <Link to="/learn/session" className="font-semibold text-brand-700 hover:underline dark:text-brand-300">Học thêm vài từ tiếng Trung</Link> rồi quay lại nhé.
      </EmptyState>
    )

  const toReview = [...new Map(missed.filter(isLearned).map((w) => [w.id, w])).values()]
  return (
    <>
      <div className="mb-4 flex items-end gap-3" aria-live="polite">
        <Mascot key={cat.line} name={cat.mood} motion="hop" className="w-20 shrink-0" />
        <p className="relative mb-3 rounded-2xl border-[1.5px] border-edge bg-white px-4 py-2.5 text-sm font-medium dark:bg-ink-900">{cat.line}</p>
        {stars === null && <span className="mb-3 ml-auto text-sm font-semibold tabular-nums">{n + 1}/{total}</span>}
      </div>
      {stars !== null ? (
        <Card className="flex flex-col items-center gap-3 text-center">
          {stars === 3 && <Confetti />}
          <p className="text-3xl text-sun-500" aria-label={`${stars} sao`}>
            {'★'.repeat(stars)}
            <span className="text-ink-200 dark:text-ink-700">{'★'.repeat(3 - stars)}</span>
          </p>
          <p className="text-lg font-bold">Đúng {correct}/{n + 1} câu</p>
          <div className="flex flex-wrap justify-center gap-2">
            {toReview.length > 0 && (
              <Button variant="secondary" onClick={() => navigate(practiceHref(toReview.map((w) => ({ cardType: 'word' as const, id: w.id }))))}>
                Ôn lại {toReview.length} từ sai
              </Button>
            )}
            <Button onClick={onAgain}>
              <RotateCcw className="size-4" /> Chơi lại
            </Button>
          </div>
        </Card>
      ) : (
        <Card className="flex flex-col items-center gap-4">
          {q.kind === 'tone' ? (
            <ToneView q={q} picked={picked} onPick={answer} onReplay={() => void say(q.word.word, 'zh')} />
          ) : (
            <ChainView q={q} picked={picked} onPick={answer} onReplay={() => void say(q.from.word, 'zh')} />
          )}
          {picked && <Button onClick={next}>{n + 1 < total ? 'Tiếp' : 'Xem kết quả'}</Button>}
        </Card>
      )}
    </>
  )
}

function ToneView({ q, picked, onPick, onReplay }: { q: Extract<Question, { kind: 'tone' }>; picked: { value: string; ok: boolean } | null; onPick: (v: string) => void; onReplay: () => void }) {
  const { say } = useSpeak()
  return (
    <>
      <p className="text-sm text-ink-500">Nghe rồi chọn thanh điệu</p>
      <div className="flex items-center gap-3">
        <Button variant="secondary" onClick={onReplay} className="size-16 rounded-full p-0" aria-label="Nghe lại">
          <Volume2 className="size-7" />
        </Button>
        <Button variant="ghost" className="px-3 py-1.5 text-sm" onClick={() => void say(TONE_DEMO.map((d) => d.char).join('，'), 'zh')}>
          Nghe mẫu mā má mǎ mà
        </Button>
      </div>
      {picked && (
        <p className="text-center">
          <span className="font-zh text-5xl">{q.word.word}</span>
          <span className="block text-lg">{q.word.pinyin}</span>
          <ViReading pinyin={q.word.pinyin} className="block" />
          <span className="block text-sm text-ink-500">{q.word.meaningVi}</span>
        </p>
      )}
      {/* 4 bậc thang: thanh 1 → 4 cao dần */}
      <div className="flex items-end gap-2">
        {q.choices.map((t) => {
          const isAnswer = picked && t === q.tone
          const isWrongPick = picked && !picked.ok && String(t) === picked.value
          return (
            <button
              key={t}
              disabled={!!picked}
              onClick={() => onPick(String(t))}
              className={cx(
                'flex w-20 flex-col items-center justify-end rounded-xl border-[1.5px] border-edge px-1 pb-2 font-bold shadow-[0_3px_0_var(--color-edge)] transition active:translate-y-0.5',
                ['h-22', 'h-24', 'h-26', 'h-28'][t - 1],
                isAnswer ? 'bg-jade-300' : isWrongPick ? 'bg-seal-300' : 'bg-white dark:bg-ink-900',
              )}
            >
              <span className="text-2xl leading-none">{TONE_MARK[t]}</span>
              <span>Thanh {t}</span>
              <span className="text-[0.65rem] leading-tight font-normal text-ink-600">{TONE_TIP[t]}</span>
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
        <ViReading pinyin={q.from.pinyin} className="block" />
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
                {o.pinyin} <ViReading pinyin={o.pinyin} /> · {o.meaningVi}
              </span>
            )}
          </button>
        ))}
      </div>
    </>
  )
}

/** Bài dạy: nghe đủ 4 thanh mẫu. Không chấm điểm, không bị chê. */
function ToneLesson({ onFinish }: { onFinish: () => void }) {
  const { say } = useSpeak()
  const [heard, setHeard] = useState<Set<number>>(new Set())
  const play = (d: (typeof TONE_DEMO)[number]) => {
    void say(d.char, 'zh')
    setHeard((h) => new Set(h).add(d.tone))
  }
  return (
    <Card className="flex flex-col gap-3">
      <p className="text-sm">
        Tiếng Trung có 4 thanh. Cùng âm <b>ma</b> mà đổi thanh là đổi nghĩa. Bấm từng dòng để nghe — nghe đủ 4 thanh là vào chơi.
      </p>
      {TONE_DEMO.map((d) => (
        <button
          key={d.tone}
          onClick={() => play(d)}
          className={cx(
            'flex items-center gap-3 rounded-xl border-[1.5px] border-edge px-3 py-2.5 text-left shadow-[0_3px_0_var(--color-edge)] transition active:translate-y-0.5',
            heard.has(d.tone) ? 'bg-jade-100 dark:bg-jade-500/15' : 'bg-white dark:bg-ink-900',
          )}
        >
          <span className="w-16 shrink-0 text-center font-bold">
            Thanh {d.tone}
            <span className="block text-2xl leading-none">{TONE_MARK[d.tone]}</span>
          </span>
          <span className="font-zh text-3xl">{d.char}</span>
          <span className="min-w-0 flex-1">
            <span className="block font-semibold">
              {d.py} · {d.vi}
            </span>
            <span className="block text-sm text-ink-500">{TONE_TIP[d.tone]}</span>
          </span>
          <Volume2 className="size-5 shrink-0 text-brand-600" />
        </button>
      ))}
      <Button onClick={onFinish} disabled={heard.size < 4} className="self-center">
        {heard.size < 4 ? `Nghe thêm ${4 - heard.size} thanh nữa` : 'Hiểu rồi, chơi thôi!'}
      </Button>
    </Card>
  )
}
