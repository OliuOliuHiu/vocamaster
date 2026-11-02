import { NavLink, Outlet } from 'react-router'
import { BarChart3, BookOpen, GraduationCap, Home, Library, Plus, Settings, WifiOff } from 'lucide-react'
import { useOnline } from '@/hooks/useOnline'
import { cx } from './ui'
import { LookupProvider } from '@/features/lookup/LookupProvider'

const NAV = [
  { to: '/', label: 'Trang chủ', icon: Home, end: true },
  { to: '/hoc', label: 'Học', icon: GraduationCap },
  { to: '/them', label: 'Thêm', icon: Plus },
  { to: '/kho', label: 'Kho', icon: Library },
  { to: '/thong-ke', label: 'Thống kê', icon: BarChart3 },
]

export function Layout() {
  const online = useOnline()
  return (
    <div className="min-h-dvh md:flex">
      {/* Sidebar — máy tính */}
      <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col border-r border-slate-200 bg-white px-4 py-6 md:flex dark:border-slate-800 dark:bg-slate-900">
        <Brand />
        <nav className="mt-8 flex flex-1 flex-col gap-1" aria-label="Điều hướng chính">
          {NAV.map((item) => (
            <SideLink key={item.to} {...item} />
          ))}
        </nav>
        <SideLink to="/cai-dat" label="Cài đặt" icon={Settings} />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Header — điện thoại */}
        <header className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200/70 bg-slate-50/90 px-4 py-3 backdrop-blur md:hidden dark:border-slate-800 dark:bg-slate-950/90">
          <Brand />
          <NavLink
            to="/cai-dat"
            className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Cài đặt"
          >
            <Settings className="size-5" />
          </NavLink>
        </header>

        {!online && (
          <p role="status" className="flex items-center justify-center gap-2 bg-amber-100 px-4 py-2 text-center text-sm text-amber-900 dark:bg-amber-500/15 dark:text-amber-100">
            <WifiOff className="size-4 shrink-0" /> Đang offline — vẫn học và ôn bình thường. Nhận dạng giọng nói, AI và tìm ảnh online tạm không dùng được.
          </p>
        )}
        <main className="mx-auto w-full max-w-4xl flex-1 px-4 pt-6 pb-28 md:px-8 md:pt-10 md:pb-10">
          <LookupProvider>
            <Outlet />
          </LookupProvider>
        </main>
      </div>

      {/* Thanh điều hướng dưới — điện thoại */}
      <nav
        className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden dark:border-slate-800 dark:bg-slate-900/95"
        aria-label="Điều hướng chính"
      >
        {NAV.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              cx(
                'flex flex-col items-center gap-1 py-2.5 text-xs font-medium',
                isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-500',
              )
            }
          >
            {to === '/them' ? (
              <span className="-mt-5 grid size-12 place-items-center rounded-2xl bg-indigo-500 text-white shadow-lg shadow-indigo-500/40">
                <Icon className="size-6" />
              </span>
            ) : (
              <Icon className="size-6" />
            )}
            {label}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}

function Brand() {
  return (
    <NavLink to="/" className="flex items-center gap-2.5">
      <span className="grid size-9 place-items-center rounded-xl bg-indigo-500 text-white shadow-md shadow-indigo-500/30">
        <BookOpen className="size-5" aria-hidden />
      </span>
      <span className="text-lg font-bold tracking-tight">VocaMaster</span>
    </NavLink>
  )
}

function SideLink({ to, label, icon: Icon, end }: { to: string; label: string; icon: typeof Home; end?: boolean }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        cx(
          'flex items-center gap-3 rounded-xl px-3 py-2.5 font-medium transition-colors',
          isActive
            ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300'
            : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800',
        )
      }
    >
      <Icon className="size-5" aria-hidden />
      {label}
    </NavLink>
  )
}
