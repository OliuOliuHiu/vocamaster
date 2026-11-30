import { useEffect, useState } from 'react'
import { Loader2 } from 'lucide-react'
import { db } from '@/db/db'
import type { WordCard } from '@/db/types'
import { chooseDistractors, shuffle } from '@/features/study/distractors'
import { meaningOf } from '@/features/study/spec'
import { knownBands, pickPlacementQuestions, wordsInBands } from './placement'
import { ChineseText } from '@/components/ChineseText'
import { Card, ProgressBar } from '@/components/ui'

interface Question {
  band: number
  word: WordCard
  options: string[]
  answer: number
}

export interface PlacementOutcome {
  correct: number
  total: number
  /** Số nhóm tần suất (trên 6) đã nắm chắc */
  passedBands: number
  /** Từ nên đánh dấu "đã biết" (chưa học, chưa đánh dấu) */
  toMark: WordCard[]
}

export const PLACEMENT_BANDS = 6

/** Đánh dấu "đã biết" cho các từ, trả về số từ đã đánh dấu. */
export async function applyPlacement(words: WordCard[]) {
  const now = new Date()
  await db.words.bulkUpdate(words.map((w) => ({ key: w.id, changes: { knownAt: now } })))
  return words.length
}

/** 30 câu chọn nghĩa, rải đều theo tần suất của một bộ từ. Gọi onFinish khi làm xong. */
export function PlacementQuiz({ deckId, onFinish }: { deckId: string; onFinish: (o: PlacementOutcome) => void }) {
  const [questions, setQuestions] = useState<Question[] | null>(null)
  const [pool, setPool] = useState<WordCard[]>([])
  const [answers, setAnswers] = useState<{ band: number; correct: boolean; skipped?: boolean }[]>([])
  const i = answers.length

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      const words = (await db.words.where('deckId').equals(deckId).toArray()).filter((w) => meaningOf(w))
      const all = await db.words.where('language').equals(words[0]?.language ?? 'en').toArray()
      const qs = pickPlacementQuestions(words).map(({ band, word }) => {
        const wrong = chooseDistractors(word, all, 3, (x) => meaningOf(x))
        const options = shuffle([meaningOf(word)!, ...wrong.map((w) => meaningOf(w)!)])
        return { band, word, options, answer: options.indexOf(meaningOf(word)!) }
      })
      if (!cancelled) {
        setPool(words)
        setQuestions(qs)
        setAnswers([])
      }
    })()
    return () => {
      cancelled = true
    }
  }, [deckId])

  const answer = (correct: boolean, skipped = false) => {
    if (!questions) return
    const next = [...answers, { band: questions[i].band, correct, skipped }]
    setAnswers(next)
    if (next.length >= questions.length) {
      const passedBands = knownBands(next)
      onFinish({
        correct: next.filter((a) => a.correct).length,
        total: next.length,
        passedBands,
        toMark: wordsInBands(pool, passedBands).filter((w) => !w.srs && !w.knownAt),
      })
    }
  }

  if (!questions)
    return (
      <p className="flex items-center gap-2 text-ink-500">
        <Loader2 className="size-4 animate-spin" /> Đang soạn câu hỏi…
      </p>
    )
  if (i >= questions.length) return null
  const q = questions[i]
  return (
    <Card className="space-y-5">
      <ProgressBar value={i / questions.length} label="Tiến độ kiểm tra" />
      <p className="text-center text-sm text-ink-500">
        Câu {i + 1}/{questions.length}: chọn nghĩa đúng. Không chắc thì bấm “Không biết”, đoán sai sẽ bị trừ điểm.
      </p>
      <p className="text-center text-4xl font-bold">{q.word.language === 'zh' ? <ChineseText text={q.word.word} /> : q.word.word}</p>
      <div className="grid gap-2 sm:grid-cols-2">
        {q.options.map((o, k) => (
          <button
            key={k}
            onClick={() => answer(k === q.answer)}
            className="rounded-2xl border-2 border-ink-200 bg-white px-4 py-3 text-left hover:border-brand-400 dark:border-ink-700 dark:bg-ink-900"
          >
            {o}
          </button>
        ))}
        <button onClick={() => answer(false, true)} className="rounded-2xl border-2 border-dashed border-ink-300 px-4 py-3 text-ink-500 sm:col-span-2 dark:border-ink-700">
          Không biết
        </button>
      </div>
    </Card>
  )
}
