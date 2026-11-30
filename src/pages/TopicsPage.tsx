import { useEffect } from 'react'
import { Link } from 'react-router'
import { useLiveQuery } from 'dexie-react-hooks'
import { ArrowLeft, Database } from 'lucide-react'
import type { Language } from '@/lib/data-schema'
import { saveSettings, useSettings } from '@/lib/settings'
import { EmptyState, PageHeader, ProgressBar, cx } from '@/components/ui'
import { THEMES } from '@/features/topics/themes'
import { themeState, topicOverview } from '@/features/topics/store'
import { topicDetailHref } from '@/features/topics/links'
import { ThemeIcon } from '@/features/topics/ThemeIcon'

const LANG_LABEL: Record<Language, string> = { en: 'Tiếng Anh', zh: 'Tiếng Trung' }

/** Khám phá 12 chủ đề: chọn ngôn ngữ, cấp, rồi chủ đề. Số liệu lấy từ các bộ đang bật. */
export default function TopicsPage() {
  const settings = useSettings()
  const choice = settings.topicChoice
  const language: Language = choice?.language ?? 'en'
  const overview = useLiveQuery(() => topicOverview(language, choice?.level), [language, choice?.level])

  // Lựa chọn đã lưu không còn hợp lệ (bộ bị tắt, ngôn ngữ chưa có dữ liệu): chuyển sang lựa chọn có dữ liệu
  useEffect(() => {
    if (!overview) return
    if (overview.languages.length && !overview.languages.includes(language)) {
      void saveSettings({ topicChoice: { language: overview.languages[0] } })
    } else if (overview.levels.length && (!choice?.level || !overview.levels.includes(choice.level))) {
      void saveSettings({ topicChoice: { ...choice, language, level: overview.levels[0] } })
    }
  }, [overview, language, choice])

  const header = (
    <>
      <Link to="/learn" className="mb-3 inline-flex items-center gap-1 text-sm font-semibold text-ink-500 hover:text-ink-800 dark:hover:text-ink-200">
        <ArrowLeft className="size-4" /> Học
      </Link>
      <PageHeader title="Chủ đề" subtitle="Chọn ngôn ngữ, cấp độ rồi một chủ đề để học từ mới. Thẻ đến hạn vẫn được ôn theo lịch chung." />
    </>
  )

  if (!overview) return header
  if (!overview.languages.length) {
    return (
      <>
        {header}
        <EmptyState icon={<Database />} title="Chưa có bộ dữ liệu nào đang bật">
          Bật một bộ (vd. Tiếng Anh A2 hoặc HSK 1) trong{' '}
          <Link to="/settings/decks" className="font-semibold text-brand-700 hover:underline dark:text-brand-300">
            Cài đặt → Bộ dữ liệu
          </Link>{' '}
          để xem từ theo chủ đề.
        </EmptyState>
      </>
    )
  }

  const level = choice?.level && overview.levels.includes(choice.level) ? choice.level : overview.levels[0]
  const pick = (patch: { language?: Language; level?: string }) =>
    saveSettings({ topicChoice: { ...choice, language, level, ...patch, ...(patch.language && patch.language !== language ? { level: undefined } : {}) } })

  return (
    <>
      {header}

      <div className="mb-5 space-y-3">
        <div className="flex gap-2" role="group" aria-label="Ngôn ngữ">
          {(['en', 'zh'] as const).map((l) => {
            const has = overview.languages.includes(l)
            return (
              <button
                key={l}
                disabled={!has}
                onClick={() => pick({ language: l })}
                aria-pressed={l === language}
                title={has ? undefined : 'Chưa bật bộ nào của ngôn ngữ này'}
                className={cx(
                  'rounded-full border-[1.5px] px-4 py-2 text-sm font-bold transition',
                  l === language ? 'border-edge bg-ink-900 text-white dark:bg-ink-100 dark:text-ink-950' : 'border-edge bg-white hover:bg-ink-100 dark:bg-ink-900 dark:hover:bg-ink-800',
                  !has && 'cursor-not-allowed border-dashed opacity-45',
                )}
              >
                {LANG_LABEL[l]}
              </button>
            )
          })}
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Cấp độ">
          {overview.levels.map((lv) => (
            <button
              key={lv}
              onClick={() => pick({ level: lv })}
              aria-pressed={lv === level}
              className={cx(
                'min-w-14 rounded-xl border-[1.5px] border-edge px-3 py-1.5 text-sm font-bold tabular-nums transition',
                lv === level ? 'bg-sun-300 text-ink-950 shadow-[0_2px_0_var(--color-edge)]' : 'bg-white hover:bg-ink-100 dark:bg-ink-900 dark:hover:bg-ink-800',
              )}
            >
              {lv}
            </button>
          ))}
        </div>
        <p className="text-xs text-ink-500">
          Chỉ hiện cấp của các bộ đang bật.{' '}
          <Link to="/settings/decks" className="font-semibold text-brand-700 hover:underline dark:text-brand-300">
            Bật thêm bộ
          </Link>
        </p>
      </div>

      <ul className="grid gap-3 sm:grid-cols-2">
        {THEMES.map((t) => {
          const st = overview.themes.find((x) => x.theme === t.id)!
          const started = st.learning + st.mastered + st.known
          const body = (
            <>
              <span className="flex items-start gap-3">
                <ThemeIcon theme={t.id} muted={st.total === 0} />
                <span className="min-w-0 flex-1">
                  <span className="block leading-tight font-bold">{t.title}</span>
                  <span className="mt-0.5 block text-sm text-ink-600 dark:text-ink-400">{t.description}</span>
                </span>
              </span>
              {st.total === 0 ? (
                <span className="mt-3 block text-sm font-medium text-ink-500">Chưa có từ nào ở cấp {level}</span>
              ) : (
                <span className="mt-3 block">
                  <span className="mb-1.5 flex items-baseline justify-between text-sm">
                    <span className="font-semibold tabular-nums">{st.total.toLocaleString('vi-VN')} từ</span>
                    <span className="text-ink-500 tabular-nums">
                      {themeState(st) === 'done' ? 'Đã học hết' : themeState(st) === 'blocked' ? `${st.blocked} từ tạm ngưng/thiếu dữ liệu` : `${started.toLocaleString('vi-VN')} đã học`}
                      {st.due > 0 && ` · ${st.due} đến hạn`}
                    </span>
                  </span>
                  <ProgressBar value={started / st.total} label={`Tiến độ chủ đề ${t.title}`} tone={themeState(st) === 'done' ? 'jade' : 'brand'} />
                </span>
              )}
            </>
          )
          const last = choice?.theme === t.id
          return (
            <li key={t.id}>
              {st.total === 0 ? (
                // Chủ đề rỗng ở cấp này: không mở ra trang trống
                <div className="h-full rounded-[1.25rem] border-[1.5px] border-dashed border-ink-300 bg-white/50 p-4 opacity-70 dark:border-ink-700 dark:bg-ink-900/40" aria-disabled>
                  {body}
                </div>
              ) : (
                <Link
                  to={topicDetailHref({ theme: t.id, language, level })}
                  onClick={() => saveSettings({ topicChoice: { language, level, theme: t.id } })}
                  className={cx('pressable block h-full rounded-[1.25rem] bg-white p-4 hover:-translate-y-0.5 dark:bg-ink-900', last && 'ring-2 ring-sun-400 ring-offset-2 ring-offset-ink-50 dark:ring-offset-ink-950')}
                >
                  {body}
                  {last && <span className="mt-2 block text-xs font-bold text-seal-600 dark:text-seal-400">Học gần đây</span>}
                </Link>
              )}
            </li>
          )
        })}
      </ul>

      {overview.unclassified > 0 && (
        <p className="mt-5 text-sm text-pretty text-ink-500">
          {overview.unclassified.toLocaleString('vi-VN')}/{overview.total.toLocaleString('vi-VN')} từ ở cấp {level} chưa thuộc chủ đề nào (chủ yếu là hư từ, từ trừu tượng và từ giao tiếp chung). Các từ này vẫn có trong Kho và trong phiên học chung.
        </p>
      )}
    </>
  )
}
