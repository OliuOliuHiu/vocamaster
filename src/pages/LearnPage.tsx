import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { useLiveQuery } from 'dexie-react-hooks'
import { ClipboardCheck, Flame, Headphones, Keyboard, MessagesSquare, Play, Puzzle, RotateCcw, Sparkles } from 'lucide-react'
import { leechCards } from '@/features/study/store'
import { db } from '@/db/db'
import { getDailyCounts, type DailyCounts } from '@/features/study/store'
import { saveSettings, useSettings } from '@/lib/settings'
import { Kbd } from '@/features/study/Exercises'
import { Button, Card, EmptyState, PageHeader, cx, inputClass, selectClass } from '@/components/ui'

export default function LearnPage() {
  const settings = useSettings()
  const decks = useLiveQuery(() => db.decks.toArray(), [])
  const [deckId, setDeckId] = useState('')
  const [counts, setCounts] = useState<DailyCounts | null>(null)
  const leech = useLiveQuery(async () => {
    const l = await leechCards()
    return l.words.length + l.sentences.length
  }, [])

  useEffect(() => {
    getDailyCounts({ deckId: deckId || undefined }).then(setCounts)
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

        {counts && due + fresh === 0 ? (
          <div className="mt-5 rounded-2xl bg-emerald-50 p-4 text-center dark:bg-emerald-500/10">
            <p className="font-semibold text-emerald-800 dark:text-emerald-200">🎉 Bạn đã xong mục tiêu hôm nay</p>
            <p className="mt-1 text-sm text-emerald-700 dark:text-emerald-300">
              Đã học {counts.newWordsToday} từ và {counts.newSentencesToday} câu mới, không còn thẻ cần ôn.
            </p>
            <Link to={`/hoc/phien?them=1${deckId ? `&bo=${encodeURIComponent(deckId)}` : ''}`}>
              <Button className="mt-3">
                <Sparkles className="size-4" /> Học thêm {settings.newWordsPerDay} từ, {settings.newSentencesPerDay} câu
              </Button>
            </Link>
          </div>
        ) : (
          <Link to={`/hoc/phien${deckId ? `?bo=${encodeURIComponent(deckId)}` : ''}`}>
            <Button className="mt-5 w-full py-4 text-lg" disabled={!counts}>
              <Play className="size-5" /> Bắt đầu học
            </Button>
          </Link>
        )}
        {deckId && (
          <p className="mt-2 text-center text-xs text-slate-500">
            Học theo bộ: lấy tối đa {settings.newWordsPerDay} từ và {settings.newSentencesPerDay} câu mới của riêng bộ này, theo tần suất từ cao xuống thấp.
          </p>
        )}
      </Card>

      <div className="mb-5 grid gap-3 sm:grid-cols-2">
        <Link to="/hoc/hoi-thoai">
          <Card className="flex h-full items-center gap-4 transition hover:ring-indigo-300">
            <MessagesSquare className="size-8 shrink-0 text-indigo-500" />
            <div>
              <p className="font-semibold">Hội thoại mini</p>
              <p className="text-sm text-slate-500">Nghe cả đoạn rồi đóng vai, nói và được chấm điểm</p>
            </div>
          </Card>
        </Link>
        <Link to="/hoc/ghep-cap">
          <Card className="flex h-full items-center gap-4 transition hover:ring-indigo-300">
            <Puzzle className="size-8 shrink-0 text-indigo-500" />
            <div>
              <p className="font-semibold">Ghép cặp</p>
              <p className="text-sm text-slate-500">Ghép từ với nghĩa, đếm giờ, phá kỷ lục</p>
            </div>
          </Card>
        </Link>
        <Link to={leech ? '/hoc/phien?che-do=hay-quen' : '#'} aria-disabled={!leech}>
          <Card className={cx('flex h-full items-center gap-4 transition hover:ring-indigo-300', !leech && 'opacity-60')}>
            <Flame className="size-8 shrink-0 text-orange-500" />
            <div>
              <p className="font-semibold">Ôn thẻ hay quên {leech ? `(${leech})` : ''}</p>
              <p className="text-sm text-slate-500">{leech ? 'Luyện riêng những thẻ bạn quên từ 2 lần trở lên' : 'Chưa có thẻ nào bạn hay quên 👍'}</p>
            </div>
          </Card>
        </Link>
        <Link to="/hoc/kiem-tra">
          <Card className="flex h-full items-center gap-4 transition hover:ring-indigo-300">
            <ClipboardCheck className="size-8 shrink-0 text-indigo-500" />
            <div>
              <p className="font-semibold">Kiểm tra trình độ đầu vào</p>
              <p className="text-sm text-slate-500">30 câu nhanh để bỏ qua những từ bạn đã biết</p>
            </div>
          </Card>
        </Link>
        <Link to="/hoc/ranh-tay">
          <Card className="flex h-full items-center gap-4 transition hover:ring-indigo-300">
            <Headphones className="size-8 shrink-0 text-indigo-500" />
            <div>
              <p className="font-semibold">Nghe rảnh tay</p>
              <p className="text-sm text-slate-500">Câu → dừng tự dịch → nghĩa → câu chậm</p>
            </div>
          </Card>
        </Link>
      </div>

      <Card className="mb-5">
        <h2 className="mb-3 font-semibold">Mục tiêu mỗi ngày</h2>
        <div className="grid grid-cols-2 gap-3">
          <label className="text-sm text-slate-500">
            Từ mới
            <input
              type="number"
              min={0}
              max={100}
              className={inputClass + ' mt-1'}
              value={settings.newWordsPerDay}
              onChange={(e) => saveSettings({ newWordsPerDay: Math.max(0, Math.min(100, Number(e.target.value) || 0)) })}
            />
          </label>
          <label className="text-sm text-slate-500">
            Câu mới
            <input
              type="number"
              min={0}
              max={100}
              className={inputClass + ' mt-1'}
              value={settings.newSentencesPerDay}
              onChange={(e) => saveSettings({ newSentencesPerDay: Math.max(0, Math.min(100, Number(e.target.value) || 0)) })}
            />
          </label>
        </div>
        <p className="mt-2 text-xs text-slate-500">Giới hạn tính chung cho mọi bộ đang bật. Các tùy chọn khác sẽ có ở trang Cài đặt (giai đoạn 8).</p>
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
          <li><Kbd>M</Kbd> bật/tắt micro · <Kbd>H</Kbd> gợi ý khi nói</li>
          <li>Điện thoại: vuốt phải = chấp nhận, vuốt trái = Quên</li>
        </ul>
      </Card>
    </>
  )
}
