import { useEffect, useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import { useLiveQuery } from 'dexie-react-hooks'
import { ArrowLeft, ChevronRight, Layers, PauseCircle, Play, Sparkles } from 'lucide-react'
import type { WordCard } from '@/db/types'
import type { Language } from '@/lib/data-schema'
import { saveSettings, useSettings } from '@/lib/settings'
import { Badge, Button, Card, EmptyState, ProgressBar, cx } from '@/components/ui'
import { ChineseText } from '@/components/ChineseText'
import { LADDER_LABEL } from '@/features/study/ladder'
import { meaningOf } from '@/features/study/spec'
import { getDailyCounts, isNewWord, type DailyCounts } from '@/features/study/store'
import { isThemeId, themeById } from '@/features/topics/themes'
import { foundationWords, statsFor, themeState, themeWords } from '@/features/topics/store'
import { STATUS_LABEL, wordStatus, type CardStatus } from '@/lib/status'
import { topicSessionHref } from '@/features/topics/links'
import { ThemeIcon } from '@/features/topics/ThemeIcon'
import { posLabel } from '@/lib/pos'
import NotFoundPage from './NotFoundPage'

const LANG_LABEL: Record<Language, string> = { en: 'Tiếng Anh', zh: 'Tiếng Trung' }
/** Dùng giữa câu: "thẻ tiếng Anh" */
const LANG_INLINE: Record<Language, string> = { en: 'tiếng Anh', zh: 'tiếng Trung' }
type Filter = 'all' | CardStatus

export default function TopicDetailPage() {
  const { theme } = useParams()
  const [params] = useSearchParams()
  const settings = useSettings()
  const language: Language = params.get('lang') === 'zh' ? 'zh' : 'en'
  const level = params.get('level') || undefined
  const valid = isThemeId(theme)
  const words = useLiveQuery(() => (valid ? themeWords(theme, language, level) : Promise.resolve([] as WordCard[])), [theme, language, level])
  const [counts, setCounts] = useState<DailyCounts | null>(null)
  const [filter, setFilter] = useState<Filter>('all')
  const [limit, setLimit] = useState(60)

  useEffect(() => {
    if (!valid) return
    // Ghi nhớ lựa chọn để lần sau mở lại đúng chỗ
    void saveSettings({ topicChoice: { language, level, theme } })
    getDailyCounts({ topic: { theme, language, level } }).then(setCounts)
  }, [valid, theme, language, level, words])

  const stats = useMemo(() => (valid && words ? statsFor(words, theme) : null), [valid, words, theme])
  const base = useLiveQuery(() => foundationWords(language, level), [language, level])
  const shown = useMemo(() => (words ?? []).filter((w) => filter === 'all' || wordStatus(w) === filter), [words, filter])

  if (!valid) return <NotFoundPage />
  const t = themeById(theme)
  const scope = { theme, language, level }
  const back = (
    <Link to="/learn/topics" className="mb-3 inline-flex items-center gap-1 text-sm font-semibold text-ink-500 hover:text-ink-800 dark:hover:text-ink-200">
      <ArrowLeft className="size-4" /> Chủ đề
    </Link>
  )
  if (!words || !stats) return back

  const header = (
    <header className="mb-5 flex items-start gap-4">
      <ThemeIcon theme={theme} size="lg" />
      <div className="min-w-0">
        <p className="text-sm font-semibold text-ink-500">
          {LANG_LABEL[language]}
          {level && ` · ${level}`}
        </p>
        <h1 className="text-[2rem] leading-[1.05] text-balance md:text-[2.75rem]">{t.title}</h1>
        <p className="mt-1.5 text-ink-600 dark:text-ink-400">{t.description}</p>
      </div>
    </header>
  )

  if (stats.total === 0) {
    return (
      <>
        {back}
        {header}
        <EmptyState icon={<Sparkles />} title={`Chưa có từ nào ở cấp ${level ?? 'này'}`}>
          Chủ đề này chưa có từ ở cấp đang chọn trong các bộ đang bật.{' '}
          <Link to="/learn/topics" className="font-semibold text-brand-700 hover:underline dark:text-brand-300">
            Chọn cấp hoặc chủ đề khác
          </Link>
        </EmptyState>
      </>
    )
  }

  const started = stats.learning + stats.mastered + stats.known
  const dueLang = counts ? counts.dueWords + counts.dueSentences : 0
  const state = themeState(stats)
  const limitReached = state === 'open' && !!counts && counts.newWordsLeft === 0 && counts.newWordsAvailable > 0
  const exhausted = state !== 'open'
  const goalReached = !!counts?.goal.reached

  return (
    <>
      {back}
      {header}

      <Card className="mb-5">
        <div className="grid grid-cols-4 gap-2 text-center">
          <Num value={stats.total - started} label="Chưa học" />
          <Num value={stats.learning} label={STATUS_LABEL.learning} />
          <Num value={stats.mastered} label={STATUS_LABEL.mastered} />
          <Num value={stats.known} label={STATUS_LABEL.known} />
        </div>
        <ProgressBar value={started / stats.total} label="Tiến độ chủ đề" tone={state === 'done' ? 'jade' : 'brand'} thick />
        <p className="mt-2 text-xs text-ink-500 tabular-nums">
          {started.toLocaleString('vi-VN')}/{stats.total.toLocaleString('vi-VN')} từ đã bắt đầu học hoặc đã biết
          {stats.blocked > 0 && ` · ${stats.blocked.toLocaleString('vi-VN')} từ chưa học đang tạm ngưng hoặc thiếu nghĩa/câu ví dụ`}
        </p>
        {goalReached && !exhausted && (
          <p className="mt-2 text-xs font-semibold text-jade-700 dark:text-jade-300">Đã đạt mục tiêu thời gian hôm nay: học tiếp là học thêm, không bắt buộc.</p>
        )}

        <div className="mt-5">
          {exhausted ? (
            <div className="rounded-2xl border-[1.5px] border-edge bg-jade-300 p-4 text-ink-950 dark:bg-jade-500/20 dark:text-jade-100">
              <p className="font-display text-xl">
                {state === 'done'
                  ? `Đã học hoặc đã biết hết từ của chủ đề${level ? ` ở cấp ${level}` : ''}`
                  : `Không còn từ nào học được ngay: ${stats.blocked} từ chưa học đang tạm ngưng hoặc thiếu nghĩa/câu ví dụ`}
              </p>
              {state === 'blocked' && (
                <p className="mt-1 text-sm font-medium">
                  <PauseCircle className="mr-1 inline size-4 align-[-0.15em]" />
                  Bỏ tạm ngưng ở trang chi tiết từng từ (lọc “Chưa học” bên dưới) để đưa chúng vào phiên.
                </p>
              )}
              <p className="mt-1 text-sm font-medium">
                {dueLang > 0
                  ? `Còn ${dueLang} thẻ ${LANG_INLINE[language]} đến hạn ôn (mọi chủ đề).`
                  : `Không có thẻ ${LANG_INLINE[language]} nào đến hạn ôn lúc này.`}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {dueLang > 0 && (
                  <Link to={topicSessionHref(scope)}>
                    <Button>Ôn thẻ đến hạn</Button>
                  </Link>
                )}
                <Link to="/learn/topics">
                  <Button variant="secondary">Chọn chủ đề khác</Button>
                </Link>
              </div>
            </div>
          ) : limitReached ? (
            <div className="rounded-2xl border-[1.5px] border-edge bg-sun-200 p-4 text-ink-950 dark:bg-sun-500/15 dark:text-sun-100">
              <p className="font-display text-xl">Hôm nay đã đủ {settings.newWordsPerDay} từ mới tối đa</p>
              <p className="mt-1 text-sm font-medium">Chủ đề còn {stats.fresh} từ chưa học. Bạn có thể ôn thẻ đến hạn, hoặc học thêm từ chủ đề này ngoài mức mỗi ngày.</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {dueLang > 0 && (
                  <Link to={topicSessionHref(scope)}>
                    <Button variant="secondary">Ôn {dueLang} thẻ đến hạn</Button>
                  </Link>
                )}
                <Link to={topicSessionHref(scope, true)}>
                  <Button>
                    <Sparkles className="size-4" /> Học thêm từ chủ đề này
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            <Link to={topicSessionHref(scope)} className="block">
              <Button className="w-full rounded-[1.25rem] py-4 text-xl [--press:5px]" disabled={!counts}>
                <Play className="size-5 fill-current" /> {started > 0 ? 'Tiếp tục học' : 'Học chủ đề này'}
              </Button>
              <span className="mt-2 block text-center text-xs text-pretty text-ink-500">
                {counts && counts.plan.minutes > 0 && `Khoảng ${counts.plan.minutes} phút · `}
                Từ mới lấy trong chủ đề; phiên vẫn ôn {dueLang > 0 ? `${dueLang} thẻ đến hạn` : 'các thẻ đến hạn'} của {LANG_INLINE[language]}.
              </span>
            </Link>
          )}
        </div>
      </Card>

      {base && base.length > 0 && <FoundationCard words={base} skipped={!!settings.skipFoundation} />}

      <p className="mb-3 text-xs text-pretty text-ink-500">
        Đây là nhóm từ vựng theo chủ đề để học từ, chưa phải bài học giao tiếp theo tình huống.
      </p>

      <div className="mb-3 flex flex-wrap gap-2" role="group" aria-label="Lọc theo trạng thái">
        {(
          [
            ['all', `Tất cả (${stats.total})`],
            ['new', `Chưa học (${stats.total - started})`],
            ['learning', `${STATUS_LABEL.learning} (${stats.learning})`],
            ['mastered', `${STATUS_LABEL.mastered} (${stats.mastered})`],
            ['known', `${STATUS_LABEL.known} (${stats.known})`],
          ] as [Filter, string][]
        ).map(([f, label]) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={cx(
              'rounded-full border-[1.5px] border-edge px-3 py-1 text-sm font-semibold tabular-nums',
              filter === f ? 'bg-ink-900 text-white dark:bg-ink-100 dark:text-ink-950' : 'bg-white hover:bg-ink-100 dark:bg-ink-900 dark:hover:bg-ink-800',
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <p className="rounded-2xl border-[1.5px] border-dashed border-ink-300 p-6 text-center text-sm text-ink-500 dark:border-ink-700">Không có từ nào ở trạng thái này.</p>
      ) : (
        <ul className="grid gap-2 sm:grid-cols-2">
          {shown.slice(0, limit).map((w) => (
            <li key={w.id}>
              <Link to={`/library/words/${encodeURIComponent(w.id)}`} className="flex items-center gap-3 rounded-2xl border-[1.5px] border-ink-200 bg-white px-3.5 py-2.5 transition hover:border-edge dark:border-ink-800 dark:bg-ink-900">
                <span className="min-w-0 flex-1">
                  <span className={cx('block truncate font-semibold', language === 'zh' && 'text-lg')}>
                    {language === 'zh' ? <ChineseText text={w.word} ruby={false} /> : w.word}
                    {w.pos[0] && <span className="ml-1.5 text-xs font-normal text-ink-400 italic">{posLabel(w.pos.slice(0, 1), language)}</span>}
                  </span>
                  <span className="block truncate text-sm text-ink-500">{meaningOf(w)}</span>
                </span>
                <StatusBadge w={w} />
                <ChevronRight className="size-4 shrink-0 text-ink-400" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      )}
      {shown.length > limit && (
        <div className="mt-4 text-center">
          <Button variant="secondary" onClick={() => setLimit((l) => l + 120)}>
            Xem thêm ({(shown.length - limit).toLocaleString('vi-VN')})
          </Button>
        </div>
      )}
    </>
  )
}

/** Gợi ý "Nền tảng đề xuất": từ nền dùng chung mọi chủ đề, xen vào phiên chủ đề; bỏ qua được. */
function FoundationCard({ words, skipped }: { words: WordCard[]; skipped: boolean }) {
  const done = words.filter((w) => wordStatus(w) !== 'new').length
  const left = words.filter(isNewWord).length
  const [open, setOpen] = useState(false)
  return (
    <Card className="mb-5 space-y-2">
      <h2 className="flex items-center gap-2 font-bold">
        <Layers className="size-5 text-brand-500" aria-hidden /> Nền tảng đề xuất
        <span className="ml-auto text-sm font-medium text-ink-500 tabular-nums">
          {done}/{words.length} đã học
        </span>
      </h2>
      <p className="text-sm text-pretty text-ink-600 dark:text-ink-400">
        {words.length} từ nền (hỏi, phủ định, nối câu, “có thể/nên”…) giúp hiểu và tự đặt câu ở mọi chủ đề. Đây là gợi ý, không bắt buộc.{' '}
        {skipped
          ? 'Bạn đang bỏ qua gợi ý này.'
          : left > 0
            ? 'Phiên chủ đề xen 1 từ nền sau mỗi 2 từ chủ đề, trong cùng thời gian học hôm nay. Từ đã học ở nơi khác được tính luôn.'
            : 'Bạn đã học hoặc đã biết hết các từ nền ở cấp này.'}
      </p>
      <div className="flex flex-wrap gap-2">
        {left > 0 && (
          <Button variant="ghost" className="px-3 py-1.5 text-sm" onClick={() => saveSettings({ skipFoundation: !skipped })}>
            {skipped ? 'Học kèm từ nền' : 'Bỏ qua gợi ý này'}
          </Button>
        )}
        <Button variant="ghost" className="px-3 py-1.5 text-sm" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
          {open ? 'Thu gọn' : 'Xem danh sách'}
        </Button>
      </div>
      {open && (
        <ul className="flex flex-wrap gap-1.5">
          {words.map((w) => (
            <li key={w.id}>
              <Link to={`/library/words/${encodeURIComponent(w.id)}`} className={cx('inline-block rounded-lg border-[1.5px] px-2 py-0.5 text-sm', wordStatus(w) === 'new' ? 'border-ink-200 dark:border-ink-700' : 'border-jade-500 bg-jade-100 dark:bg-jade-500/15')} title={meaningOf(w)}>
                {w.word}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}

function StatusBadge({ w }: { w: WordCard }) {
  const st = wordStatus(w)
  if (st === 'new') return <Badge tone="slate">{w.suspended ? 'Tạm ngưng' : 'Chưa học'}</Badge>
  if (st === 'known') return <Badge tone="emerald">{STATUS_LABEL.known}</Badge>
  if (st === 'mastered') return <Badge tone="amber">{STATUS_LABEL.mastered}</Badge>
  // Đang học: hiện bậc trên thang 5 bậc
  return <Badge tone="indigo">{LADDER_LABEL[w.ladderLevel]}</Badge>
}

function Num({ value, label }: { value: number; label: string }) {
  return (
    <div className="mb-4">
      <p className="font-display text-3xl leading-none tabular-nums">{value.toLocaleString('vi-VN')}</p>
      <p className="mt-1 text-xs font-medium text-ink-500">{label}</p>
    </div>
  )
}
