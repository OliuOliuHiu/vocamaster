import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'
import { useLiveQuery } from 'dexie-react-hooks'
import { ArrowLeft, ArrowUpRight, ArrowDownRight, ChevronRight, Play } from 'lucide-react'
import { db } from '@/db/db'
import type { Language } from '@/lib/data-schema'
import { useDefaultLanguage } from '@/hooks/useDefaultLanguage'
import { Button, Card, EmptyState, PageHeader, ProgressBar, cx } from '@/components/ui'
import { Mascot } from '@/components/Mascot'
import { THEMES, themeById, type ThemeId } from '@/features/topics/themes'
import { ThemeIcon } from '@/features/topics/ThemeIcon'
import { defaultLevel, estimateSeconds, formatDuration, levelSuggestion, todayLesson } from '@/features/dictation/lesson'
import { isSnoozed, loadLessons, setDictationLevel, snoozeSuggestion, usableProgress, useDictationState, type DictationState } from '@/features/dictation/store'
import { YouTubeTab } from '@/features/dictation/YouTubeTab'
import { KIND_LABEL, KIND_SHORT, levelLabel, levelsOf, type DictationLesson, type DictationLevel } from '@/features/dictation/types'

const LANGS: { id: Language; label: string }[] = [
  { id: 'zh', label: 'Tiếng Trung' },
  { id: 'en', label: 'Tiếng Anh' },
]

export default function DictationPage() {
  const navigate = useNavigate()
  const fallbackLang = useDefaultLanguage()
  const [pickedLang, setLang] = useState<Language | null>(null)
  const lang = pickedLang ?? fallbackLang
  const [params, setParams] = useSearchParams()
  const tab = params.get('tab') === 'youtube' ? 'youtube' : 'levels'
  const setTab = (t: 'levels' | 'youtube') => setParams(t === 'youtube' ? { tab: t } : {}, { replace: true })
  const [theme, setTheme] = useState<ThemeId | 'all'>('all')
  const [status, setStatus] = useState<StatusFilter>('all')
  const state = useDictationState()
  const deckLevels = useLiveQuery(async () => (await db.decks.toArray()).filter((d) => d.enabled && d.source === 'builtin' && d.language === lang).map((d) => d.level), [lang])
  const [lessons, setLessons] = useState<DictationLesson[] | null>(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    setLessons(null)
    setError(false)
    loadLessons(lang).then(setLessons, () => setError(true))
  }, [lang])

  const level: DictationLevel = state?.levels[lang] ?? defaultLevel(lang, deckLevels ?? [])
  const progress = state?.lessons ?? {}
  const atLevel = useMemo(() => (lessons ?? []).filter((l) => l.level === level), [lessons, level])
  const byTheme = theme === 'all' ? atLevel : atLevel.filter((l) => l.theme === theme)
  const shown = byTheme.filter((l) => matchStatus(status, l, state))
  const themesHere = new Set(atLevel.map((l) => l.theme))
  const today = todayLesson(atLevel, progress)
  const doneCount = atLevel.filter((l) => progress[l.id]).length
  const suggestion = state && lessons ? levelSuggestion(lang, level, lessons, progress) : null
  const showSuggestion = suggestion && state && !isSnoozed(state, level)
  const countAt = (lv: DictationLevel) => (lessons ?? []).filter((l) => l.level === lv).length

  const pickLevel = (lv: DictationLevel) => {
    setTheme('all')
    setStatus('all')
    void setDictationLevel(lang, lv)
  }

  return (
    <>
      <Link to="/learn" className="mb-4 inline-flex items-center gap-1 text-sm text-ink-500 hover:text-brand-600">
        <ArrowLeft className="size-4" /> Học
      </Link>
      <PageHeader title="Chép chính tả" subtitle="Nghe từng câu, gõ lại, app chấm từng chữ. Mỗi ngày một bài vừa sức." />

      <div className="mb-5 grid grid-cols-2 gap-1 rounded-2xl border-[1.5px] border-edge bg-ink-100 p-1 dark:bg-ink-900" role="tablist" aria-label="Nguồn bài nghe">
        {(
          [
            ['levels', 'Bài theo cấp'],
            ['youtube', 'Video YouTube'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={cx('rounded-xl py-2.5 font-bold transition', tab === id ? 'border-[1.5px] border-edge bg-white shadow-[0_2px_0_var(--color-edge)] dark:bg-ink-800' : 'border-[1.5px] border-transparent text-ink-600 dark:text-ink-400')}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mb-3 flex gap-2">
        {LANGS.map((l) => (
          <button
            key={l.id}
            onClick={() => (setLang(l.id), setTheme('all'))}
            aria-pressed={lang === l.id}
            className={cx('flex-1 rounded-2xl border-[1.5px] border-edge py-2.5 font-bold transition', lang === l.id ? 'bg-ink-900 text-ink-50 dark:bg-ink-100 dark:text-ink-900' : 'bg-white dark:bg-ink-900')}
          >
            {l.label}
          </button>
        ))}
      </div>

      {tab === 'youtube' ? (
        <YouTubeTab language={lang} />
      ) : (
        <>
          <div className="-mx-1 mb-4 flex gap-2 overflow-x-auto px-1 pt-1 pb-2" role="radiogroup" aria-label="Cấp độ">
            {levelsOf(lang).map((lv) => {
              const n = countAt(lv)
              const on = lv === level
              return (
                <button
                  key={lv}
                  role="radio"
                  aria-checked={on}
                  onClick={() => pickLevel(lv)}
                  className={cx(
                    'flex min-w-[4.5rem] shrink-0 flex-col items-center rounded-2xl border-[1.5px] border-edge px-3 py-2 transition',
                    on ? 'bg-brand-600 text-white shadow-[0_3px_0_var(--color-edge)]' : 'bg-white dark:bg-ink-900',
                  )}
                >
                  <span className="font-bold">{levelLabel(lv)}</span>
                  <span className={cx('text-xs font-semibold', on ? 'text-white/85' : 'text-ink-500')}>{lessons ? (n ? `${n} bài` : 'Chưa có') : '…'}</span>
                </button>
              )
            })}
          </div>

          {showSuggestion && suggestion && (
            <Card className="mb-4 flex items-center gap-3 bg-jade-100 dark:bg-jade-500/15">
              {suggestion.direction === 'up' ? <ArrowUpRight className="size-6 shrink-0" /> : <ArrowDownRight className="size-6 shrink-0" />}
              <div className="min-w-0 flex-1">
                <p className="font-bold">
                  {suggestion.direction === 'up' ? `Em làm tốt lắm! Thử lên ${levelLabel(suggestion.level)} không?` : `Bài hơi khó? Thử ${levelLabel(suggestion.level)} hoặc chế độ điền từ.`}
                </p>
                <p className="text-sm text-ink-600 dark:text-ink-300">Mấy bài gần nhất trung bình {Math.round(suggestion.average * 100)}%.</p>
                <div className="mt-2 flex gap-2">
                  <Button className="py-1.5 text-sm" onClick={() => pickLevel(suggestion.level)}>
                    {suggestion.direction === 'up' ? 'Lên cấp' : 'Đổi cấp'}
                  </Button>
                  <Button variant="ghost" className="py-1.5 text-sm" onClick={() => void snoozeSuggestion(level)}>
                    Để sau
                  </Button>
                </div>
              </div>
            </Card>
          )}

          {error ? (
            <EmptyState mascot="sad" title="Chưa tải được bài">
              Kiểm tra kết nối mạng rồi mở lại trang này.
            </EmptyState>
          ) : !lessons ? (
            <p className="py-16 text-center text-ink-500">Đang tải bài…</p>
          ) : !atLevel.length ? (
            <EmptyState mascot="empty_box" title={`${levelLabel(level)} chưa có bài`}>
              Bài cho cấp này đang được viết thêm. Em thử cấp khác nhé.
            </EmptyState>
          ) : (
            <>
              {today && (
                <button
                  onClick={() => navigate(`/learn/dictation/${today.id}`)}
                  className="pressable mb-4 flex w-full flex-col gap-2 rounded-[1.375rem] bg-sun-300 p-4 text-left text-ink-950 [--press:4px] hover:-translate-y-0.5"
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold tracking-[0.12em] uppercase">Bài hôm nay · {levelLabel(level)}</span>
                    <span className="rounded-full border-[1.5px] border-edge bg-white px-2 py-0.5 text-xs font-bold">{themeById(today.theme).title}</span>
                  </span>
                  <span className="flex items-center gap-3">
                    <span className="min-w-0 flex-1">
                      <span className={cx('block text-2xl leading-tight font-bold', lang === 'zh' && 'font-zh')}>{today.title}</span>
                      <span className="block font-semibold text-ink-700">{today.titleVi}</span>
                    </span>
                    <span className="grid size-14 shrink-0 place-items-center rounded-full bg-ink-950 text-sun-300">
                      <Play className="size-6 fill-current" />
                    </span>
                  </span>
                  <span className="text-sm font-semibold text-ink-700">
                    {KIND_LABEL[today.kind]}
                    {today.lines.some((l) => l.speaker === 'B') && ' · 2 người'} · {formatDuration(estimateSeconds(today))} · {today.lines.length} câu
                    {usableProgress(state, today) ? ` · đang làm dở` : progress[today.id] && ` · lần trước ${Math.round(progress[today.id]!.best * 100)}%`}
                  </span>
                </button>
              )}

              <div className="mb-4">
                <p className="mb-1.5 flex justify-between text-sm font-bold">
                  <span>Tiến độ {levelLabel(level)}</span>
                  <span className="text-ink-500">
                    đã xong {doneCount}/{atLevel.length} bài
                  </span>
                </p>
                <ProgressBar value={doneCount / atLevel.length} tone="jade" label={`Tiến độ ${levelLabel(level)}`} />
              </div>

              <div className="-mx-1 mb-3 flex gap-2 overflow-x-auto px-1 pb-1" role="radiogroup" aria-label="Chủ đề">
                <ThemeChip on={theme === 'all'} onClick={() => setTheme('all')} label="Tất cả" />
                {THEMES.filter((t) => themesHere.has(t.id)).map((t) => (
                  <ThemeChip key={t.id} on={theme === t.id} onClick={() => setTheme(t.id)} label={t.title} />
                ))}
              </div>

              <section className="mb-6 flex flex-col gap-2.5">
                <h2 className="font-display text-xl">Tất cả bài {levelLabel(level)}</h2>
                <div className="-mx-1 overflow-x-auto px-1 pb-0.5">
                  <div className="flex w-max gap-1 rounded-full border-[1.5px] border-edge bg-white p-0.5 dark:bg-ink-900" role="radiogroup" aria-label="Lọc theo trạng thái">
                    {STATUS_FILTERS.map((f) => {
                      const count = byTheme.filter((l) => matchStatus(f.id, l, state)).length
                      return (
                        <button
                          key={f.id}
                          role="radio"
                          aria-checked={status === f.id}
                          onClick={() => setStatus(f.id)}
                          disabled={f.id !== 'all' && !count}
                          className={cx(
                            'rounded-full px-2.5 py-1 text-xs font-bold whitespace-nowrap disabled:opacity-40',
                            status === f.id ? 'bg-ink-950 text-white dark:bg-white dark:text-ink-950' : 'text-ink-600 dark:text-ink-300',
                          )}
                        >
                          {f.label}
                          {f.id !== 'all' && count > 0 && <span className="ml-1 tabular-nums opacity-70">{count}</span>}
                        </button>
                      )
                    })}
                  </div>
                </div>
                {shown.map((l) => {
                  const doing = usableProgress(state, l)
                  return <LessonRow key={l.id} lesson={l} score={progress[l.id]?.best} isToday={l.id === today?.id} doing={doing && [doing.grades.filter(Boolean).length, doing.n]} />
                })}
                {!shown.length && <p className="py-4 text-center text-sm text-ink-500">Không có bài nào ở mục này.</p>}
              </section>
            </>
          )}
          <p className="mb-4 flex items-center gap-3 text-sm text-ink-500">
            <Mascot name="listening" motion="none" className="w-14 shrink-0" />
            App đọc bằng giọng có sẵn trong máy. Trên iPhone, tải giọng “Nâng cao” trong Cài đặt › Trợ năng › Nội dung được đọc › Giọng nói để nghe tự nhiên hơn.
          </p>
        </>
      )}
    </>
  )
}

function ThemeChip({ on, onClick, label }: { on: boolean; onClick: () => void; label: string }) {
  return (
    <button
      role="radio"
      aria-checked={on}
      onClick={onClick}
      className={cx('shrink-0 rounded-full border-[1.5px] border-edge px-3 py-1.5 text-sm font-semibold whitespace-nowrap', on ? 'bg-sun-300 text-ink-950' : 'bg-white dark:bg-ink-900')}
    >
      {label}
    </button>
  )
}

type StatusFilter = 'all' | 'new' | 'doing' | 'done' | 'weak'
const STATUS_FILTERS: { id: StatusFilter; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'new', label: 'Chưa làm' },
  { id: 'doing', label: 'Đang làm' },
  { id: 'done', label: 'Đã làm' },
  { id: 'weak', label: 'Điểm thấp' },
]

/** Điểm thấp = dưới 80%, nên làm lại */
function matchStatus(f: StatusFilter, lesson: DictationLesson, state: DictationState | undefined): boolean {
  const result = state?.lessons[lesson.id]
  const doing = !!usableProgress(state, lesson)
  if (f === 'new') return !result && !doing
  if (f === 'doing') return doing
  if (f === 'done') return !!result
  if (f === 'weak') return !!result && result.best < 0.8
  return true
}

function LessonRow({ lesson, score, isToday, doing }: { lesson: DictationLesson; score?: number; isToday: boolean; doing?: [number, number] }) {
  const status = doing ? `Đang làm ${doing[0]}/${doing[1]}` : score !== undefined ? `${Math.round(score * 100)}%` : isToday ? 'Hôm nay' : 'Mới'
  const tone = doing ? 'bg-sun-300' : score !== undefined ? (score >= 0.8 ? 'bg-jade-300' : score >= 0.5 ? 'bg-sun-200' : 'bg-seal-200') : isToday ? 'bg-sun-300' : 'bg-white dark:bg-ink-800'
  return (
    <Link to={`/learn/dictation/${lesson.id}`} className="flex items-center gap-3 rounded-[1.25rem] border-[1.5px] border-edge bg-white px-3.5 py-3 transition hover:-translate-y-0.5 dark:bg-ink-900">
      <ThemeIcon theme={lesson.theme} />
      <span className="min-w-0 flex-1">
        <span className={cx('block truncate font-bold', lesson.language === 'zh' && 'font-zh text-lg')}>{lesson.title}</span>
        <span className="block truncate text-sm text-ink-600 dark:text-ink-400">
          {lesson.titleVi} · {KIND_SHORT[lesson.kind]} · {formatDuration(estimateSeconds(lesson))}
        </span>
      </span>
      <span className={cx('shrink-0 rounded-full border-[1.5px] border-edge px-2.5 py-0.5 text-xs font-extrabold whitespace-nowrap text-ink-950', tone)}>{status}</span>
      <ChevronRight className="size-5 shrink-0 text-ink-400" aria-hidden />
    </Link>
  )
}
