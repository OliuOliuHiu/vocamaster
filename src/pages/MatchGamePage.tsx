import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router'
import { ArrowLeft, RotateCcw, Timer, Trophy } from 'lucide-react'
import { db } from '@/db/db'
import type { Language, WordCard } from '@/db/types'
import { shuffle } from '@/features/study/distractors'
import { meaningOf } from '@/features/study/spec'
import { isLeech } from '@/lib/status'
import { playCorrect, playWrong } from '@/lib/sounds'
import { ChineseText } from '@/components/ChineseText'
import { Button, Card, EmptyState, PageHeader, cx, selectClass } from '@/components/ui'
import { useDefaultLanguage } from '@/hooks/useDefaultLanguage'

const PAIRS = 6
type MatchSource = 'learning' | 'leech' | 'starred' | 'all'
const BEST_KEY = 'vm-match-best'

interface Tile {
  key: string
  wordId: string
  text: string
  side: 'word' | 'meaning'
}

function bestTimes(): Record<string, number> {
  try {
    return JSON.parse(localStorage.getItem(BEST_KEY) ?? '{}')
  } catch {
    return {}
  }
}

export default function MatchGamePage() {
  const fallbackLang = useDefaultLanguage()
  const [pickedLang, setLang] = useState<Language | null>(null)
  const lang = pickedLang ?? fallbackLang
  const [source, setSource] = useState<MatchSource>('learning')
  const [tiles, setTiles] = useState<Tile[] | null>(null)
  const [picked, setPicked] = useState<Tile | null>(null)
  const [matched, setMatched] = useState<Set<string>>(new Set())
  const [wrong, setWrong] = useState<string[]>([])
  const [start, setStart] = useState(0)
  const [elapsed, setElapsed] = useState(0)
  const [mistakes, setMistakes] = useState(0)
  const [topUp, setTopUp] = useState(0)
  const done = !!tiles && matched.size === PAIRS
  const bestKey = `${lang}-${source}`

  const newGame = useCallback(async () => {
    const withMeaning = (await db.words.where('language').equals(lang).toArray()).filter((w) => meaningOf(w))
    const primary = withMeaning.filter((w) => (source === 'all' ? true : source === 'leech' ? isLeech(w) : source === 'starred' ? w.starred : !!w.srs))
    let pick: WordCard[] = shuffle(primary).slice(0, PAIRS)
    // Ít hơn 6 thẻ hay quên / đã ghim: bù bằng từ đang học để vẫn chơi được
    if (pick.length < PAIRS && (source === 'leech' || source === 'starred')) {
      const filler = shuffle(withMeaning.filter((w) => w.srs && !pick.includes(w)))
      pick = [...pick, ...filler.slice(0, PAIRS - pick.length)]
    }
    setTopUp(source !== 'all' && source !== 'learning' ? Math.max(0, pick.length - primary.length) : 0)
    if (pick.length < PAIRS) return setTiles([])
    setTiles(
      shuffle([
        ...pick.map((w) => ({ key: `w-${w.id}`, wordId: w.id, text: w.word, side: 'word' as const })),
        ...pick.map((w) => ({ key: `m-${w.id}`, wordId: w.id, text: meaningOf(w)!.split(';')[0], side: 'meaning' as const })),
      ]),
    )
    setMatched(new Set())
    setPicked(null)
    setMistakes(0)
    setStart(Date.now())
    setElapsed(0)
  }, [lang, source])

  useEffect(() => {
    newGame()
  }, [newGame])
  useEffect(() => {
    if (!tiles?.length || done) return
    const t = setInterval(() => setElapsed(Date.now() - start), 100)
    return () => clearInterval(t)
  }, [tiles, done, start])
  useEffect(() => {
    if (!done) return
    const best = bestTimes()
    if (!best[bestKey] || elapsed < best[bestKey]) {
      best[bestKey] = elapsed
      try {
        localStorage.setItem(BEST_KEY, JSON.stringify(best))
      } catch {
        /* bỏ qua */
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done])

  const tap = (t: Tile) => {
    if (matched.has(t.wordId) || done) return
    if (!picked || picked.side === t.side) return setPicked(t)
    if (picked.wordId === t.wordId) {
      setMatched((m) => new Set(m).add(t.wordId))
      playCorrect()
    } else {
      setWrong([picked.key, t.key])
      setMistakes((n) => n + 1)
      playWrong()
      setTimeout(() => setWrong([]), 500)
    }
    setPicked(null)
  }

  const seconds = (ms: number) => (ms / 1000).toFixed(1)
  const best = bestTimes()[bestKey]

  return (
    <>
      <Link to="/learn" className="mb-4 inline-flex items-center gap-1 text-sm text-ink-500 hover:text-brand-600">
        <ArrowLeft className="size-4" /> Học
      </Link>
      <PageHeader title="Ghép cặp" subtitle="Chạm một từ rồi chạm nghĩa của nó. Ghép hết 6 cặp càng nhanh càng tốt!" />
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <select className={selectClass} value={lang} onChange={(e) => setLang(e.target.value as Language)} aria-label="Ngôn ngữ">
          <option value="en">Tiếng Anh</option>
          <option value="zh">Tiếng Trung</option>
        </select>
        <select className={selectClass} value={source} onChange={(e) => setSource(e.target.value as MatchSource)} aria-label="Nguồn từ">
          <option value="learning">Từ đang học</option>
          <option value="leech">Từ hay quên</option>
          <option value="starred">Từ đã ghim</option>
          <option value="all">Mọi từ trong kho</option>
        </select>
        <span className="ml-auto flex items-center gap-1.5 font-mono text-lg tabular-nums" aria-live="off">
          <Timer className="size-5 text-brand-500" /> {seconds(elapsed)}s
        </span>
      </div>

      {topUp > 0 && tiles && tiles.length > 0 && (
        <p className="mb-3 text-sm text-ink-500">Chưa đủ 6 từ {source === 'leech' ? 'hay quên' : 'đã ghim'}, nên ván này có thêm {topUp} từ đang học.</p>
      )}
      {tiles && tiles.length === 0 && (
        <EmptyState icon={<Trophy className="size-10" />} title="Chưa đủ từ để chơi">
          Cần ít nhất 6 từ có nghĩa. Học thêm vài từ, hoặc chọn “Mọi từ trong kho”.
        </EmptyState>
      )}

      {tiles && tiles.length > 0 && (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {tiles.map((t) => {
            const isMatched = matched.has(t.wordId)
            return (
              <button
                key={t.key}
                onClick={() => tap(t)}
                disabled={isMatched}
                className={cx(
                  'min-h-16 rounded-2xl border-2 px-3 py-2 text-center transition',
                  isMatched && 'scale-95 border-emerald-300 bg-emerald-50 opacity-50 dark:border-emerald-500/40 dark:bg-emerald-500/10',
                  !isMatched && picked?.key === t.key && 'border-brand-500 bg-brand-50 dark:bg-brand-500/15',
                  !isMatched && wrong.includes(t.key) && 'animate-pulse border-rose-500 bg-rose-50 dark:bg-rose-500/10',
                  !isMatched && picked?.key !== t.key && !wrong.includes(t.key) && 'border-ink-200 bg-white hover:border-brand-300 dark:border-ink-700 dark:bg-ink-900',
                  t.side === 'word' ? 'text-lg font-semibold' : 'text-sm',
                )}
              >
                {t.side === 'word' && lang === 'zh' ? <ChineseText text={t.text} ruby={false} /> : t.text}
              </button>
            )
          })}
        </div>
      )}

      {done && (
        <Card className="mt-5 flex flex-col items-center gap-2 text-center">
          <Trophy className="size-10 text-amber-500" />
          <p className="text-xl font-bold">Xong trong {seconds(elapsed)} giây!</p>
          <p className="text-sm text-ink-500">
            Sai {mistakes} lần · Kỷ lục: {best ? `${seconds(best)}s` : '—'} {best === elapsed && '🎉 Kỷ lục mới!'}
          </p>
          <Button onClick={newGame}>
            <RotateCcw className="size-4" /> Chơi lại
          </Button>
        </Card>
      )}
    </>
  )
}
