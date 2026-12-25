import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router'
import { ArrowLeft, Check, Lightbulb, PenLine, RotateCcw, Volume2, X } from 'lucide-react'
import { db } from '@/db/db'
import type { WordCard } from '@/db/types'
import { ROUND_SIZE, exampleFor, pickWritingRound, writableWords, type WritingItem } from '@/features/games/writing'
import { WritingQuiz } from '@/features/chinese/HanziWriterViews'
import { isLeech } from '@/lib/status'
import { playCorrect, playWrong } from '@/lib/sounds'
import { useSpeak } from '@/hooks/useSpeak'
import { useKeys } from '@/hooks/useKeys'
import { HanziGrid } from '@/components/Notebook'
import { Button, Card, EmptyState, PageHeader, cx, selectClass } from '@/components/ui'

type Source = 'today' | 'learning' | 'leech' | 'starred'
const ADVANCED_KEY = 'vm-writing-advanced'

interface Result {
  item: WritingItem
  ok: boolean
  mistakes: number
}

async function loadPool(source: Source): Promise<WordCard[]> {
  const words = await db.words.where('language').equals('zh').toArray()
  if (source === 'today') {
    const start = new Date()
    start.setHours(0, 0, 0, 0)
    const logs = await db.reviews.where('at').aboveOrEqual(start).toArray()
    const ids = new Set(logs.filter((l) => l.cardType === 'word').map((l) => l.cardId))
    return words.filter((w) => ids.has(w.id))
  }
  return words.filter((w) => (source === 'leech' ? isLeech(w) : source === 'starred' ? !!w.starred : !!w.srs))
}

export default function WritingPage() {
  const { say } = useSpeak()
  const [source, setSource] = useState<Source | null>(null)
  const [advanced, setAdvanced] = useState(() => localStorage.getItem(ADVANCED_KEY) === '1')
  const [round, setRound] = useState<WritingItem[] | null>(null)
  const [idx, setIdx] = useState(0)
  const [results, setResults] = useState<Result[]>([])
  const [hint, setHint] = useState(false)
  // Viết lại từ vừa viết xong: chỉ để luyện thêm, kết quả của lượt giữ theo lần viết đầu
  const [rewriting, setRewriting] = useState(false)
  const [rewritten, setRewritten] = useState<Result | null>(null)
  const [pool, setPool] = useState<WordCard[] | null>(null)
  const [picked, setPicked] = useState<Set<string>>(new Set())

  // Mặc định: từ học hôm nay nếu có, không thì từ đang học
  useEffect(() => {
    if (source) return
    loadPool('today').then((p) => setSource(writableWords(p).length ? 'today' : 'learning'))
  }, [source])

  useEffect(() => {
    if (!source) return
    loadPool(source).then((p) => {
      setPool(writableWords(p))
      setPicked(new Set())
    })
  }, [source])

  const start = (items: WritingItem[]) => {
    setRound(items)
    setIdx(0)
    setResults([])
    setHint(false)
    setRewriting(false)
    setRewritten(null)
  }
  // Có từ đã chọn thì luyện đúng các từ đó, không thì bốc ngẫu nhiên 10 từ
  const newGame = useCallback(
    (only?: Set<string>) => {
      if (!pool) return
      const words = only?.size ? pool.filter((w) => only.has(w.id)) : pool
      start(pickWritingRound(words, advanced, Math.random, only?.size || ROUND_SIZE))
    },
    [pool, advanced],
  )

  useEffect(() => {
    newGame()
  }, [newGame])

  const toggle = (id: string) =>
    setPicked((s) => {
      const n = new Set(s)
      if (!n.delete(id)) n.add(id)
      return n
    })

  const item = round?.[idx]
  const done = results.length > idx && !rewriting // đã viết xong mục hiện tại
  const shown = rewritten ?? results[idx]
  const finished = !!round?.length && idx >= round.length
  const pinyin = item && (item.sentence ? exampleFor(item.word)?.pinyin : item.word.pinyin)

  const next = () => {
    setIdx((i) => i + 1)
    setHint(false)
    setRewritten(null)
  }
  useKeys(done && !finished, (e) => {
    // Đang chọn một nút thì Enter bấm nút đó
    if (e.key === 'Enter' && !(e.target instanceof HTMLButtonElement)) next()
  })

  const missed = results.filter((r) => !r.ok)

  return (
    <>
      <Link to="/learn" className="mb-4 inline-flex items-center gap-1 text-sm text-ink-500 hover:text-brand-600">
        <ArrowLeft className="size-4" /> Học
      </Link>
      <PageHeader title="Luyện viết chữ Hán" subtitle="Nhìn nghĩa tiếng Việt, tự viết lại chữ Hán bằng tay — không nhìn mẫu." />
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <select className={selectClass} value={source ?? ''} onChange={(e) => setSource(e.target.value as Source)} aria-label="Nguồn từ">
          <option value="today">Từ học hôm nay</option>
          <option value="learning">Từ đang học</option>
          <option value="leech">Từ hay quên</option>
          <option value="starred">Từ đã ghim</option>
        </select>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={advanced}
            onChange={(e) => {
              setAdvanced(e.target.checked)
              localStorage.setItem(ADVANCED_KEY, e.target.checked ? '1' : '0')
            }}
          />
          Nâng cao: viết cả câu ví dụ
        </label>
        {round && round.length > 0 && !finished && (
          <span className="ml-auto text-sm font-semibold tabular-nums">
            {idx + 1}/{round.length} · đúng {results.filter((r) => r.ok).length}
          </span>
        )}
      </div>

      {pool && pool.length > 0 && (
        <details className="mb-4 rounded-xl border border-ink-200 p-3 dark:border-ink-800">
          <summary className="cursor-pointer text-sm font-semibold">
            Chọn từ để luyện {picked.size > 0 && `· đã chọn ${picked.size}/${pool.length}`}
          </summary>
          <div className="mt-3 flex max-h-60 flex-wrap gap-2 overflow-y-auto">
            {pool.map((w) => (
              <button
                key={w.id}
                type="button"
                aria-pressed={picked.has(w.id)}
                onClick={() => toggle(w.id)}
                className={cx(
                  'rounded-lg border px-2.5 py-1 font-zh text-lg',
                  picked.has(w.id)
                    ? 'border-brand-600 bg-brand-600 text-white'
                    : 'border-ink-200 hover:border-brand-400 dark:border-ink-700',
                )}
              >
                {w.word}
              </button>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button className="px-3 py-1.5 text-sm" disabled={!picked.size} onClick={() => newGame(picked)}>
              Luyện {picked.size || ''} từ đã chọn
            </Button>
            <Button variant="ghost" className="px-3 py-1.5 text-sm" onClick={() => setPicked(new Set(pool.map((w) => w.id)))}>
              Chọn tất cả
            </Button>
            {picked.size > 0 && (
              <Button variant="ghost" className="px-3 py-1.5 text-sm" onClick={() => setPicked(new Set())}>
                Bỏ chọn
              </Button>
            )}
          </div>
        </details>
      )}

      {round && round.length === 0 && (
        <EmptyState mascot="sad" title="Chưa có từ tiếng Trung để luyện">
          Học thêm vài từ tiếng Trung, hoặc chọn nguồn “Từ đang học”.
        </EmptyState>
      )}

      {item && !finished && (
        <div className="flex flex-col items-center gap-4">
          <Card className="w-full text-center">
            <p className="text-xs font-semibold tracking-[0.14em] text-brand-600 uppercase dark:text-brand-400">
              {item.sentence ? 'Viết lại cả câu' : 'Viết từ có nghĩa'}
            </p>
            <p className="mt-1 text-xl font-semibold">{item.prompt}</p>
            {(hint || done) && pinyin && <p className="mt-2 text-ink-600">{pinyin}</p>}
            <div className="mt-3 flex justify-center gap-2 text-sm">
              {!hint && !done && pinyin && (
                <Button variant="ghost" className="px-3 py-1.5 text-sm" onClick={() => setHint(true)}>
                  <Lightbulb className="size-4" /> Gợi ý pinyin
                </Button>
              )}
              <Button variant="ghost" className="px-3 py-1.5 text-sm" onClick={() => void say(item.target, 'zh')}>
                <Volume2 className="size-4" /> Nghe
              </Button>
            </div>
          </Card>
          {!done ? (
            <WritingQuiz
              key={`${idx}-${item.target}`}
              word={item.target}
              canRestart
              onDone={(r) => {
                // Như bài write-hanzi: sai trung bình ≤ 2 nét mỗi chữ vẫn tính là nhớ
                const ok = r.mistakes <= r.chars * 2
                if (ok) playCorrect()
                else playWrong()
                const result = { item, ok, mistakes: r.mistakes }
                if (rewriting) {
                  setRewritten(result)
                  setRewriting(false)
                } else setResults((rs) => [...rs, result])
              }}
            />
          ) : (
            <Card className="flex w-full flex-col items-center gap-2 text-center">
              <p className={cx('text-lg font-bold', shown.ok ? 'text-emerald-600' : 'text-rose-600')}>
                {shown.ok ? 'Nhớ rồi!' : 'Cần luyện thêm'} · sai {shown.mistakes} nét
              </p>
              <HanziGrid text={item.target} className="text-5xl" />
              {rewritten && <p className="text-sm text-ink-500">Lần viết lại chỉ để luyện, kết quả vẫn tính theo lần đầu.</p>}
              <div className="flex flex-wrap justify-center gap-2">
                <Button
                  variant="secondary"
                  onClick={() => {
                    setHint(false)
                    setRewriting(true)
                  }}
                >
                  <RotateCcw className="size-4" /> Viết lại từ này
                </Button>
                <Button onClick={next}>{idx + 1 < round!.length ? 'Tiếp' : 'Xem kết quả'}</Button>
              </div>
            </Card>
          )}
        </div>
      )}

      {finished && (
        <Card className="mt-2 flex flex-col items-center gap-3 text-center">
          <PenLine className="size-10 text-brand-600" />
          <p className="text-2xl font-bold">
            Đúng {results.length - missed.length}/{results.length}
          </p>
          <ul className="w-full max-w-sm text-left text-sm">
            {results.map((r) => (
              <li key={r.item.word.id} className="flex items-center gap-2 border-b border-ink-100 py-1.5 last:border-0 dark:border-ink-800">
                {r.ok ? <Check className="size-4 shrink-0 text-emerald-500" /> : <X className="size-4 shrink-0 text-rose-500" />}
                <span className="font-zh font-semibold">{r.item.target}</span>
                <span className="truncate text-ink-500">{r.item.prompt}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap justify-center gap-2">
            {missed.length > 0 && (
              <Button variant="secondary" onClick={() => start(missed.map((r) => r.item))}>
                Luyện lại {missed.length} từ viết sai
              </Button>
            )}
            <Button onClick={() => newGame(picked)}>Lượt mới</Button>
          </div>
        </Card>
      )}
    </>
  )
}
