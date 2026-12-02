import { NavLink, Outlet, useLocation } from 'react-router'
import { BarChart3, BookOpenCheck, CircleHelp, GraduationCap, Home, Library, Plus, Settings, WifiOff } from 'lucide-react'
import { useOnline } from '@/hooks/useOnline'
import { cx } from './ui'
import { LookupProvider } from '@/features/lookup/LookupProvider'
import { useStudyReminder } from '@/features/reminder/useStudyReminder'
import { AutoBackupBanner, BackupNudge, useAutoBackup } from '@/features/backup/useAutoBackup'
import { SyncNudge, SyncWelcome, useSyncNudge, useWelcomeGate } from '@/sync/SyncWelcome'
import { useSync } from '@/sync/useSync'
import { shouldNudgeBackup } from '@/features/backup/autoBackup'
import { useSettings } from '@/lib/settings'
import { useProgress, type Progress } from '@/features/stats/useProgress'
import { RankSeal, StreakFlame, XpBar } from './Reward'

const NAV = [
  { to: '/', label: 'Trang chủ', icon: Home, end: true },
  { to: '/learn', label: 'Học', icon: GraduationCap },
  { to: '/add', label: 'Thêm', icon: Plus },
  { to: '/library', label: 'Kho', icon: Library },
  { to: '/stats', label: 'Thống kê', icon: BarChart3 },
]

export function Layout() {
  const online = useOnline()
  useStudyReminder()
  const backup = useAutoBackup()
  const progress = useProgress()
  const settings = useSettings()
  // Luồng làm quen: ẩn thanh điều hướng để người mới không lỡ tay rời đi giữa chừng
  const focus = useLocation().pathname === '/onboarding'
  const gate = useWelcomeGate()
  const syncNudge = useSyncNudge()
  const synced = !!useSync().status.loggedIn
  if (gate === 'welcome') return <SyncWelcome />
  if (gate === 'wait') return <div className="min-h-dvh" />
  return (
    <div className="min-h-dvh md:flex">
      {/* Sidebar — máy tính */}
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r-[1.5px] border-edge bg-ink-100/70 px-4 py-6 md:flex dark:bg-ink-900/60">
        <div className="px-2">
          <Brand />
        </div>
        <nav className="mt-9 flex flex-1 flex-col gap-1.5" aria-label="Điều hướng chính">
          {NAV.map((item) => (
            <SideLink key={item.to} {...item} />
          ))}
        </nav>
        {progress && <ProgressCard progress={progress} />}
        <div className="mt-4 flex flex-col gap-1 border-t-[1.5px] border-dashed border-ink-300 pt-3 dark:border-ink-700">
          <SideLink to="/guide" label="Hướng dẫn" icon={CircleHelp} quiet />
          <SideLink to="/settings" label="Cài đặt" icon={Settings} quiet />
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Header — điện thoại */}
        <header className="sticky top-0 z-10 flex items-center justify-between gap-2 border-b-[1.5px] border-edge bg-ink-50/95 px-4 py-2 backdrop-blur-xl md:hidden dark:bg-ink-950/95">
          <Brand compact />
          <div className="flex items-center gap-1.5">
            {progress && (
              <>
                <NavLink to="/stats" className="flex h-9 items-center gap-1 rounded-full border-[1.5px] border-edge bg-white px-2.5 text-sm font-bold tabular-nums dark:bg-ink-900" aria-label={`Chuỗi ${progress.streak} ngày`}>
                  <StreakFlame on={progress.streak > 0 && progress.studiedToday} className={cx('size-4', progress.streak > 0 && !progress.studiedToday && '!text-seal-400')} />
                  {progress.streak}
                </NavLink>
                <NavLink to="/stats" className="flex h-9 items-center gap-1.5 rounded-full border-[1.5px] border-edge bg-sun-300 px-2.5 text-sm font-bold text-ink-950 tabular-nums" aria-label={`Cấp ${progress.level.level}, ${progress.level.title}`}>
                  <span className="font-zh-display leading-none text-seal-600" aria-hidden>{progress.level.mark}</span>
                  {progress.level.level}
                </NavLink>
              </>
            )}
            <NavLink
              to="/settings"
              className={({ isActive }) =>
                cx('grid size-9 place-items-center rounded-full transition', isActive ? 'bg-ink-900 text-white dark:bg-ink-100 dark:text-ink-900' : 'text-ink-600 hover:bg-ink-200/60 dark:text-ink-300 dark:hover:bg-ink-800')
              }
              aria-label="Cài đặt"
            >
              <Settings className="size-5" />
            </NavLink>
          </div>
        </header>

        {!online && (
          <p role="status" className="flex items-center justify-center gap-2 border-b-[1.5px] border-edge bg-sun-200 px-4 py-2 text-center text-sm font-medium text-ink-950 dark:bg-sun-500/15 dark:text-sun-200">
            <WifiOff className="size-4 shrink-0" /> Đang offline: vẫn học và ôn bình thường. Nhận dạng giọng nói, AI và tìm ảnh online tạm không dùng được.
          </p>
        )}
        {backup.pending ? (
          <AutoBackupBanner state={backup} />
        ) : syncNudge.show ? (
          <SyncNudge learned={syncNudge.learned} />
        ) : (
          // Đã đồng bộ lên tài khoản thì không cần nhắc sao lưu thủ công
          !synced && progress && shouldNudgeBackup(settings, progress.perDay.size) && <BackupNudge />
        )}
        <main className={cx('mx-auto w-full max-w-4xl flex-1 px-4 pt-6 md:px-10 md:pt-12 md:pb-14', focus ? 'pb-10' : 'pb-32')}>
          <LookupProvider>
            <Outlet />
          </LookupProvider>
        </main>
      </div>

      {/* Thanh điều hướng dưới — điện thoại */}
      {!focus && <nav
        className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-20 grid grid-cols-5 rounded-[1.375rem] border-[1.5px] border-edge bg-white p-1.5 shadow-lift md:hidden dark:bg-ink-900"
        aria-label="Điều hướng chính"
      >
        {NAV.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              cx(
                'group flex flex-col items-center gap-0.5 rounded-2xl py-1 text-[0.68rem] transition',
                isActive ? 'font-bold text-ink-950 dark:text-white' : 'font-medium text-ink-500 dark:text-ink-400',
              )
            }
          >
            {({ isActive }) =>
              to === '/add' ? (
                <>
                  <span className="pressable grid size-11 place-items-center rounded-2xl bg-seal-500 text-white">
                    <Icon className="size-6" strokeWidth={2.8} />
                  </span>
                  <span className="sr-only">{label}</span>
                </>
              ) : (
                <>
                  <span
                    className={cx(
                      'grid h-8 w-13 place-items-center rounded-full border-[1.5px] transition duration-200 ease-spring',
                      isActive ? '-translate-y-0.5 border-edge bg-sun-300 text-ink-950 shadow-[0_2px_0_var(--color-edge)]' : 'border-transparent',
                    )}
                  >
                    <Icon className="size-5" strokeWidth={isActive ? 2.5 : 1.9} />
                  </span>
                  {label}
                </>
              )
            }
          </NavLink>
        ))}
      </nav>}
    </div>
  )
}

/** Dấu triện: ô vuông đỏ son, như con dấu đóng trên trang giấy. */
function Brand({ compact }: { compact?: boolean }) {
  return (
    <NavLink to="/" className="flex items-center gap-2.5" aria-label="VocaMaster, về trang chủ">
      <span className={cx('grid -rotate-6 place-items-center rounded-[0.7rem] border-[1.5px] border-edge bg-seal-500 text-white shadow-[0_2px_0_var(--color-edge)]', compact ? 'size-8' : 'size-10')}>
        <BookOpenCheck className={compact ? 'size-4.5' : 'size-5.5'} aria-hidden strokeWidth={2.4} />
      </span>
      <span className={cx('font-display leading-none', compact ? 'text-xl max-[380px]:hidden' : 'text-[1.6rem]')}>
        Voca<span className="text-brand-600 dark:text-brand-400">Master</span>
      </span>
    </NavLink>
  )
}

/** Thẻ cấp bậc ở sidebar: danh hiệu, thanh điểm, chuỗi ngày. Luôn nhìn thấy để có cớ quay lại. */
function ProgressCard({ progress }: { progress: Progress }) {
  const { level, streak, studiedToday } = progress
  return (
    <NavLink to="/stats" className="mt-4 block rounded-2xl border-[1.5px] border-edge bg-white p-3.5 shadow-card transition hover:-translate-y-0.5 dark:bg-ink-900">
      <div className="flex items-center gap-3">
        <RankSeal level={level} />
        <div className="min-w-0">
          <p className="font-display text-lg leading-tight">{level.title}</p>
          <p className="text-xs font-medium text-ink-500 tabular-nums">Cấp {level.level}</p>
        </div>
      </div>
      <XpBar level={level} className="mt-3" />
      <p className="mt-1.5 text-xs text-ink-500 tabular-nums">Còn {level.toNext.toLocaleString('vi-VN')} điểm lên cấp {level.level + 1}</p>
      <p className="mt-3 flex items-center gap-1.5 border-t-[1.5px] border-dashed border-ink-200 pt-3 text-sm font-bold dark:border-ink-700">
        <StreakFlame on={streak > 0 && studiedToday} className={cx('size-4.5', streak > 0 && !studiedToday && '!text-seal-400')} />
        {streak > 0 ? `${streak} ngày liên tiếp` : 'Chưa có chuỗi ngày'}
      </p>
    </NavLink>
  )
}

function SideLink({ to, label, icon: Icon, end, quiet }: { to: string; label: string; icon: typeof Home; end?: boolean; quiet?: boolean }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        cx(
          'relative flex items-center gap-3 rounded-xl border-[1.5px] px-3 font-semibold transition duration-150',
          quiet ? 'py-2 text-sm' : 'py-2.5',
          isActive
            ? 'border-edge bg-sun-300 text-ink-950 shadow-card'
            : 'border-transparent text-ink-600 hover:bg-ink-200/60 hover:text-ink-900 dark:text-ink-400 dark:hover:bg-ink-800/60 dark:hover:text-ink-100',
        )
      }
    >
      {({ isActive }) => (
        <>
          <Icon className="size-5" aria-hidden strokeWidth={isActive ? 2.4 : 1.9} />
          {label}
        </>
      )}
    </NavLink>
  )
}
