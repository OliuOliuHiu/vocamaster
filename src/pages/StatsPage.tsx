import { useMemo, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { Bar, BarChart, CartesianGrid, LabelList, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { BarChart3, Flame, Mic, Target, Trophy } from 'lucide-react'
import { db } from '@/db/db'
import { useSettings } from '@/lib/settings'
import { LADDER_LABEL } from '@/features/study/ladder'
import { extraSecToday, startOfToday } from '@/features/study/store'
import { dailyGoal, secondsStudied } from '@/features/study/time'
import { dayKey, dueRecall, forecast, heatmap, ladderDistribution, levelProgress, speakingTrend } from '@/features/stats/stats'
import { useProgress } from '@/features/stats/useProgress'

/** Số tuần lịch học hiển thị; nhật ký ôn chỉ đọc trong khoảng này (chuỗi ngày, tổng lượt lấy từ useProgress) */
const WEEKS = 20
import { getCharProgress, hanChars } from '@/features/chinese/charProgress'
import { Card, EmptyState, PageHeader, ProgressBar, cx } from '@/components/ui'

// Thang tuần tự một tông (indigo), nhạt → đậm; chế độ tối có bước riêng
const HEAT = [
  'bg-ink-100 dark:bg-ink-800',
  'bg-brand-200 dark:bg-brand-900',
  'bg-brand-300 dark:bg-brand-700',
  'bg-brand-500 dark:bg-brand-500',
  'bg-brand-700 dark:bg-brand-300',
]
const LEVEL_ORDER = ['A2', 'B1', 'B2', 'C1', 'HSK1', 'HSK2', 'HSK3', 'HSK4', 'HSK5', 'HSK6', 'HSK7-9']

function useChartColors() {
  const dark = typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
  return { mark: dark ? '#8fa8e8' : '#2f4fb5', grid: dark ? '#2b2724' : '#e7e3dc', ink: dark ? '#a8a29a' : '#7a746c', surface: dark ? '#1c1916' : '#ffffff' }
}

export default function StatsPage() {
  const settings = useSettings()
  const colors = useChartColors()
  const progress = useProgress()
  const data = useLiveQuery(async () => {
    const since = startOfToday()
    since.setDate(since.getDate() - WEEKS * 7)
    const [reviews, spoken, words, sentences, chars, extraSec] = await Promise.all([
      // Chỉ nhật ký gần đây: tỉ lệ nhớ 30 ngày, thời gian hôm nay, xu hướng nói theo tuần
      db.reviews.where('at').aboveOrEqual(since).toArray(),
      // Câu đã nói được (mọi lúc): đếm trên chỉ mục cardType, không đọc cả nhật ký
      db.reviews.where('cardType').equals('sentence').filter((r) => r.exercise === 'speak-self' && r.correct).toArray(),
      db.words.toArray(),
      db.sentences.toArray(),
      getCharProgress(),
      extraSecToday(),
    ])
    return { reviews, spoken, words, sentences, chars, extraSec }
  }, [])

  const stats = useMemo(() => {
    if (!data || !progress) return null
    const now = new Date()
    const perDay = progress.perDay
    const today = startOfToday(now)
    const todayLogs = data.reviews.filter((r) => r.at >= today && !r.viaSentenceId)
    const introToday = (type: 'word' | 'sentence') => new Set(todayLogs.filter((r) => r.exercise === 'intro' && r.cardType === type).map((r) => r.cardId)).size
    const spoken = new Set(data.spoken.map((r) => r.cardId))
    const dues = [...data.words, ...data.sentences].filter((c) => c.due && !c.suspended).map((c) => c.due!)
    const levels = levelProgress(data.words)
    return {
      streak: { current: progress.streak, longest: progress.longest },
      heat: heatmap(perDay, now, WEEKS),
      todayCount: perDay.get(dayKey(now)) ?? 0,
      totalReviews: [...perDay.values()].reduce((a, b) => a + b, 0),
      studiedSec: secondsStudied(data.reviews, today) + data.extraSec,
      newWordsToday: introToday('word'),
      newSentencesToday: introToday('sentence'),
      recall: dueRecall(data.reviews, new Date(now.getTime() - 30 * 86400_000)),
      spokenSentences: spoken.size,
      forecast: forecast(dues, now),
      ladder: Object.entries({ ...ladderDistribution(data.words), ...{} }).map(([k, v]) => ({
        name: LADDER_LABEL[Number(k) as 0],
        words: v,
        sentences: ladderDistribution(data.sentences)[Number(k) as 0],
      })),
      speaking: speakingTrend(data.reviews),
      levels: [...levels.entries()].sort(([a], [b]) => LEVEL_ORDER.indexOf(a) - LEVEL_ORDER.indexOf(b)),
      hanzi: {
        known: knownChars(data.words).size,
        list: [...knownChars(data.words)].map(([ch, words]) => ({ ch, words, written: !!data.chars[ch]?.writtenAt })),
        written: Object.values(data.chars).filter((c) => c.writtenAt).length,
        traced: Object.values(data.chars).filter((c) => c.tracedAt || c.writtenAt).length,
      },
    }
  }, [data, progress])

  if (!stats) return null
  if (stats.totalReviews === 0)
    return (
      <>
        <PageHeader title="Thống kê" />
        <LevelProgress levels={stats.levels} />
        <EmptyState mascot="statistics" title="Chưa có lượt ôn nào">
          Học vài phiên đầu tiên, số liệu về chuỗi ngày học, tỉ lệ nhớ và dự báo ôn tập sẽ hiện ở đây.
        </EmptyState>
      </>
    )

  const goal = dailyGoal(stats.studiedSec, settings.dailyMinutes)
  const goalWords = Math.min(1, stats.newWordsToday / Math.max(1, settings.newWordsPerDay))
  const goalSentences = Math.min(1, stats.newSentencesToday / Math.max(1, settings.newSentencesPerDay))
  const tooltipStyle = { background: colors.surface, border: `1px solid ${colors.grid}`, borderRadius: 12, fontSize: 13 }

  return (
    <>
      <PageHeader title="Thống kê" />

      {/* Ô số liệu */}
      <div className="mb-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        <Tile icon={<Flame className="size-5 text-seal-500" />} value={`${stats.streak.current} ngày`} label={`Chuỗi học · dài nhất ${stats.streak.longest}`} />
        <Tile icon={<Target className="size-5 text-brand-500" />} value={stats.recall.rate === null ? '—' : `${Math.round(stats.recall.rate * 100)}%`} label="Nhớ khi đến hạn (30 ngày)" />
        <Tile icon={<Mic className="size-5 text-brand-500" />} value={String(stats.spokenSentences)} label="Câu đã nói được" />
        <Tile icon={<BarChart3 className="size-5 text-brand-500" />} value={String(stats.todayCount)} label={`Lượt ôn hôm nay · tổng ${stats.totalReviews}`} />
      </div>

      <RecallNote recall={stats.recall} target={settings.desiredRetention} />

      <Card className="mb-5 space-y-3">
        <h2 className="font-semibold">{goal.reached ? 'Đã đạt mục tiêu hôm nay 🎉' : 'Mục tiêu hôm nay'}</h2>
        <Goal label="Thời gian học (phút)" done={Math.floor(goal.studiedSec / 60)} goal={settings.dailyMinutes} value={Math.min(1, goal.studiedSec / goal.goalSec)} />
        <Goal label="Từ mới (tối đa)" done={stats.newWordsToday} goal={settings.newWordsPerDay} value={goalWords} />
        <Goal label="Câu mới (tối đa)" done={stats.newSentencesToday} goal={settings.newSentencesPerDay} value={goalSentences} />
      </Card>

      {stats.hanzi.known > 0 && (
        <Card className="mb-5">
          <h2 className="mb-3 font-semibold">Chữ Hán</h2>
          <div className="grid grid-cols-3 divide-x divide-ink-200 text-center dark:divide-ink-800">
            <div>
              <p className="font-display text-3xl leading-none font-medium tabular-nums">{stats.hanzi.known}</p>
              <p className="mt-1 text-xs text-ink-500">chữ đã biết</p>
            </div>
            <div>
              <p className="font-display text-3xl leading-none font-medium tabular-nums">{stats.hanzi.traced}</p>
              <p className="mt-1 text-xs text-ink-500">chữ đã tập viết</p>
            </div>
            <div>
              <p className="font-display text-3xl leading-none font-medium tabular-nums">{stats.hanzi.written}</p>
              <p className="mt-1 text-xs text-ink-500">chữ tự viết được</p>
            </div>
          </div>
          <KnownChars list={stats.hanzi.list} />
        </Card>
      )}

      {/* Lịch học kiểu GitHub */}
      <Card className="mb-5">
        <h2 className="mb-3 font-semibold">Lịch học 20 tuần gần đây</h2>
        <div className="flex gap-[3px] overflow-x-auto pb-1" role="img" aria-label={`Lịch học: hôm nay ${stats.todayCount} lượt ôn`}>
          {stats.heat.map((col, i) => (
            <div key={i} className="flex flex-col gap-[3px]">
              {col.map((c) => (
                <span key={c.date} title={`${c.date.split('-').reverse().join('/')}: ${c.count} lượt ôn`} className={cx('size-3.5 rounded-[3px] md:size-4', HEAT[c.level])} />
              ))}
            </div>
          ))}
        </div>
        <p className="mt-2 flex items-center gap-1.5 text-xs text-ink-500">
          Ít
          {HEAT.map((h, i) => (
            <span key={i} className={cx('size-3 rounded-[3px]', h)} />
          ))}
          Nhiều
        </p>
      </Card>

      {/* Tiến độ từng cấp */}
      <LevelProgress levels={stats.levels} />

      <div className="grid gap-5 md:grid-cols-2">
        <Card>
          <h2 className="mb-3 font-semibold">Dự báo ôn tập 7 ngày tới</h2>
          <div className="h-52">
            <ResponsiveContainer>
              <BarChart data={stats.forecast} margin={{ top: 18, right: 4, left: -24, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke={colors.grid} />
                <XAxis dataKey="label" tick={{ fill: colors.ink, fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis allowDecimals={false} tick={{ fill: colors.ink, fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: colors.grid, opacity: 0.5 }} contentStyle={tooltipStyle} formatter={(v) => [`${v} thẻ`, 'Đến hạn']} />
                <Bar dataKey="count" fill={colors.mark} radius={[4, 4, 0, 0]} maxBarSize={36}>
                  <LabelList dataKey="count" position="top" fill={colors.ink} fontSize={12} formatter={(v: unknown) => (Number(v) ? String(v) : '')} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <h2 className="mb-3 font-semibold">Số thẻ từ ở từng bậc</h2>
          <div className="h-52">
            <ResponsiveContainer>
              <BarChart data={stats.ladder} layout="vertical" margin={{ top: 0, right: 28, left: 8, bottom: 0 }}>
                <CartesianGrid horizontal={false} stroke={colors.grid} />
                <XAxis type="number" allowDecimals={false} hide />
                <YAxis type="category" dataKey="name" width={96} tick={{ fill: colors.ink, fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: colors.grid, opacity: 0.5 }} contentStyle={tooltipStyle} formatter={(v) => [`${v} thẻ`, 'Từ']} />
                <Bar dataKey="words" fill={colors.mark} radius={[0, 4, 4, 0]} maxBarSize={22}>
                  <LabelList dataKey="words" position="right" fill={colors.ink} fontSize={12} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-2 text-xs text-ink-500">
            Thẻ câu: {stats.ladder.map((l) => `${l.name} ${l.sentences}`).join(' · ')}
          </p>
        </Card>
      </div>

      {stats.speaking.length > 0 && (
        <Card className="mt-5">
          <h2 className="mb-1 font-semibold">Độ khớp nhận dạng giọng nói, trung bình theo tuần</h2>
          <p className="mb-3 text-xs text-ink-500">{WEEKS} tuần gần nhất. Đây là độ khớp chữ máy nghe được với câu đúng, không phải điểm phát âm/thanh điệu.</p>
          <div className="h-52">
            <ResponsiveContainer>
              <LineChart data={stats.speaking} margin={{ top: 10, right: 12, left: -6, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke={colors.grid} />
                <XAxis dataKey="week" tick={{ fill: colors.ink, fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} width={44} tick={{ fill: colors.ink, fontSize: 12 }} axisLine={false} tickLine={false} unit="%" />
                <Tooltip contentStyle={tooltipStyle} formatter={(v, _n, p) => [`${v}% (${(p.payload as { count: number }).count} lượt)`, 'Điểm nói']} />
                <Line type="monotone" dataKey="score" stroke={colors.mark} strokeWidth={2} dot={{ r: 4, fill: colors.mark, stroke: colors.surface, strokeWidth: 2 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      )}
    </>
  )
}

/** Cần ít nhất chừng này lượt ôn đến hạn mới đưa ra nhận xét */
const RECALL_MIN = 20

/** Nhớ khi đến hạn so với mục tiêu (mặc định 9/10): lịch ôn đang vừa, quá thưa hay quá dày. */
function RecallNote({ recall, target }: { recall: { rate: number | null; count: number }; target: number }) {
  const of10 = (x: number) => Math.round(x * 10)
  let text: string
  if (recall.rate === null || recall.count < RECALL_MIN) {
    text = `Khi đến hạn ôn, app sẽ so bạn nhớ được bao nhiêu với mục tiêu ${of10(target)}/10. Cần thêm ${RECALL_MIN - recall.count} lượt ôn (cách lần trước ít nhất vài giờ) để có số đủ tin cậy.`
  } else {
    const head = `Khi đến hạn ôn, bạn nhớ đúng khoảng ${of10(recall.rate)}/10 từ (mục tiêu ${of10(target)}/10, ${recall.count} lượt trong 30 ngày).`
    const gap = recall.rate - target
    text =
      gap < -0.1
        ? `${head} Thấp hơn mục tiêu khá nhiều: lịch ôn đang hơi thưa với bạn, nên ôn dày hơn.`
        : gap > 0.05
          ? `${head} Cao hơn mục tiêu: bạn nhớ tốt, lịch ôn có thể thưa hơn một chút.`
          : `${head} Đúng mức mục tiêu: lịch ôn đang vừa với bạn.`
  }
  return <p className="mb-5 rounded-2xl border-[1.5px] border-edge bg-ink-100/70 px-4 py-3 text-sm text-ink-700 dark:bg-ink-900 dark:text-ink-300">{text}</p>
}

function Tile({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <Card className="p-4">
      {icon}
      <p className="mt-3 font-display text-[2.1rem] leading-none font-medium tabular-nums">{value}</p>
      <p className="mt-1.5 text-xs text-ink-500">{label}</p>
    </Card>
  )
}

function Goal({ label, done, goal, value }: { label: string; done: number; goal: number; value: number }) {
  return (
    <div>
      <p className="mb-1 flex justify-between text-sm">
        <span>{label}</span>
        <span className="text-ink-500 tabular-nums">
          {done}/{goal} {value >= 1 && '✓'}
        </span>
      </p>
      <ProgressBar value={value} label={`Mục tiêu ${label}`} />
    </div>
  )
}

/** Chữ Hán có trong các từ đã học/đã biết, kèm những từ chứa chữ đó (một từ có thể gồm nhiều chữ: 现在 = 现 + 在). */
function knownChars(words: readonly { language: string; word: string; srs: unknown; knownAt?: Date }[]): Map<string, string[]> {
  const map = new Map<string, string[]>()
  for (const w of words) {
    if (w.language !== 'zh' || !(w.srs || w.knownAt)) continue
    for (const ch of new Set(hanChars(w.word))) map.set(ch, [...(map.get(ch) ?? []), w.word])
  }
  return map
}

function KnownChars({ list }: { list: { ch: string; words: string[]; written: boolean }[] }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="mt-4 border-t border-ink-100 pt-3 dark:border-ink-800">
      <button className="text-sm font-semibold text-brand-700 hover:underline dark:text-brand-300" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        {open ? 'Thu gọn' : `Xem ${list.length} chữ đã biết`}
      </button>
      {open && (
        <>
          <p className="mt-2 text-xs text-pretty text-ink-500">
            “Chữ” là từng chữ Hán; “từ” có thể gồm nhiều chữ (现在 là 1 từ gồm 2 chữ 现 + 在). Bên dưới mỗi chữ là các từ bạn đã học có chứa chữ đó. Viền xanh: đã tự viết được.
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {list.map(({ ch, words, written }) => (
              <li key={ch} className={cx('min-w-14 rounded-xl border-[1.5px] px-2 py-1.5 text-center', written ? 'border-jade-500 bg-jade-100 dark:bg-jade-500/15' : 'border-ink-200 dark:border-ink-700')}>
                <span className="block font-zh-display text-2xl leading-tight">{ch}</span>
                <span className="block max-w-24 truncate text-[0.7rem] text-ink-500" title={words.join(', ')}>
                  {words.join(', ')}
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}

/** Tiến độ theo cấp CEFR/HSK: đã biết bao nhiêu, còn bao nhiêu từ nữa là xong cấp. */
function LevelProgress({ levels }: { levels: [string, { known: number; total: number }][] }) {
  if (!levels.length) return null
  // Cấp đang học: cấp thấp nhất chưa xong (ưu tiên cấp đã bắt đầu)
  const current = levels.find(([, v]) => v.known > 0 && v.known < v.total) ?? levels.find(([, v]) => v.known < v.total)
  const name = (l: string) => l.replace('HSK', 'HSK ')
  return (
    <Card className="mb-5 space-y-3">
      <div>
        <h2 className="font-semibold">Tiến độ từng cấp</h2>
        {current && (
          <p className="mt-1 text-sm text-ink-600 dark:text-ink-300">
            <Target className="mr-1 inline size-4 align-[-0.15em] text-brand-500" />
            Còn <strong className="tabular-nums">{(current[1].total - current[1].known).toLocaleString('vi-VN')}</strong> từ nữa là xong {name(current[0])}.
          </p>
        )}
      </div>
      {levels.map(([level, v]) => {
        const pct = v.total ? v.known / v.total : 0
        return (
          <div key={level}>
            <p className="mb-1 flex justify-between gap-2 text-sm">
              <span>
                {pct >= 1 && <Trophy className="mr-1 inline size-4 text-amber-500" />}
                <strong>{name(level)}</strong>: đã biết {v.known.toLocaleString('vi-VN')}/{v.total.toLocaleString('vi-VN')} từ
              </span>
              <span className="shrink-0 text-ink-500 tabular-nums">{pct >= 1 ? 'Xong' : `còn ${(v.total - v.known).toLocaleString('vi-VN')}`}</span>
            </p>
            <ProgressBar value={pct} label={`Tiến độ ${level}`} />
          </div>
        )
      })}
      <p className="text-xs text-ink-500">“Đã biết” = đã lên bậc Tái tạo, đủ 3 kỹ năng (nhớ nghĩa, gõ đúng, nói được) hoặc được đánh dấu đã biết qua bài kiểm tra trình độ.</p>
    </Card>
  )
}
