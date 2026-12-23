import { Link } from 'react-router'
import { useLiveQuery } from 'dexie-react-hooks'
import { ArrowRight, BookText, Cat, Check, ClipboardCheck, Compass, Database, Headphones, Inbox, MessagesSquare, Mic, Play, Trophy } from 'lucide-react'
import { db } from '@/db/db'
import { deckScope } from '@/db/deckScope'
import { useSettings } from '@/lib/settings'
import { dayKey, ladderDistribution } from '@/features/stats/stats'
import { LADDER_LABEL } from '@/features/study/ladder'
import { getDailyCounts } from '@/features/study/store'
import { peekActiveSession } from '@/features/study/resume'
import { Badge, Button, Card, ProgressBar, Ring, cx } from '@/components/ui'
import { DayStamp, RankSeal, StreakFlame, XpBar } from '@/components/Reward'
import { Mascot, type MascotName } from '@/components/Mascot'
import { useProgress } from '@/features/stats/useProgress'

export default function HomePage() {
  const stats = useLiveQuery(async () => {
    const decks = await db.decks.toArray()
    // Thẻ câu đi kèm từ tính theo bộ của từ (xem deckScope)
    const scope = await deckScope()
    const words = await db.words.filter(scope.hasWord).count()
    const sentences = await db.sentences.where('status').equals('active').filter(scope.hasSentence).count()
    const inbox = (await db.sentences.where('status').equals('inbox').count()) + (await db.words.filter((w) => !!w.inbox).count())
    const now = new Date()
    let due =
      (await db.words.where('due').belowOrEqual(now).filter((w) => scope.hasWord(w) && !w.suspended).count()) +
      (await db.sentences.where('due').belowOrEqual(now).filter((s) => scope.hasSentence(s) && s.status === 'active').count())
    const studying = [
      ...(await db.words.filter((w) => scope.hasWord(w) && !!w.srs).toArray()),
      ...(await db.sentences.filter((x) => scope.hasSentence(x) && !!x.srs).toArray()),
    ]
    const ladder = ladderDistribution(studying)
    const daily = decks.length ? await getDailyCounts({ now }) : null
    const newLeft = daily ? daily.newWordsLeft + daily.newSentencesLeft : 0
    // Mục tiêu hôm nay tính theo số phút (cùng một định nghĩa với trang Học, thống kê, tổng kết phiên)
    const goalReached = !!daily?.goal.reached
    const remainingMin = daily ? Math.ceil(daily.goal.remainingSec / 60) : 0
    // Dùng đúng số thẻ đến hạn mà phiên học sẽ lấy, để nút bấm không bao giờ dẫn tới phiên rỗng
    if (daily) due = daily.dueWords + daily.dueSentences
    const minutesToday = daily ? Math.floor(daily.goal.studiedSec / 60) : 0
    // Hết bài trong mức hôm nay: xem còn thẻ mới nào để "Học thêm" không, tránh mở phiên rỗng
    const extraLeft = daily && due + newLeft === 0 ? await getDailyCounts({ now, extra: true }).then((c) => c.newWordsLeft + c.newSentencesLeft) : 0
    // Đã làm bài kiểm tra trình độ (có từ được đánh dấu đã biết) thì không gợi ý lại
    const placed = (await db.words.filter((w) => !!w.knownAt).limit(1).count()) > 0
    const estimate = daily?.plan.minutes ?? 0
    return {
      decks: decks.length, words, sentences, inbox, due, ladder, newLeft, minutesToday, estimate, placed, goalReached, extraLeft, remainingMin,
      comeback: !!daily?.comeback, reviewedSinceReturn: daily?.reviewedSinceReturn ?? 0, planDue: daily?.plan.due ?? 0, newWordsCap: daily?.newWordsCap,
      newWordsLeft: daily?.newWordsLeft ?? 0, newSentencesLeft: daily?.newSentencesLeft ?? 0,
      // Từ/câu mới hôm nay: getDailyCounts đã đếm bằng truy vấn theo khoảng thời gian (chỉ log hôm nay)
      newWords: daily?.newWordsToday ?? 0, newSentences: daily?.newSentencesToday ?? 0,
      resume: await peekActiveSession(now),
    }
  }, [])
  const settings = useSettings()
  const progress = useProgress()

  if (!stats || !progress) return null
  // Chuỗi ngày và 7 ngày gần nhất lấy từ phép tính tiến độ dùng chung (một lượt đọc nhật ký cho cả app)
  const streak = progress.streak
  const week = Array.from({ length: 7 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - 6 + i)
    return { key: dayKey(d), label: WEEKDAY[d.getDay()], count: progress.perDay.get(dayKey(d)) ?? 0, today: i === 6 }
  })

  if (stats.decks === 0) {
    return (
      <div className="max-w-2xl pt-2 md:pt-6">
        <div className="flex items-end justify-between gap-4">
          <p className="stamp -rotate-3 px-3 py-2 text-xs">Học để nói được</p>
          <Mascot name="welcome" motion="hop" className="-mb-4 w-36 md:w-48" />
        </div>
        <h1 className="mt-5 text-[2.9rem] leading-[0.98] text-balance md:text-7xl">
          Học từ trong câu thật,{' '}
          <span className="bg-[linear-gradient(transparent_58%,var(--color-sun-300)_58%,var(--color-sun-300)_92%,transparent_92%)] dark:text-sun-300 dark:[background:none]">nhớ</span>{' '}
          đến khi nói được.
        </h1>
        <p className="mt-5 text-lg text-pretty text-ink-600 dark:text-ink-400">
          VocaMaster nhắc bạn ôn đúng lúc sắp quên, rồi đưa từng thẻ đi từ nhận diện đến tự nói ra.
        </p>
        <div className="mt-7 flex flex-col items-start gap-4">
          <Link to="/onboarding" className="block w-full sm:w-auto">
            <Button className="w-full rounded-[1.25rem] px-8 py-4 text-xl [--press:5px] sm:w-auto">
              <Play className="size-5 fill-current" /> Bắt đầu, chỉ 3 bước
            </Button>
          </Link>
          <p className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
            <Link to="/settings/decks" className="inline-flex items-center gap-1 font-semibold text-brand-700 hover:underline dark:text-brand-300">
              <Database className="size-4" /> Tự chọn bộ dữ liệu
            </Link>
            <Link to="/guide" className="inline-flex items-center gap-1 font-semibold text-brand-700 hover:underline dark:text-brand-300">
              Xem hướng dẫn 1 phút <ArrowRight className="size-4" />
            </Link>
          </p>
        </div>
        <ol className="mt-10 grid gap-3 sm:grid-cols-3">
          {[
            ['Chọn ngôn ngữ, kiểm tra nhanh', 'Tiếng Anh A2–C1 hoặc HSK 1–4. Từ bạn đã biết sẽ được bỏ qua.', 'bg-brand-100 dark:bg-brand-500/15'],
            ['Học vài phút mỗi ngày', 'Thẻ đến hạn và thẻ mới được trộn sẵn thành một phiên.', 'bg-sun-200 dark:bg-sun-500/15'],
            ['Lên bậc đến khi nói được', 'Mỗi thẻ đi qua 5 bậc: làm quen, nhận diện, nhớ, tái tạo, nói.', 'bg-seal-100 dark:bg-seal-500/15'],
          ].map(([t, d, bg], i) => (
            <li key={t} className={cx('rounded-[1.375rem] border-[1.5px] border-edge p-4 shadow-card', bg)}>
              <span className="grid size-9 place-items-center rounded-full border-[1.5px] border-edge bg-white font-display text-lg tabular-nums dark:bg-ink-900">{i + 1}</span>
              <span className="mt-3 block font-bold">{t}</span>
              <span className="mt-1 block text-sm text-ink-700 dark:text-ink-300">{d}</span>
            </li>
          ))}
        </ol>
      </div>
    )
  }

  // Mục tiêu chính là số phút; thẻ mới là phụ. Chưa bật bộ câu thì mục tiêu câu không tính.
  const goalDone = stats.goalReached
  const newLeft = stats.newLeft
  const now = new Date()
  const today = now.toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'long' })
  const studiedToday = progress.studiedToday
  // Chuỗi đang sống nhưng hôm nay chưa học: nhắc số giờ còn lại trước nửa đêm
  const atRisk = streak > 0 && !studiedToday
  const hoursLeft = 24 - now.getHours()
  const allDone = stats.due === 0 && newLeft === 0

  return (
    <>
      <header className="relative mb-5 flex items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-ink-500 first-letter:uppercase">{today}</p>
          <h1 className="mt-1 text-[2.4rem] leading-[1.02] md:text-[3.25rem]">{greeting(now.getHours())}.</h1>
        </div>
        <HomeMascot {...homeMood(now.getHours(), { goalDone, atRisk, allDone, hoursLeft })} />
      </header>

      {/* Phiên chưa làm thẻ nào thì "Bắt đầu học" là đủ, không cần thêm nút tiếp tục */}
      {stats.resume && stats.resume.summary.answered > 0 && (
        <Link to={stats.resume.href} className="mb-4 flex items-center gap-3 rounded-2xl border-[1.5px] border-edge bg-sun-200 px-4 py-3 font-semibold text-ink-950 dark:bg-sun-500/15 dark:text-sun-100">
          <Play className="size-5 shrink-0 fill-current" aria-hidden />
          <span className="flex-1">Tiếp tục phiên đang dở · đã làm {stats.resume.summary.answered} lượt</span>
          <ArrowRight className="size-4 shrink-0" aria-hidden />
        </Link>
      )}

      {/* Bảng hôm nay: khối cô-ban, con số lớn, một hành động, hàng con dấu của tuần bên dưới */}
      <section className="relative mb-4 overflow-hidden rounded-[1.75rem] border-[1.5px] border-edge bg-brand-600 text-white shadow-lift dark:bg-brand-700">
        <span aria-hidden className="pointer-events-none absolute -top-10 -right-6 font-zh-display text-[15rem] leading-none font-semibold text-white/[0.09] select-none md:text-[19rem]">
          {progress?.level.mark ?? '學'}
        </span>
        <div className="relative flex flex-col gap-6 p-6 sm:flex-row sm:items-end sm:justify-between md:p-8">
          <div>
            <p className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-sm font-semibold">
              {goalDone && <Check className="size-4" strokeWidth={3} aria-hidden />}
              {goalDone ? 'Đã đạt mục tiêu hôm nay' : stats.comeback ? 'Chào mừng bạn quay lại!' : stats.due > 0 ? 'Thẻ cần ôn hôm nay' : newLeft > 0 ? 'Thẻ mới đang chờ' : 'Hôm nay'}
            </p>
            <p className="mt-3 font-display text-[5.5rem] leading-[0.9] tabular-nums md:text-[7.5rem]">
              {goalDone ? (
                <span className="text-6xl md:text-7xl">{stats.minutesToday} phút</span>
              ) : stats.comeback ? (
                stats.planDue
              ) : stats.due > 0 ? (
                stats.due.toLocaleString('vi-VN')
              ) : newLeft > 0 ? (
                newLeft
              ) : (
                <span className="text-6xl md:text-7xl">Xong rồi!</span>
              )}
            </p>
            <p className="mt-3 max-w-xs text-sm font-medium text-pretty text-brand-100">
              {goalDone
                ? allDone
                  ? 'Đã ôn hết thẻ đến hạn và đủ số từ mới tối đa hôm nay.'
                  : `Còn ${[stats.due && `${stats.due.toLocaleString('vi-VN')} thẻ đến hạn`, newLeft && `${newLeft} thẻ mới`].filter(Boolean).join(' và ')}. Học tiếp nếu bạn muốn.`
                : stats.comeback
                  ? `${stats.reviewedSinceReturn > 0 ? `Bạn đã ôn ${stats.reviewedSinceReturn} thẻ kể từ khi quay lại. ` : ''}Hôm nay chỉ cần ôn ${stats.planDue} thẻ dễ quên nhất, khoảng ${stats.estimate} phút. Phần còn lại (${(stats.due - stats.planDue).toLocaleString('vi-VN')} thẻ) chia cho những ngày sau; tạm nghỉ từ mới để ôn từ cũ trước.`
                  : stats.due > 0
                  ? `Còn khoảng ${stats.remainingMin} phút tới mục tiêu. Ôn ngay lúc sắp quên là lúc trí nhớ được củng cố mạnh nhất.`
                  : newLeft > 0
                    ? `Đã ôn hết thẻ đến hạn. Còn ${[stats.newWordsLeft && `${stats.newWordsLeft} từ mới`, stats.newSentencesLeft && `${stats.newSentencesLeft} câu mới`].filter(Boolean).join(' và ')} trong mức tối đa hôm nay.`
                    : `Đã ôn hết thẻ đến hạn và đủ số từ mới tối đa hôm nay. Bạn đã học ${stats.minutesToday}/${settings.dailyMinutes} phút.`}
            </p>
          </div>
          {/* Hết bài trong mức hôm nay: "Học thêm" lấy thẻ mới ngoài mức tối đa; không còn gì thì không có nút */}
          {(!allDone || stats.extraLeft > 0) && (
            <Link to={allDone ? '/learn/session?extra=1' : '/learn/session'} className="sm:shrink-0">
              <Button variant="sun" className="relative w-full overflow-hidden rounded-[1.25rem] py-4 text-xl [--press:5px] sm:w-auto sm:px-10">
                {!goalDone && <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-1/4 animate-[shine_2.8s_ease-in-out_infinite] bg-white/45 motion-reduce:hidden" />}
                <Play className="relative size-5 fill-current" /> <span className="relative">{allDone ? 'Học thêm' : goalDone ? 'Học tiếp' : 'Bắt đầu học'}</span>
              </Button>
              {!allDone && stats.estimate > 0 && <span className="mt-2.5 block text-center text-xs font-medium text-brand-100">Khoảng {stats.estimate} phút</span>}
            </Link>
          )}
        </div>
        <div className="relative bg-ink-950 px-4 pt-3 pb-4 md:px-8">
          <p className="flex items-center gap-2 text-sm font-bold">
            <StreakFlame on={streak > 0 && studiedToday} className={cx('size-5', atRisk && '!text-seal-400')} />
            {atRisk
              ? `Học hôm nay để giữ chuỗi ${streak} ngày${hoursLeft <= 6 ? `, còn ${hoursLeft} giờ` : ''}`
              : streak > 0
                ? `${streak} ngày liên tiếp`
                : 'Học hôm nay để đóng con dấu đầu tiên'}
          </p>
          <ol className="mt-3 grid grid-cols-7" aria-label="7 ngày gần nhất">
            {week.map((d, i) => (
              <li key={d.key} className="flex flex-col items-center gap-1.5" title={`${d.key.split('-').reverse().join('/')}: ${d.count} lượt ôn`}>
                <DayStamp done={d.count > 0} today={d.today} index={i} fresh={d.today} />
                <span className={cx('text-[0.7rem] font-semibold', d.today ? 'text-sun-300' : 'text-ink-400')}>{d.today ? 'Nay' : d.label}</span>
                <span className="sr-only">{d.count > 0 ? 'đã học' : 'chưa học'}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Chuỗi ngày và cấp bậc: hai lý do để mai quay lại */}
      {progress && (
        <div className="mb-4 grid grid-cols-2 gap-3 sm:gap-4">
          <Link to="/stats" className="group rounded-[1.375rem] border-[1.5px] border-edge bg-seal-500 p-4 text-white shadow-card transition hover:-translate-y-0.5 sm:p-5">
            <p className="flex items-center justify-between text-sm font-semibold text-seal-50">
              Chuỗi ngày
              <StreakFlame on={streak > 0} className="size-6 !text-white" />
            </p>
            <p className="mt-2 font-display text-6xl leading-none tabular-nums sm:text-7xl">{streak}</p>
            <p className="mt-2 flex items-center gap-1 text-xs font-medium text-seal-50">
              <Trophy className="size-3.5" aria-hidden /> Kỷ lục {progress.longest} ngày
            </p>
          </Link>
          <Link to="/stats" className="group rounded-[1.375rem] border-[1.5px] border-edge bg-sun-300 p-4 text-ink-950 shadow-card transition hover:-translate-y-0.5 sm:p-5">
            <p className="flex items-center justify-between text-sm font-semibold">
              Cấp {progress.level.level}
              <RankSeal level={progress.level} size="sm" />
            </p>
            <p className="mt-2 font-display text-[1.7rem] leading-none sm:text-4xl">{progress.level.title}</p>
            <XpBar level={progress.level} className="mt-3 !bg-white" />
            <p className="mt-1.5 text-xs font-medium tabular-nums">
              {progress.level.into}/{progress.level.span} điểm
              {progress.xpToday > 0 && <span className="font-bold"> · +{progress.xpToday} hôm nay</span>}
            </p>
          </Link>
        </div>
      )}

      <Card className="mb-4">
        <div className="mb-4 flex items-center justify-between gap-2">
          <h2 className="font-display text-xl">Mục tiêu hôm nay</h2>
          {goalDone ? (
            <Badge tone="emerald"><Check className="size-3.5" /> Hoàn thành</Badge>
          ) : (
            <Link to="/settings#study" className="text-sm font-semibold text-ink-500 hover:text-brand-600">Đổi</Link>
          )}
        </div>
        <div className="flex items-center gap-5">
          <Ring value={stats.minutesToday / Math.max(1, settings.dailyMinutes)} size={104} stroke={12} label="Thời gian học hôm nay">
            <span className="text-center leading-none">
              <strong className="block font-display text-3xl tabular-nums">{stats.minutesToday}</strong>
              <span className="text-[0.68rem] font-medium text-ink-500">/ {settings.dailyMinutes} phút</span>
            </span>
          </Ring>
          <div className="min-w-0 flex-1 space-y-3.5">
            <Goal label="Từ mới (tối đa)" value={stats.newWords} target={stats.newWordsCap ?? settings.newWordsPerDay} />
            {stats.sentences > 0 ? (
              <Goal label="Câu mới (tối đa)" value={stats.newSentences} target={settings.newSentencesPerDay} />
            ) : (
              <p className="text-sm text-ink-500">
                Câu mới: chưa có bộ câu.{' '}
                <Link to="/settings/decks" className="font-semibold text-brand-700 hover:underline dark:text-brand-300">
                  Bật bộ câu
                </Link>
              </p>
            )}
          </div>
        </div>
      </Card>

      <Ladder dist={stats.ladder} suggestPlacement={!stats.placed && !settings.placementAt} />

      <h2 className="mt-8 mb-3 font-display text-xl">Đổi gió vài phút</h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Quick to="/learn/hangman" icon={<Cat />} title="Mèo leo thang" sub="Đoán từ, cứu mèo" tone="bg-sun-300 text-ink-950" />
        <Quick to="/learn/adventure" icon={<Compass />} title="Mèo phiêu lưu ký" sub="Khám phá, đánh quái" tone="bg-jade-300 text-ink-950" />
        <Quick to="/learn/hands-free" icon={<Headphones />} title="Nghe rảnh tay" sub="Vừa nghe vừa làm việc" tone="bg-sun-300 text-ink-950" />
        <Quick to="/learn/free-speaking" icon={<Mic />} title="Nói với AI" sub="Tự đặt câu, AI sửa" tone="bg-seal-200 text-ink-950" />
      </div>

      <h2 className="mt-8 mb-3 font-display text-xl">Kho của bạn</h2>
      <div className="grid grid-cols-3 gap-3">
        <Stat to="/library?tab=words" icon={<BookText className="size-5" />} label="Từ" value={stats.words} />
        <Stat to="/library?tab=sentences" icon={<MessagesSquare className="size-5" />} label="Câu" value={stats.sentences} />
        <Stat to="/add?tab=inbox" icon={<Inbox className="size-5" />} label="Chờ duyệt" value={stats.inbox} />
      </div>
    </>
  )
}

const WEEKDAY = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7']

/** Thang 5 bậc vẽ thành cầu thang: mỗi thẻ leo từ làm quen tới nói được, bậc trên cùng màu son. */
function Ladder({ dist, suggestPlacement }: { dist: Record<0 | 1 | 2 | 3 | 4, number>; suggestPlacement: boolean }) {
  const levels = [0, 1, 2, 3, 4] as const
  const total = levels.reduce<number>((n, l) => n + dist[l], 0)
  const STEP = ['bg-brand-200', 'bg-brand-400', 'bg-jade-400', 'bg-sun-400', 'bg-seal-500']
  return (
    <Card className="mb-4">
      <div className="mb-5 flex items-baseline justify-between gap-2">
        <h2 className="font-display text-xl">Thang ghi nhớ</h2>
        <span className="text-sm font-medium text-ink-500 tabular-nums">{total.toLocaleString('vi-VN')} thẻ đang học</span>
      </div>
      {total === 0 && (
        <div className="mb-5 space-y-3 text-sm text-ink-600 dark:text-ink-400">
          <p>Mỗi thẻ leo 5 bậc, từ làm quen đến nói được. Học phiên đầu tiên để bắt đầu leo.</p>
          {suggestPlacement && <Link to="/learn/placement" className="flex items-center gap-3 rounded-2xl border-[1.5px] border-edge bg-brand-100 p-3 text-ink-950 transition hover:bg-brand-200 dark:bg-brand-500/15 dark:text-brand-100">
            <ClipboardCheck className="size-5 shrink-0" aria-hidden />
            <span className="flex-1">
              <strong className="block font-bold">Đã biết kha khá rồi?</strong>
              Làm bài kiểm tra 30 câu để bỏ qua những từ bạn đã biết.
            </span>
            <ArrowRight className="size-4 shrink-0" aria-hidden />
          </Link>}
        </div>
      )}
      <ol className="grid grid-cols-5 items-end gap-1.5 sm:gap-2.5">
        {levels.map((l) => (
          <li key={l} className="flex flex-col items-stretch gap-1.5">
            <span className={cx('text-center font-display text-2xl leading-none tabular-nums', dist[l] === 0 && 'text-ink-300 dark:text-ink-600')}>{dist[l]}</span>
            <span
              className={cx('rounded-t-xl border-[1.5px] border-edge', STEP[l], dist[l] === 0 && 'opacity-35')}
              style={{ height: `${1.5 + l * 1.25}rem` }}
            />
            <span className="-mt-1.5 border-t-[1.5px] border-edge pt-1.5 text-center text-[0.68rem] leading-tight font-medium text-ink-600 dark:text-ink-400">{LADDER_LABEL[l]}</span>
          </li>
        ))}
      </ol>
    </Card>
  )
}

/** Mèo trên trang chủ đổi theo giờ và tình trạng học; có lời nhắn khi đáng nói. */
function homeMood(h: number, s: { goalDone: boolean; atRisk: boolean; allDone: boolean; hoursLeft: number }): { name: MascotName; say?: string } {
  if (s.goalDone) return { name: 'celebrate', say: 'Đạt mục tiêu rồi!' }
  if (s.atRisk) return { name: 'streak', say: `Còn ${s.hoursLeft} giờ giữ chuỗi!` }
  if (s.allDone) return { name: 'cool', say: 'Hết bài, nghỉ thôi~' }
  if (h < 5 || h >= 22) return { name: 'sleepy' }
  if (h < 11) return { name: 'coffee' }
  if (h < 14) return { name: 'snack' }
  if (h < 18) return { name: 'study_laptop' }
  return { name: 'reading' }
}

function HomeMascot({ name, say }: { name: MascotName; say?: string }) {
  return (
    // Ngồi vắt lên mép trên của bảng “hôm nay” (z-10 để nằm trên bảng) — tiêu đề giữ đủ chỗ trên điện thoại
    <div className="absolute right-3 -bottom-7 z-10 md:right-6">
      {say && (
        <p className="absolute -top-7 right-full mr-[-1.5rem] w-max max-w-40 animate-[pop_.5s_var(--ease-out-soft)_.6s_both] rounded-2xl rounded-br-sm border-[1.5px] border-edge bg-white px-2.5 py-1 text-xs font-bold text-ink-900 shadow-card dark:bg-ink-800 dark:text-ink-100">
          {say}
        </p>
      )}
      <Mascot name={name} motion="hop" className="w-20 md:w-28" />
    </div>
  )
}

function greeting(h: number) {
  if (h < 11) return 'Chào buổi sáng'
  if (h < 14) return 'Chào buổi trưa'
  if (h < 18) return 'Chào buổi chiều'
  return 'Chào buổi tối'
}

function Goal({ label, value, target }: { label: string; value: number; target: number }) {
  const done = value >= target
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between text-sm">
        <span className="font-medium text-ink-600 dark:text-ink-300">{label}</span>
        <span className="tabular-nums">
          <strong className="font-bold">{value}</strong>
          <span className="text-ink-400"> / {target}</span>
        </span>
      </div>
      <ProgressBar value={Math.min(1, value / Math.max(1, target))} label={`${label} hôm nay`} tone={done ? 'jade' : 'brand'} />
    </div>
  )
}

function Quick({ to, icon, title, sub, tone }: { to: string; icon: React.ReactNode; title: string; sub: string; tone: string }) {
  return (
    <Link to={to} className={cx('pressable block rounded-[1.25rem] p-3.5 hover:-translate-y-0.5', tone)}>
      <span className="grid size-10 place-items-center rounded-xl border-[1.5px] border-ink-950 bg-white [&_svg]:size-5">{icon}</span>
      <span className="mt-3 block leading-tight font-bold">{title}</span>
      <span className="mt-0.5 block text-xs font-medium opacity-75">{sub}</span>
    </Link>
  )
}

function Stat({ to, icon, label, value }: { to: string; icon: React.ReactNode; label: string; value: number }) {
  return (
    <Link to={to} className="group">
      <Card className="h-full p-3.5 transition duration-200 group-hover:-translate-y-0.5 group-hover:shadow-lift sm:p-5">
        <span className="text-brand-600 dark:text-brand-400 [&_svg]:size-4 sm:[&_svg]:size-5">{icon}</span>
        <p className="mt-2 font-display text-2xl leading-none tabular-nums sm:mt-3 sm:text-4xl">{value.toLocaleString('vi-VN')}</p>
        <p className="mt-1 text-xs font-medium text-ink-500 sm:mt-1.5 sm:text-sm">{label}</p>
      </Card>
    </Link>
  )
}
