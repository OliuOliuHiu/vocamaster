import { useMemo } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { Bar, BarChart, CartesianGrid, LabelList, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { BarChart3, Flame, Mic, Target, Trophy } from 'lucide-react'
import { db } from '@/db/db'
import { useSettings } from '@/lib/settings'
import { LADDER_LABEL } from '@/features/study/ladder'
import { startOfToday } from '@/features/study/store'
import { dayKey, forecast, heatmap, ladderDistribution, levelProgress, retentionRate, reviewsPerDay, speakingTrend, streaks } from '@/features/stats/stats'
import { Card, EmptyState, PageHeader, ProgressBar, cx } from '@/components/ui'

// Thang tuần tự một tông (indigo), nhạt → đậm; chế độ tối có bước riêng
const HEAT = [
  'bg-slate-100 dark:bg-slate-800',
  'bg-indigo-200 dark:bg-indigo-900',
  'bg-indigo-300 dark:bg-indigo-700',
  'bg-indigo-500 dark:bg-indigo-500',
  'bg-indigo-700 dark:bg-indigo-300',
]
const LEVEL_ORDER = ['A2', 'B1', 'B2', 'C1', 'HSK1', 'HSK2', 'HSK3', 'HSK4', 'HSK5', 'HSK6', 'HSK7-9']

function useChartColors() {
  const dark = typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
  return { mark: dark ? '#818cf8' : '#6366f1', grid: dark ? '#1e293b' : '#e2e8f0', ink: dark ? '#94a3b8' : '#64748b', surface: dark ? '#0f172a' : '#ffffff' }
}

export default function StatsPage() {
  const settings = useSettings()
  const colors = useChartColors()
  const data = useLiveQuery(async () => {
    const [reviews, words, sentences] = await Promise.all([db.reviews.toArray(), db.words.toArray(), db.sentences.toArray()])
    return { reviews, words, sentences }
  }, [])

  const stats = useMemo(() => {
    if (!data) return null
    const now = new Date()
    const perDay = reviewsPerDay(data.reviews)
    const today = startOfToday(now)
    const todayLogs = data.reviews.filter((r) => r.at >= today && !r.viaSentenceId)
    const introToday = (type: 'word' | 'sentence') => new Set(todayLogs.filter((r) => r.exercise === 'intro' && r.cardType === type).map((r) => r.cardId)).size
    const spoken = new Set(data.reviews.filter((r) => r.cardType === 'sentence' && r.exercise === 'speak-self' && r.correct).map((r) => r.cardId))
    const last30 = data.reviews.filter((r) => r.at.getTime() > now.getTime() - 30 * 86400_000)
    const dues = [...data.words, ...data.sentences].filter((c) => c.due && !c.suspended).map((c) => c.due!)
    const levels = levelProgress(data.words)
    return {
      streak: streaks(new Set(perDay.keys()), now),
      heat: heatmap(perDay, now),
      todayCount: perDay.get(dayKey(now)) ?? 0,
      totalReviews: [...perDay.values()].reduce((a, b) => a + b, 0),
      newWordsToday: introToday('word'),
      newSentencesToday: introToday('sentence'),
      retention: retentionRate(last30),
      spokenSentences: spoken.size,
      forecast: forecast(dues, now),
      ladder: Object.entries({ ...ladderDistribution(data.words), ...{} }).map(([k, v]) => ({
        name: LADDER_LABEL[Number(k) as 0],
        words: v,
        sentences: ladderDistribution(data.sentences)[Number(k) as 0],
      })),
      speaking: speakingTrend(data.reviews),
      levels: [...levels.entries()].sort(([a], [b]) => LEVEL_ORDER.indexOf(a) - LEVEL_ORDER.indexOf(b)),
    }
  }, [data])

  if (!stats) return null
  if (stats.totalReviews === 0)
    return (
      <>
        <PageHeader title="Thống kê" />
        <EmptyState icon={<BarChart3 className="size-10" />} title="Chưa có dữ liệu học">
          Học vài phiên đầu tiên, số liệu về chuỗi ngày học, tiến độ từng cấp và dự báo ôn tập sẽ hiện ở đây.
        </EmptyState>
      </>
    )

  const goalWords = Math.min(1, stats.newWordsToday / Math.max(1, settings.newWordsPerDay))
  const goalSentences = Math.min(1, stats.newSentencesToday / Math.max(1, settings.newSentencesPerDay))
  const tooltipStyle = { background: colors.surface, border: `1px solid ${colors.grid}`, borderRadius: 12, fontSize: 13 }

  return (
    <>
      <PageHeader title="Thống kê" />

      {/* Ô số liệu */}
      <div className="mb-5 grid grid-cols-2 gap-3 md:grid-cols-4">
        <Tile icon={<Flame className="size-5 text-orange-500" />} value={`${stats.streak.current} ngày`} label={`Chuỗi học · dài nhất ${stats.streak.longest}`} />
        <Tile icon={<Target className="size-5 text-indigo-500" />} value={stats.retention === null ? '—' : `${Math.round(stats.retention * 100)}%`} label="Nhớ đúng (30 ngày)" />
        <Tile icon={<Mic className="size-5 text-indigo-500" />} value={String(stats.spokenSentences)} label="Câu đã nói được" />
        <Tile icon={<BarChart3 className="size-5 text-indigo-500" />} value={String(stats.todayCount)} label={`Lượt ôn hôm nay · tổng ${stats.totalReviews}`} />
      </div>

      <Card className="mb-5 space-y-3">
        <h2 className="font-semibold">Mục tiêu hôm nay {goalWords >= 1 && goalSentences >= 1 && '🎉'}</h2>
        <Goal label="Từ mới" done={stats.newWordsToday} goal={settings.newWordsPerDay} value={goalWords} />
        <Goal label="Câu mới" done={stats.newSentencesToday} goal={settings.newSentencesPerDay} value={goalSentences} />
      </Card>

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
        <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
          Ít
          {HEAT.map((h, i) => (
            <span key={i} className={cx('size-3 rounded-[3px]', h)} />
          ))}
          Nhiều
        </p>
      </Card>

      {/* Tiến độ từng cấp */}
      {stats.levels.length > 0 && (
        <Card className="mb-5 space-y-3">
          <h2 className="font-semibold">Tiến độ từng cấp</h2>
          {stats.levels.map(([level, v]) => {
            const pct = v.total ? v.known / v.total : 0
            return (
              <div key={level}>
                <p className="mb-1 flex justify-between text-sm">
                  <span>
                    {pct >= 1 && <Trophy className="mr-1 inline size-4 text-amber-500" />}
                    Đã biết <strong>{v.known.toLocaleString('vi-VN')}</strong>/{v.total.toLocaleString('vi-VN')} từ {level.replace('HSK', 'HSK ')}
                  </span>
                  <span className="text-slate-500 tabular-nums">{Math.round(pct * 100)}%</span>
                </p>
                <ProgressBar value={pct} label={`Tiến độ ${level}`} />
              </div>
            )
          })}
          <p className="text-xs text-slate-500">“Đã biết” = đã lên bậc Tái tạo, đủ 3 kỹ năng (nhớ nghĩa, gõ đúng, nói được) hoặc bạn đánh dấu đã biết.</p>
        </Card>
      )}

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
          <p className="mt-2 text-xs text-slate-500">
            Thẻ câu: {stats.ladder.map((l) => `${l.name} ${l.sentences}`).join(' · ')}
          </p>
        </Card>
      </div>

      {stats.speaking.length > 0 && (
        <Card className="mt-5">
          <h2 className="mb-3 font-semibold">Điểm nói trung bình theo tuần</h2>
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

function Tile({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <Card className="p-4">
      {icon}
      <p className="mt-1 text-2xl font-bold tabular-nums">{value}</p>
      <p className="text-xs text-slate-500">{label}</p>
    </Card>
  )
}

function Goal({ label, done, goal, value }: { label: string; done: number; goal: number; value: number }) {
  return (
    <div>
      <p className="mb-1 flex justify-between text-sm">
        <span>{label}</span>
        <span className="text-slate-500 tabular-nums">
          {done}/{goal} {value >= 1 && '✓'}
        </span>
      </p>
      <ProgressBar value={value} label={`Mục tiêu ${label}`} />
    </div>
  )
}
