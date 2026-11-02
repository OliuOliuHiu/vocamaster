import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router'
import { useLiveQuery } from 'dexie-react-hooks'
import { ArrowLeft, Check, ClipboardCheck } from 'lucide-react'
import { db } from '@/db/db'
import type { WordCard } from '@/db/types'
import { chooseDistractors, shuffle } from '@/features/study/distractors'
import { meaningOf } from '@/features/study/spec'
import { knownBands, pickPlacementQuestions, wordsInBands } from '@/features/stats/placement'
import { ChineseText } from '@/components/ChineseText'
import { Button, Card, PageHeader, ProgressBar, cx, selectClass } from '@/components/ui'

interface Question {
  band: number
  word: WordCard
  options: string[]
  answer: number
}

export default function PlacementPage() {
  const decks = useLiveQuery(() => db.decks.filter((d) => d.kind === 'words' && d.source === 'builtin').toArray(), [])
  const [deckId, setDeckId] = useState('')
  const [questions, setQuestions] = useState<Question[] | null>(null)
  const [answers, setAnswers] = useState<{ band: number; correct: boolean }[]>([])
  const [pool, setPool] = useState<WordCard[]>([])
  const [applied, setApplied] = useState<number | null>(null)
  const i = answers.length

  useEffect(() => {
    if (!deckId && decks?.length) setDeckId(decks[0].id)
  }, [decks, deckId])

  const start = async () => {
    const words = (await db.words.where('deckId').equals(deckId).toArray()).filter((w) => meaningOf(w))
    const all = await db.words.where('language').equals(words[0]?.language ?? 'en').toArray()
    setPool(words)
    setQuestions(
      pickPlacementQuestions(words).map(({ band, word }) => {
        const wrong = chooseDistractors(word, all, 3, (x) => meaningOf(x))
        const options = shuffle([meaningOf(word)!, ...wrong.map((w) => meaningOf(w)!)])
        return { band, word, options, answer: options.indexOf(meaningOf(word)!) }
      }),
    )
    setAnswers([])
    setApplied(null)
  }

  const passed = useMemo(() => (questions && i >= questions.length ? knownBands(answers) : 0), [questions, answers, i])
  const toMark = useMemo(() => wordsInBands(pool, passed).filter((w) => !w.srs && !w.knownAt), [pool, passed])

  const apply = async () => {
    const now = new Date()
    await db.words.bulkUpdate(toMark.map((w) => ({ key: w.id, changes: { knownAt: now } })))
    setApplied(toMark.length)
  }

  return (
    <>
      <Link to="/hoc" className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-indigo-600">
        <ArrowLeft className="size-4" /> Học
      </Link>
      <PageHeader title="Kiểm tra trình độ đầu vào" subtitle="30 câu hỏi nhanh. Từ dễ bạn đã biết sẽ được đánh dấu để app không bắt học lại — bạn bắt đầu đúng chỗ của mình." />

      {!questions && (
        <Card className="space-y-3">
          {decks && decks.length === 0 ? (
            <p className="text-slate-500">Hãy bật một bộ từ trong Cài đặt → Bộ dữ liệu trước.</p>
          ) : (
            <>
              <label className="block text-sm text-slate-500">
                Kiểm tra bộ
                <select className={cx(selectClass, 'mt-1 block w-full')} value={deckId} onChange={(e) => setDeckId(e.target.value)}>
                  {(decks ?? []).map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.title}
                    </option>
                  ))}
                </select>
              </label>
              <Button onClick={start} disabled={!deckId}>
                <ClipboardCheck className="size-4" /> Bắt đầu (khoảng 3 phút)
              </Button>
            </>
          )}
        </Card>
      )}

      {questions && i < questions.length && (
        <Card className="space-y-5">
          <ProgressBar value={i / questions.length} label="Tiến độ kiểm tra" />
          <p className="text-center text-sm text-slate-500">
            Câu {i + 1}/{questions.length} — chọn nghĩa đúng (không biết thì chọn “Không biết”)
          </p>
          <p className="text-center text-4xl font-bold">
            {questions[i].word.language === 'zh' ? <ChineseText text={questions[i].word.word} /> : questions[i].word.word}
          </p>
          <div className="grid gap-2 sm:grid-cols-2">
            {questions[i].options.map((o, k) => (
              <button
                key={k}
                onClick={() => setAnswers((a) => [...a, { band: questions[i].band, correct: k === questions[i].answer }])}
                className="rounded-2xl border-2 border-slate-200 bg-white px-4 py-3 text-left hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-900"
              >
                {o}
              </button>
            ))}
            <button
              onClick={() => setAnswers((a) => [...a, { band: questions[i].band, correct: false }])}
              className="rounded-2xl border-2 border-dashed border-slate-300 px-4 py-3 text-slate-500 sm:col-span-2 dark:border-slate-700"
            >
              Không biết
            </button>
          </div>
        </Card>
      )}

      {questions && i >= questions.length && (
        <Card className="space-y-3 text-center">
          <p className="text-2xl font-bold">
            Đúng {answers.filter((a) => a.correct).length}/{answers.length} câu
          </p>
          {passed === 0 ? (
            <p className="text-slate-500">Bạn nên học bộ này từ đầu — app sẽ dẫn bạn từ những từ phổ biến nhất.</p>
          ) : (
            <p className="text-slate-500">
              Bạn đã nắm chắc nhóm từ phổ biến nhất ({Math.round((passed / 6) * 100)}% đầu của bộ). Đánh dấu <strong>{toMark.length}</strong> từ này là “đã biết” để không phải học lại?
            </p>
          )}
          {applied === null ? (
            <div className="flex flex-wrap justify-center gap-2">
              {passed > 0 && toMark.length > 0 && (
                <Button onClick={apply}>
                  <Check className="size-4" /> Đánh dấu {toMark.length} từ đã biết
                </Button>
              )}
              <Button variant="ghost" onClick={() => setQuestions(null)}>
                Làm lại
              </Button>
            </div>
          ) : (
            <p className="font-medium text-emerald-700 dark:text-emerald-300">
              Đã đánh dấu {applied} từ. Bạn có thể bỏ đánh dấu từng từ trong Kho → Sửa thẻ.
            </p>
          )}
        </Card>
      )}
    </>
  )
}
