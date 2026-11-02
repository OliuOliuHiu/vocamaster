import { Link } from 'react-router'
import { useLiveQuery } from 'dexie-react-hooks'
import { BookText, Database, Inbox, MessagesSquare, Play, Sparkles } from 'lucide-react'
import { db } from '@/db/db'
import { useSettings } from '@/lib/settings'
import { reviewsPerDay, streaks } from '@/features/stats/stats'
import { startOfToday } from '@/features/study/store'
import { ProgressBar } from '@/components/ui'
import { Button, Card } from '@/components/ui'
import { QuickAdd } from '@/features/capture/QuickAdd'

export default function HomePage() {
  const stats = useLiveQuery(async () => {
    const decks = await db.decks.toArray()
    const enabled = new Set(decks.filter((d) => d.enabled).map((d) => d.id))
    const words = await db.words.filter((w) => enabled.has(w.deckId)).count()
    const sentences = await db.sentences.where('status').equals('active').filter((s) => enabled.has(s.deckId)).count()
    const inbox = (await db.sentences.where('status').equals('inbox').count()) + (await db.words.filter((w) => !!w.inbox).count())
    const now = new Date()
    const due =
      (await db.words.where('due').belowOrEqual(now).filter((w) => enabled.has(w.deckId) && !w.suspended).count()) +
      (await db.sentences.where('due').belowOrEqual(now).filter((s) => enabled.has(s.deckId) && s.status === 'active').count())
    const reviews = await db.reviews.toArray()
    const today = startOfToday(now)
    const intro = (type: 'word' | 'sentence') =>
      new Set(reviews.filter((r) => r.at >= today && r.exercise === 'intro' && r.cardType === type && !r.viaSentenceId).map((r) => r.cardId)).size
    const streak = streaks(new Set(reviewsPerDay(reviews).keys()), now).current
    return { decks: decks.length, words, sentences, inbox, due, streak, newWords: intro('word'), newSentences: intro('sentence') }
  }, [])
  const settings = useSettings()

  if (!stats) return null

  if (stats.decks === 0) {
    return (
      <div className="mx-auto max-w-lg pt-6 text-center">
        <span className="mx-auto mb-5 grid size-16 place-items-center rounded-3xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">
          <Sparkles className="size-8" />
        </span>
        <h1 className="text-3xl font-bold tracking-tight">Chào mừng đến với VocaMaster!</h1>
        <p className="mt-3 text-lg text-slate-600 dark:text-slate-400">
          Học từ vựng gắn với câu thật, ôn đúng lúc sắp quên, và luyện đến khi nói được.
        </p>
        <Link to="/cai-dat/du-lieu">
          <Button className="mt-8 px-6 py-3.5 text-lg">
            <Database className="size-5" /> Chọn bộ dữ liệu để bắt đầu
          </Button>
        </Link>
        <p className="mt-4 text-sm text-slate-500">Ví dụ: Tiếng Anh A2 + câu tình huống, hoặc HSK 1.</p>
        <Link to="/huong-dan" className="mt-2 inline-block text-sm font-medium text-indigo-600 hover:underline">
          Lần đầu dùng? Xem hướng dẫn 1 phút →
        </Link>
      </div>
    )
  }

  return (
    <>
      <h1 className="mb-6 text-2xl font-bold tracking-tight md:text-3xl">Hôm nay học gì nhỉ? 👋</h1>

      <Card className="mb-5 bg-gradient-to-br from-indigo-500 to-indigo-600 text-white ring-0">
        <p className="text-indigo-100">Thẻ cần ôn hôm nay</p>
        <p className="text-5xl font-bold">{stats.due}</p>
        <Link to="/hoc/phien">
          <Button variant="light" className="mt-5 w-full py-4 text-lg sm:w-auto sm:px-10">
            <Play className="size-5" /> Bắt đầu học
          </Button>
        </Link>
      </Card>

      <Card className="mb-5 grid gap-4 sm:grid-cols-[auto_1fr]">
        <div className="flex items-center gap-2">
          <span className="text-3xl">🔥</span>
          <div>
            <p className="text-2xl font-bold tabular-nums">{stats.streak} ngày</p>
            <p className="text-xs text-slate-500">chuỗi học liên tiếp</p>
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-sm font-medium">
            Mục tiêu hôm nay{' '}
            {stats.newWords >= settings.newWordsPerDay && stats.newSentences >= settings.newSentencesPerDay && <span className="text-emerald-600">— hoàn thành 🎉</span>}
          </p>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="w-24 shrink-0">
              Từ mới {stats.newWords}/{settings.newWordsPerDay}
            </span>
            <ProgressBar value={Math.min(1, stats.newWords / Math.max(1, settings.newWordsPerDay))} label="Từ mới hôm nay" />
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="w-24 shrink-0">
              Câu mới {stats.newSentences}/{settings.newSentencesPerDay}
            </span>
            <ProgressBar value={Math.min(1, stats.newSentences / Math.max(1, settings.newSentencesPerDay))} label="Câu mới hôm nay" />
          </div>
        </div>
      </Card>

      <Card className="mb-5">
        <h2 className="mb-2 font-semibold">Thêm nhanh</h2>
        <QuickAdd compact />
      </Card>

      <div className="grid gap-3 sm:grid-cols-3">
        <Stat to="/kho?tab=tu" icon={<BookText className="size-5" />} label="Từ trong bộ đang bật" value={stats.words} />
        <Stat to="/kho?tab=cau" icon={<MessagesSquare className="size-5" />} label="Câu trong kho" value={stats.sentences} />
        <Stat to="/them?tab=inbox" icon={<Inbox className="size-5" />} label="Chờ duyệt trong Inbox" value={stats.inbox} />
      </div>
    </>
  )
}

function Stat({ to, icon, label, value }: { to: string; icon: React.ReactNode; label: string; value: number }) {
  return (
    <Link to={to}>
      <Card className="transition hover:ring-indigo-300 dark:hover:ring-indigo-500/50">
        <span className="text-indigo-500">{icon}</span>
        <p className="mt-2 text-3xl font-bold">{value.toLocaleString('vi-VN')}</p>
        <p className="text-sm text-slate-500">{label}</p>
      </Card>
    </Link>
  )
}
