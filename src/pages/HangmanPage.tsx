import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'
import { ArrowLeft, Cat, Check, Lightbulb, RotateCcw, Trophy, Volume2, X } from 'lucide-react'
import { db } from '@/db/db'
import type { WordCard } from '@/db/types'
import { meaningOf } from '@/features/study/spec'
import { practiceHref } from '@/features/study/items'
import { HINT_COST, MAX_LIVES, comboMultiplier, guessLetter, guessWord, masked, newWordState, pickRound, takeHint, wordScore, type Hint, type WordState } from '@/features/games/hangman'
import { isLeech } from '@/lib/status'
import { posLabel } from '@/lib/pos'
import { playCorrect, playWrong } from '@/lib/sounds'
import { useSettings } from '@/lib/settings'
import { useSpeak } from '@/hooks/useSpeak'
import { useKeys } from '@/hooks/useKeys'
import { Confetti } from '@/components/Confetti'
import { Button, Card, EmptyState, PageHeader, cx, inputClass, selectClass } from '@/components/ui'

type Source = 'today' | 'learning' | 'leech' | 'starred'
const SOURCES: Source[] = ['today', 'learning', 'leech', 'starred']
const BEST_KEY = 'vm-hangman-best'
const ROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm']

interface Result {
  word: WordCard
  won: boolean
  points: number
}

async function loadPool(source: Source): Promise<WordCard[]> {
  const words = await db.words.where('language').equals('en').toArray()
  if (source === 'today') {
    const start = new Date()
    start.setHours(0, 0, 0, 0)
    const logs = await db.reviews.where('at').aboveOrEqual(start).toArray()
    const ids = new Set(logs.filter((l) => l.cardType === 'word').map((l) => l.cardId))
    return words.filter((w) => ids.has(w.id))
  }
  return words.filter((w) => (source === 'leech' ? isLeech(w) : source === 'starred' ? !!w.starred : !!w.srs))
}

function readBest(): Record<string, number> {
  try {
    return JSON.parse(localStorage.getItem(BEST_KEY) ?? '{}')
  } catch {
    return {}
  }
}

const firstMeaning = (w: WordCard) => (meaningOf(w) ?? '').split(';')[0].trim()
const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

export default function HangmanPage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const settings = useSettings()
  const { say } = useSpeak()
  const param = params.get('source') as Source | null
  const [source, setSource] = useState<Source | null>(param && SOURCES.includes(param) ? param : null)
  const [round, setRound] = useState<WordCard[] | null>(null)
  const [idx, setIdx] = useState(0)
  const [ws, setWs] = useState<WordState | null>(null)
  const [total, setTotal] = useState(0)
  const [streak, setStreak] = useState(0)
  const [results, setResults] = useState<Result[]>([])
  const [guess, setGuess] = useState('')
  const [newBest, setNewBest] = useState(false)

  // Mặc định: từ học hôm nay nếu đủ chơi, không thì từ đang học
  useEffect(() => {
    if (source) return
    loadPool('today').then((p) => setSource(pickRound(p).length ? 'today' : 'learning'))
  }, [source])

  const newGame = useCallback(async () => {
    if (!source) return
    const r = pickRound(await loadPool(source))
    // Link "chơi với từ vừa học" khi hôm nay chưa đủ 3 từ: chuyển sang từ đang học thay vì trang trống
    if (!r.length && source === 'today') return setSource('learning')
    setRound(r)
    setIdx(0)
    setWs(r.length ? newWordState(r[0].word) : null)
    setTotal(0)
    setStreak(0)
    setResults([])
    setGuess('')
    setNewBest(false)
  }, [source])

  useEffect(() => {
    void newGame()
  }, [newGame])

  const word = round?.[idx]
  const finished = !!round?.length && results.length === round.length && !ws

  const apply = (next: WordState) => {
    if (!ws || !word || next === ws) return
    setWs(next)
    if (next.status === 'playing') {
      if (next.lives < ws.lives) playWrong()
      return
    }
    const won = next.status === 'won'
    const s = won ? streak + 1 : 0
    const points = won ? Math.round(wordScore(next) * comboMultiplier(s)) : 0
    setStreak(s)
    setTotal((t) => t + points)
    setResults((r) => [...r, { word, won, points }])
    if (won) playCorrect()
    else playWrong()
    void say(word.word, 'en')
  }

  const nextWord = () => {
    if (!round || !ws || ws.status === 'playing') return
    const i = idx + 1
    setIdx(i)
    setGuess('')
    setWs(i < round.length ? newWordState(round[i].word) : null)
  }

  const hint = (h: Hint) => {
    if (!ws || !word) return
    if (h === 'audio') void say(word.word, 'en')
    setWs(takeHint(ws, h))
  }

  useKeys(ws?.status === 'playing', (e) => {
    if (ws && /^[a-z]$/i.test(e.key)) apply(guessLetter(ws, e.key))
  })
  useKeys(!!ws && ws.status !== 'playing', (e) => {
    if (e.key === 'Enter') nextWord()
  })

  useEffect(() => {
    if (!finished || !source) return
    const best = readBest()
    if (total > (best[source] ?? 0)) {
      setNewBest(true)
      try {
        localStorage.setItem(BEST_KEY, JSON.stringify({ ...best, [source]: total }))
      } catch {
        /* bỏ qua: không lưu được kỷ lục thì vẫn chơi được */
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished])

  const missed = results.filter((r) => !r.won)
  const multiplier = comboMultiplier(streak + 1)
  const example = word?.examples[0]?.text

  return (
    <>
      <Link to="/learn" className="mb-4 inline-flex items-center gap-1 text-sm text-ink-500 hover:text-brand-600">
        <ArrowLeft className="size-4" /> Học
      </Link>
      <PageHeader title="Mèo leo thang" subtitle="Nhìn nghĩa, đánh vần từ tiếng Anh. Mỗi chữ sai là một bậc thang gãy, cứu mèo lên tới con cá nhé!" />
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <select className={selectClass} value={source ?? ''} onChange={(e) => {
            setSource(e.target.value as Source)
            e.currentTarget.blur() // ô chọn giữ focus thì gõ chữ sẽ nhảy nguồn và mất màn đang chơi
          }} aria-label="Nguồn từ">
          <option value="today">Từ học hôm nay</option>
          <option value="learning">Từ đang học</option>
          <option value="leech">Từ hay quên</option>
          <option value="starred">Từ đã ghim</option>
        </select>
        {round && round.length > 0 && !finished && (
          <span className="ml-auto flex items-center gap-2 text-sm font-semibold tabular-nums">
            Từ {Math.min(idx + 1, round.length)}/{round.length} · {total} điểm
            {multiplier > 1 && <span className="rounded-full bg-sun-300 px-2 py-0.5 text-ink-950">Combo ×{multiplier}</span>}
          </span>
        )}
      </div>

      {round && round.length === 0 && (
        <EmptyState icon={<Cat className="size-10" />} title="Chưa đủ từ để chơi">
          Cần ít nhất 3 từ tiếng Anh đã học. Học thêm vài từ, hoặc chọn nguồn “Từ đang học”.
        </EmptyState>
      )}

      {word && ws && (
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <Card className="flex-1 text-center">
              <p className="text-xl font-semibold">
                {settings.showEmoji && word.emoji && <span className="mr-2">{word.emoji}</span>}
                {firstMeaning(word)}
              </p>
              {word.pos.length > 0 && <p className="mt-1 text-sm text-ink-500 italic">{posLabel(word.pos, 'en')}</p>}
              {ws.hints.includes('ipa') && word.ipa && <p className="mt-2 font-mono text-ink-600">/{word.ipa.replace(/^\/|\/$/g, '')}/</p>}
              {ws.hints.includes('example') && example && (
                <p className="mt-2 text-ink-600">“{example.replace(new RegExp(escapeRe(word.word), 'gi'), '____')}”</p>
              )}
            </Card>
            <CatLadder lives={ws.lives} status={ws.status} />
          </div>

            <div className="flex justify-center gap-1" aria-label="Từ cần đoán">
              {masked(ws).map((c, i) =>
                /[a-z]/i.test(word.word[i]) ? (
                  <span
                    key={i}
                    className={cx(
                      'grid h-10 max-w-10 min-w-0 flex-1 place-items-center rounded-lg border-b-4 text-xl font-bold uppercase sm:text-2xl',
                      ws.status === 'lost' && !c ? 'border-rose-400 text-rose-500' : 'border-ink-300 dark:border-ink-600',
                    )}
                  >
                    {c || (ws.status !== 'playing' ? word.word[i] : '')}
                  </span>
                ) : (
                  <span key={i} className="w-3 shrink-0 self-end text-center text-xl font-bold">
                    {c === ' ' ? '' : c}
                  </span>
                ),
              )}
            </div>

            {ws.status === 'playing' ? (
              <>
                <div className="flex flex-col gap-1.5" aria-label="Bàn phím">
                  {ROWS.map((row) => (
                    <div key={row} className="flex justify-center gap-1">
                      {[...row].map((l) => {
                        const used = ws.guessed.includes(l)
                        const hit = used && word.word.toLowerCase().includes(l)
                        return (
                          <button
                            key={l}
                            onClick={() => apply(guessLetter(ws, l))}
                            disabled={used}
                            className={cx(
                              'h-11 min-w-0 flex-1 rounded-lg text-lg font-semibold uppercase transition sm:max-w-11',
                              !used && 'bg-white shadow-[0_2px_0_var(--color-edge)] ring-1 ring-ink-200 active:translate-y-0.5 dark:bg-ink-900 dark:ring-ink-700',
                              hit && 'bg-emerald-500 text-white',
                              used && !hit && 'bg-ink-100 text-ink-400 dark:bg-ink-800',
                            )}
                          >
                            {l}
                          </button>
                        )
                      })}
                    </div>
                  ))}
                </div>
                <form
                  className="flex gap-2"
                  onSubmit={(e) => {
                    e.preventDefault()
                    apply(guessWord(ws, guess))
                    setGuess('')
                  }}
                >
                  <input className={cx(inputClass, 'flex-1')} value={guess} onChange={(e) => setGuess(e.target.value)} placeholder="Đoán cả từ (sai mất 2 mạng)" aria-label="Đoán cả từ" autoComplete="off" autoCapitalize="off" spellCheck={false} />
                  <Button type="submit" disabled={!guess.trim()}>Đoán</Button>
                </form>
                <div className="flex flex-wrap justify-center gap-2 text-sm">
                  <HintButton used={ws.hints.includes('audio')} onClick={() => hint('audio')} icon={<Volume2 className="size-4" />} label="Nghe" cost={HINT_COST.audio} />
                  {word.ipa && <HintButton used={ws.hints.includes('ipa')} onClick={() => hint('ipa')} icon={<Lightbulb className="size-4" />} label="IPA" cost={HINT_COST.ipa} />}
                  {example && <HintButton used={ws.hints.includes('example')} onClick={() => hint('example')} icon={<Lightbulb className="size-4" />} label="Câu ví dụ" cost={HINT_COST.example} />}
                </div>
              </>
            ) : (
              <Card className="flex flex-col items-center gap-2 text-center">
                <p className={cx('text-lg font-bold', ws.status === 'won' ? 'text-emerald-600' : 'text-rose-600')}>
                  {ws.status === 'won' ? `Cứu được mèo! +${results.at(-1)?.points ?? 0} điểm` : 'Thang gãy hết rồi…'}
                </p>
                <p className="text-2xl font-bold">{word.word}</p>
                {example && <p className="text-ink-600">“{example}”</p>}
                <Button onClick={nextWord}>{idx + 1 < (round?.length ?? 0) ? 'Từ tiếp' : 'Xem kết quả'}</Button>
              </Card>
            )}
        </div>
      )}

      {finished && (
        <Card className="mt-2 flex flex-col items-center gap-3 text-center">
          {newBest && <Confetti />}
          <Trophy className="size-10 text-amber-500" />
          <p className="text-2xl font-bold">{total} điểm</p>
          <p className="text-sm text-ink-500">
            Đúng {results.length - missed.length}/{results.length} · Kỷ lục: {readBest()[source ?? ''] ?? total} {newBest && '🎉 Kỷ lục mới!'}
          </p>
          <ul className="w-full max-w-sm text-left text-sm">
            {results.map((r) => (
              <li key={r.word.id} className="flex items-center gap-2 border-b border-ink-100 py-1.5 last:border-0 dark:border-ink-800">
                {r.won ? <Check className="size-4 shrink-0 text-emerald-500" /> : <X className="size-4 shrink-0 text-rose-500" />}
                <span className="font-semibold">{r.word.word}</span>
                <span className="truncate text-ink-500">{firstMeaning(r.word)}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap justify-center gap-2">
            {missed.length > 0 && (
              <Button variant="secondary" onClick={() => navigate(practiceHref(missed.map((r) => ({ cardType: 'word' as const, id: r.word.id }))))}>
                Ôn lại {missed.length} từ đoán sai
              </Button>
            )}
            <Button onClick={() => void newGame()}>
              <RotateCcw className="size-4" /> Chơi màn mới
            </Button>
          </div>
        </Card>
      )}
    </>
  )
}

function HintButton({ used, onClick, icon, label, cost }: { used: boolean; onClick: () => void; icon: React.ReactNode; label: string; cost: number }) {
  return (
    <button
      onClick={onClick}
      disabled={used}
      className="flex items-center gap-1 rounded-full px-3 py-1.5 font-medium ring-1 ring-ink-200 hover:bg-ink-50 disabled:opacity-50 dark:ring-ink-700 dark:hover:bg-ink-800"
    >
      {icon} {label} <span className="text-ink-400">−{cost}</span>
    </button>
  )
}

/** Mèo đứng trên bậc cao nhất còn nguyên; mỗi lần sai, bậc trên cùng gãy và mèo tụt xuống. */
function CatLadder({ lives, status }: { lives: number; status: WordState['status'] }) {
  const rungY = (i: number) => 180 - i * 26
  const catY = status === 'won' ? 18 : lives > 0 ? rungY(lives - 1) - 14 : 196
  return (
    <svg viewBox="0 0 120 210" className="h-36 w-auto shrink-0 sm:h-44" role="img" aria-label={`Còn ${lives}/${MAX_LIVES} bậc thang`}>
      <text x="60" y="22" textAnchor="middle" fontSize="22">🐟</text>
      <line x1="35" y1="30" x2="35" y2="200" stroke="currentColor" strokeWidth="4" className="text-ink-400" />
      <line x1="85" y1="30" x2="85" y2="200" stroke="currentColor" strokeWidth="4" className="text-ink-400" />
      {Array.from({ length: MAX_LIVES }, (_, i) => {
        const broken = i >= lives && status !== 'won'
        return (
          <line
            key={i}
            x1="35" x2="85" y1={rungY(i)} y2={rungY(i)}
            stroke="currentColor" strokeWidth="5" strokeLinecap="round"
            className={cx('origin-center transition-all duration-500 motion-reduce:transition-none', broken ? 'text-rose-400 opacity-20' : 'text-amber-600')}
            style={broken ? { transform: 'translateY(8px) rotate(12deg)', transformBox: 'fill-box' } : undefined}
          />
        )
      })}
      <g className="transition-transform duration-500 motion-reduce:transition-none" style={{ transform: `translateY(${catY}px)` }}>
        <text x="60" y="0" textAnchor="middle" fontSize="26">{status === 'won' ? '😻' : lives === 0 ? '🙀' : '🐱'}</text>
      </g>
    </svg>
  )
}
