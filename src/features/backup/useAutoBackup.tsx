import { useEffect, useState } from 'react'
import { HardDriveDownload, Loader2, X } from 'lucide-react'
import { Link } from 'react-router'
import { saveSettings, useSettings } from '@/lib/settings'
import { Button } from '@/components/ui'
import { backupWithGesture, runAutoBackup } from './autoBackup'

const SNOOZE_KEY = 'vm:backup-snoozed'

function snoozed() {
  try {
    return sessionStorage.getItem(SNOOZE_KEY) === '1'
  } catch {
    return false
  }
}

export interface AutoBackupState {
  pending: 'needs-permission' | 'needs-download' | null
  busy: boolean
  run: () => Promise<void>
  snooze: () => void
}

/** Khi mở app: đến hạn thì sao lưu im lặng, hoặc báo cần một cú bấm. */
export function useAutoBackup(): AutoBackupState {
  const { autoBackup } = useSettings()
  const [pending, setPending] = useState<AutoBackupState['pending']>(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (autoBackup === 'off' || snoozed()) return setPending(null)
    let cancelled = false
    // Đợi app ổn định rồi mới chạy, để không làm chậm lúc mở
    const t = setTimeout(() => {
      runAutoBackup()
        .then((r) => !cancelled && setPending(r === 'needs-permission' || r === 'needs-download' ? r : null))
        .catch(() => {})
    }, 3000)
    return () => {
      cancelled = true
      clearTimeout(t)
    }
  }, [autoBackup])

  return {
    pending,
    busy,
    run: async () => {
      setBusy(true)
      try {
        await backupWithGesture()
        setPending(null)
      } finally {
        setBusy(false)
      }
    },
    snooze: () => {
      try {
        sessionStorage.setItem(SNOOZE_KEY, '1')
      } catch {
        /* bỏ qua */
      }
      setPending(null)
    },
  }
}

/** Lời nhắc ngắn thiết lập sao lưu sau vài ngày học; chỉ dẫn tới trang Sao lưu, không tự xin quyền hay tải file. */
export function BackupNudge() {
  return (
    <div role="status" className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 border-b border-brand-200/70 bg-brand-50 px-4 py-2 text-sm text-brand-900 dark:border-brand-500/20 dark:bg-brand-500/10 dark:text-brand-100">
      <HardDriveDownload className="size-4 shrink-0" aria-hidden />
      <span>Bạn đã học vài ngày. Tiến độ chỉ nằm trong trình duyệt này: nên thiết lập sao lưu.</span>
      <Link to="/settings/backup" className="font-semibold underline">
        Thiết lập
      </Link>
      <button className="grid size-7 place-items-center rounded-lg hover:bg-brand-100 dark:hover:bg-brand-500/15" onClick={() => saveSettings({ backupNudgeDismissed: true })} aria-label="Bỏ qua lời nhắc sao lưu">
        <X className="size-4" />
      </button>
    </div>
  )
}

export function AutoBackupBanner({ state }: { state: AutoBackupState }) {
  return (
    <div role="status" className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 border-b border-brand-200/70 bg-brand-50 px-4 py-2 text-sm text-brand-900 dark:border-brand-500/20 dark:bg-brand-500/10 dark:text-brand-100">
      <HardDriveDownload className="size-4 shrink-0" aria-hidden />
      <span>{state.pending === 'needs-permission' ? 'Đến lịch sao lưu. Bấm để cho phép ghi vào thư mục đã chọn.' : 'Đến lịch sao lưu dữ liệu học.'}</span>
      <Button className="px-3 py-1 text-sm" onClick={state.run} disabled={state.busy}>
        {state.busy ? <Loader2 className="size-4 animate-spin" /> : null}
        {state.pending === 'needs-permission' ? 'Sao lưu' : 'Tải bản sao lưu'}
      </Button>
      <button className="grid size-7 place-items-center rounded-lg hover:bg-brand-100 dark:hover:bg-brand-500/15" onClick={state.snooze} aria-label="Để sau">
        <X className="size-4" />
      </button>
    </div>
  )
}
