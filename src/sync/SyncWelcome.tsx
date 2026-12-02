/**
 * Màn chào lần đầu mở app (khi đã cấu hình đồng bộ): mời đăng nhập, có lối "Dùng không cần tài khoản".
 * Và lời nhắc nhỏ cho người đã bỏ qua, sau khi họ học được kha khá từ.
 */
import { useEffect, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { Cloud, Loader2, X } from 'lucide-react'
import { db } from '@/db/db'
import { Button, Card } from '@/components/ui'
import { EmailLoginForm } from './SyncDialogs'
import { markWelcomeDone, NUDGE_MIN_WORDS, nudgeSnoozed, snoozeNudge, useSync, welcomeDone } from './useSync'

/** 'welcome' = hiện màn chào thay cho app; 'wait' = đang kiểm tra đăng nhập; 'app' = vào app */
export function useWelcomeGate(): 'welcome' | 'wait' | 'app' {
  const { enabled, status } = useSync()
  const [done, setDone] = useState(welcomeDone)
  // Đã đăng nhập (vd. từ Cài đặt) và đã khớp xong: không cần màn chào nữa
  const settled = status.loggedIn && !status.restoring && status.phase !== 'first-sync' && status.phase !== 'off'
  useEffect(() => {
    if (!done && settled) {
      markWelcomeDone('login')
      setDone(true)
    }
  }, [done, settled])
  useEffect(() => {
    const l = () => setDone(welcomeDone())
    window.addEventListener('vocamaster-welcome', l)
    return () => window.removeEventListener('vocamaster-welcome', l)
  }, [])
  if (!enabled || done) return 'app'
  if (status.loggedIn === undefined) return 'wait'
  return settled ? 'app' : 'welcome'
}

export function SyncWelcome() {
  const { status } = useSync()
  const skip = () => {
    markWelcomeDone('skip')
    window.dispatchEvent(new Event('vocamaster-welcome'))
  }

  if (status.loggedIn) {
    // Vừa đăng nhập: đợi tải dữ liệu tài khoản (và các bộ từ tài khoản đang học) về máy này
    return (
      <Shell>
        <p className="flex items-center gap-2 text-lg font-semibold">
          <Loader2 className="size-5 animate-spin text-brand-500" /> Đang tải dữ liệu của bạn…
        </p>
        <p className="text-sm text-ink-500">{status.restoring ? `Đang tải ${status.restoring}` : `Đã đăng nhập: ${status.email}`}</p>
        {(status.phase === 'error' || status.phase === 'offline') && (
          <div className="space-y-2">
            <p className="text-sm text-seal-700 dark:text-seal-300">{status.phase === 'offline' ? 'Đang mất mạng. Dữ liệu sẽ tải về khi có mạng.' : `Lỗi đồng bộ: ${status.lastError ?? ''}`}</p>
            <Button variant="secondary" onClick={skip}>
              Vào app trước
            </Button>
          </div>
        )}
      </Shell>
    )
  }

  return (
    <Shell>
      <div className="space-y-2">
        <h1 className="text-3xl leading-tight md:text-4xl">Học ở đâu cũng giữ nguyên tiến độ</h1>
        <p className="text-ink-600 dark:text-ink-400">
          Đăng nhập để tiến độ học, từ bạn tự thêm và lịch ôn giống nhau trên điện thoại, máy tính và app cài trên màn hình chính. Đã học ở máy khác? Dùng lại email đó để tải tiến độ về.
        </p>
      </div>
      <EmailLoginForm autoFocus />
      <div className="border-t-[1.5px] border-dashed border-ink-300 pt-4 dark:border-ink-700">
        <button className="text-sm font-semibold text-brand-700 hover:underline dark:text-brand-300" onClick={skip}>
          Dùng không cần tài khoản
        </button>
        <p className="mt-1 text-xs text-ink-500">Tiến độ chỉ lưu trên trình duyệt này. Có thể đăng nhập sau trong Cài đặt.</p>
      </div>
    </Shell>
  )
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-dvh place-items-center bg-ink-50 px-4 py-10 dark:bg-ink-950">
      <Card className="w-full max-w-md space-y-5">
        <p className="flex items-center gap-2 font-semibold text-brand-700 dark:text-brand-300">
          <Cloud className="size-5" /> VocaMaster
        </p>
        {children}
      </Card>
    </div>
  )
}

/** Nhắc người đã chọn "Dùng không cần tài khoản" sau khi học được NUDGE_MIN_WORDS từ; tắt thì 7 ngày sau mới nhắc lại */
export function useSyncNudge(): { show: boolean; learned: number } {
  const { enabled, status } = useSync()
  const [snoozed, setSnoozed] = useState(nudgeSnoozed)
  useEffect(() => {
    const l = () => setSnoozed(nudgeSnoozed())
    window.addEventListener('vocamaster-sync-nudge', l)
    return () => window.removeEventListener('vocamaster-sync-nudge', l)
  }, [])
  const eligible = enabled && status.loggedIn === false && !snoozed
  const learned = useLiveQuery(() => (eligible ? db.words.where('ladderLevel').above(0).count() : 0), [eligible]) ?? 0
  return { show: eligible && welcomeDone() && learned >= NUDGE_MIN_WORDS, learned }
}

export function SyncNudge({ learned }: { learned: number }) {
  const { cloud } = useSync()
  const dismiss = () => {
    snoozeNudge()
    window.dispatchEvent(new Event('vocamaster-sync-nudge'))
  }
  return (
    <div role="status" className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 border-b border-brand-200/70 bg-brand-50 px-4 py-2 text-sm text-brand-900 dark:border-brand-500/20 dark:bg-brand-500/10 dark:text-brand-100">
      <Cloud className="size-4 shrink-0" aria-hidden />
      <span>Bạn đã học {learned} từ, nhưng tiến độ chỉ nằm trên máy này. Đăng nhập để không mất khi đổi máy.</span>
      <button className="font-semibold underline" onClick={() => void cloud?.login().catch(() => {})}>
        Đăng nhập
      </button>
      <button className="grid size-7 place-items-center rounded-lg hover:bg-brand-100 dark:hover:bg-brand-500/15" onClick={dismiss} aria-label="Để sau">
        <X className="size-4" />
      </button>
    </div>
  )
}
