import { useEffect, useRef, useState } from 'react'
import { Eraser, Lightbulb, Play } from 'lucide-react'
import type HanziWriterType from 'hanzi-writer'
import { Button, cx } from '@/components/ui'

type WriterCtor = typeof HanziWriterType
let writerModule: Promise<WriterCtor> | undefined
const loadWriter = () => (writerModule ??= import('hanzi-writer').then((m) => m.default))

const OFFLINE_MSG = 'Không tải được dữ liệu nét chữ (lần đầu cần mạng). Hãy kết nối mạng rồi thử lại.'

/** Dữ liệu nét chữ: tải từ CDN của hanzi-writer-data, báo lỗi tiếng Việt khi mất mạng. */
function charDataLoader(onError: (msg: string) => void) {
  return (char: string, onLoad: (data: unknown) => void, onFail: (e?: unknown) => void) => {
    fetch(`https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0/${encodeURIComponent(char)}.json`)
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status))
        return r.json()
      })
      .then(onLoad)
      .catch((e) => {
        onError(navigator.onLine ? `Chưa có dữ liệu nét cho chữ “${char}”.` : OFFLINE_MSG)
        onFail(e)
      })
  }
}

const strokeColors = () => {
  const dark = document.documentElement.classList.contains('dark')
  return {
    strokeColor: dark ? '#e2e8f0' : '#0f172a',
    radicalColor: '#6366f1',
    outlineColor: dark ? '#334155' : '#e2e8f0',
    drawingColor: '#6366f1',
    highlightColor: '#f59e0b',
  }
}

/** Hoạt hình thứ tự nét cho từng chữ của một từ. */
export function StrokeOrder({ word, size = 120 }: { word: string; size?: number }) {
  const chars = [...word].filter((c) => /\p{Script=Han}/u.test(c))
  const refs = useRef<(HTMLDivElement | null)[]>([])
  const writers = useRef<HanziWriterType[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let alive = true
    loadWriter().then((HanziWriter) => {
      if (!alive) return
      writers.current = chars.map((c, i) =>
        HanziWriter.create(refs.current[i]!, c, {
          width: size,
          height: size,
          padding: 6,
          showOutline: true,
          strokeAnimationSpeed: 1.2,
          delayBetweenStrokes: 180,
          charDataLoader: charDataLoader(setError) as never,
          ...strokeColors(),
        }),
      )
    })
    return () => {
      alive = false
      refs.current.forEach((el) => el && (el.innerHTML = ''))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [word, size])

  const play = async () => {
    for (const w of writers.current) await new Promise<void>((done) => w.animateCharacter({ onComplete: () => done() }))
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex flex-wrap justify-center gap-2">
        {chars.map((c, i) => (
          <div
            key={c + i}
            ref={(el) => {
              refs.current[i] = el
            }}
            className="rounded-2xl bg-white ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700"
            style={{ width: size, height: size }}
            aria-label={`Thứ tự nét chữ ${c}`}
          />
        ))}
      </div>
      <Button variant="secondary" onClick={play} className="px-3 py-1.5 text-sm">
        <Play className="size-4" /> Xem thứ tự nét
      </Button>
      {error && <p className="text-sm text-amber-700 dark:text-amber-300">{error}</p>}
    </div>
  )
}

export interface WritingResult {
  mistakes: number
  chars: number
  hintsUsed: boolean
}

/**
 * Luyện viết: viết lần lượt từng chữ bằng tay/chuột. Sai 3 lần một nét thì hiện gợi ý nét đó.
 * `guide` = hiện chữ mờ để tô theo (chế độ tập), ngược lại viết từ trí nhớ.
 */
export function WritingQuiz({
  word,
  guide = false,
  size = 220,
  onDone,
}: {
  word: string
  guide?: boolean
  size?: number
  onDone: (r: WritingResult) => void
}) {
  const chars = [...word].filter((c) => /\p{Script=Han}/u.test(c))
  const ref = useRef<HTMLDivElement>(null)
  const writer = useRef<HanziWriterType | null>(null)
  const [index, setIndex] = useState(0)
  const [attempt, setAttempt] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const totals = useRef({ mistakes: 0, hints: false })

  useEffect(() => {
    let alive = true
    totals.current = { mistakes: 0, hints: false }
    setIndex(0)
    return () => {
      alive = false
      void alive
    }
  }, [word])

  useEffect(() => {
    let alive = true
    const el = ref.current
    if (!el || index >= chars.length) return
    el.innerHTML = ''
    loadWriter().then((HanziWriter) => {
      if (!alive) return
      const w = HanziWriter.create(el, chars[index], {
        width: size,
        height: size,
        padding: 10,
        showCharacter: false,
        showOutline: guide,
        showHintAfterMisses: 3,
        highlightOnComplete: true,
        drawingWidth: 18,
        charDataLoader: charDataLoader(setError) as never,
        ...strokeColors(),
      })
      writer.current = w
      w.quiz({
        onMistake: (s: { mistakesOnStroke: number }) => {
          if (s.mistakesOnStroke >= 3) totals.current.hints = true
        },
        onComplete: (summary: { totalMistakes: number }) => {
          totals.current.mistakes += summary.totalMistakes
          setTimeout(() => {
            if (index + 1 < chars.length) setIndex(index + 1)
            else onDone({ mistakes: totals.current.mistakes, chars: chars.length, hintsUsed: totals.current.hints })
          }, 600)
        },
      })
    })
    return () => {
      alive = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, word, guide, attempt])

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex gap-1.5" aria-label="Tiến độ viết">
        {chars.map((c, i) => (
          <span key={i} className={cx('grid size-8 place-items-center rounded-lg font-zh', i < index ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20' : i === index ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20' : 'bg-slate-100 text-slate-400 dark:bg-slate-800')}>
            {i < index ? c : '?'}
          </span>
        ))}
      </div>
      <div
        ref={ref}
        className="touch-none rounded-3xl bg-white ring-2 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700"
        style={{ width: size, height: size, backgroundImage: 'linear-gradient(to right, transparent 49.5%, rgba(148,163,184,.25) 50%, transparent 50.5%), linear-gradient(to bottom, transparent 49.5%, rgba(148,163,184,.25) 50%, transparent 50.5%)' }}
        aria-label={`Ô viết chữ thứ ${index + 1}`}
      />
      <div className="flex gap-2">
        <Button
          variant="ghost"
          className="px-3 py-1.5 text-sm"
          onClick={() => {
            totals.current.hints = true
            writer.current?.showOutline()
          }}
        >
          <Lightbulb className="size-4" /> Gợi ý
        </Button>
        <Button variant="ghost" className="px-3 py-1.5 text-sm" onClick={() => setAttempt((a) => a + 1)}>
          <Eraser className="size-4" /> Viết lại
        </Button>
      </div>
      <p className="text-xs text-slate-500">Viết từng nét theo đúng thứ tự bằng ngón tay hoặc chuột.</p>
      {error && <p className="text-sm text-amber-700 dark:text-amber-300">{error}</p>}
    </div>
  )
}
