import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { useLiveQuery } from 'dexie-react-hooks'
import { Keyboard, Play, RotateCcw, Sparkles } from 'lucide-react'
import { db } from '@/db/db'
import { getDailyCounts, type DailyCounts } from '@/features/study/store'
import { useSettings } from '@/lib/settings'
import { Kbd } from '@/features/study/Exercises'
import { Button, Card, EmptyState, PageHeader, selectClass } from '@/components/ui'

export default function LearnPage() {
  const settings = useSettings()
  const decks = useLiveQuery(() => db.decks.toArray(), [])
  const [deckId, setDeckId] = useState('')
  const [counts, setCounts] = useState<DailyCounts | null>(null)

  useEffect(() => {
    getDailyCounts(deckId || undefined).then(setCounts)
  }, [deckId, decks, settings.newWordsPerDay, settings.newSentencesPerDay])

  if (decks && decks.length === 0) {
    return (
      <>
        <PageHeader title="Học" />
        <EmptyState icon={<Sparkles className="size-10" />} title="Chưa có bộ dữ liệu nào">
          Bật một bộ trong{' '}
          <Link className="font-medium text-indigo-600 hover:underline" to="/cai-dat/du-lieu">
            Cài đặt → Bộ dữ liệu
          </Link>{' '}
          để bắt đầu.
        </EmptyState>
      </>
    )
  }

  const due = counts ? counts.dueWords + counts.dueSentences : 0
  const fresh = counts ? counts.newWordsLeft + counts.newSentencesLeft : 0
  const enabled = (decks ?? []).filter((d) => d.enabled)

  return (
    <>
      <PageHeader title="Học" subtitle="Phiên học hằng ngày trộn thẻ cần ôn và thẻ mới, mỗi thẻ một dạng bài theo bậc của nó." />

      <Card className="mb-5">
        <label className="mb-1 block text-sm font-medium text-slate-500" htmlFor="deck">
          Học từ
        </label>
        <select id="deck" className={selectClass} value={deckId} onChange={(e) => setDeckId(e.target.value)}>
          <option value="">Tất cả bộ đang bật (phiên học hằng ngày)</option>
          {enabled.map((d) => (
            <option key={d.id} value={d.id}>
              {d.title}
            </option>
          ))}
        </select>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/60">
            <p className="flex items-center gap-1.5 text-sm text-slate-500">
              <RotateCcw className="size-4" /> Cần ôn
            </p>
            <p className="text-3xl font-bold">{due}</p>
            {counts && <p className="text-xs text-slate-500">{counts.dueWords} từ · {counts.dueSentences} câu</p>}
          </div>
          <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/60">
            <p className="flex items-center gap-1.5 text-sm text-slate-500">
              <Sparkles className="size-4" /> Mới hôm nay
            </p>
            <p className="text-3xl font-bold">{fresh}</p>
            {counts && (
              <p className="text-xs text-slate-500">
                {counts.newWordsLeft} từ · {counts.newSentencesLeft} câu (đã học {counts.newWordsToday}/{settings.newWordsPerDay} từ)
              </p>
            )}
          </div>
        </div>

        <Link to={`/hoc/phien${deckId ? `?bo=${encodeURIComponent(deckId)}` : ''}`}>
          <Button className="mt-5 w-full py-4 text-lg" disabled={!counts}>
            <Play className="size-5" /> Bắt đầu học
          </Button>
        </Link>
      </Card>

      <Card>
        <h2 className="mb-3 flex items-center gap-2 font-semibold">
          <Keyboard className="size-5 text-indigo-500" /> Phím tắt
        </h2>
        <ul className="grid gap-2 text-sm text-slate-600 sm:grid-cols-2 dark:text-slate-300">
          <li><Kbd>1</Kbd>–<Kbd>4</Kbd> chọn đáp án / chấm Quên–Khó–Được–Dễ</li>
          <li><Kbd>Space</Kbd> lật thẻ, tiếp tục, chấp nhận mức gợi ý</li>
          <li><Kbd>R</Kbd> nghe lại</li>
          <li><Kbd>Enter</Kbd> kiểm tra câu trả lời đã gõ</li>
          <li>Điện thoại: vuốt phải = chấp nhận, vuốt trái = Quên</li>
        </ul>
      </Card>
    </>
  )
}
