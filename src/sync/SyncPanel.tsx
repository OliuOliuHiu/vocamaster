/** Mục "Đồng bộ giữa các thiết bị" trong Cài đặt: đăng nhập bằng email, trạng thái đồng bộ, đăng xuất. */
import { useState } from 'react'
import { Badge, Button } from '@/components/ui'
import type { SyncPhase } from './cloud'
import { EmailLoginForm } from './SyncDialogs'
import { useSync } from './useSync'

const PHASE_LABEL: Record<SyncPhase, { text: string; tone: 'emerald' | 'amber' | 'rose' | 'slate' | 'indigo' }> = {
  off: { text: 'Chưa bật', tone: 'slate' },
  'first-sync': { text: 'Đang tải dữ liệu tài khoản…', tone: 'indigo' },
  syncing: { text: 'Đang đồng bộ…', tone: 'indigo' },
  'in-sync': { text: 'Đã đồng bộ', tone: 'emerald' },
  offline: { text: 'Mất mạng — sẽ đồng bộ khi có mạng', tone: 'amber' },
  expired: { text: 'Tài khoản đồng bộ hết hạn', tone: 'rose' },
  error: { text: 'Lỗi đồng bộ', tone: 'rose' },
}

export function SyncPanel() {
  const { enabled, cloud, status } = useSync()
  const [busy, setBusy] = useState(false)

  if (!enabled) {
    return <p className="text-sm text-ink-500">Bản cài đặt này chưa bật đồng bộ (thiếu VITE_DEXIE_CLOUD_URL). Dữ liệu chỉ lưu trên trình duyệt này — dùng Sao lưu để chuyển sang máy khác.</p>
  }

  if (!status.loggedIn) {
    return (
      <div className="space-y-3">
        <p className="text-sm text-ink-500">
          Đăng nhập để tiến độ học, từ và câu bạn tự thêm, lịch sử ôn và cài đặt giống nhau trên mọi thiết bị. Dữ liệu đang có trên máy này sẽ được gộp vào tài khoản.
        </p>
        <div className="max-w-sm">
          <EmailLoginForm submitLabel="Đăng nhập để đồng bộ" />
        </div>
      </div>
    )
  }

  const label = status.restoring ? { text: `Đang tải ${status.restoring}…`, tone: 'indigo' as const } : PHASE_LABEL[status.phase]
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span>
          Đã đăng nhập: <strong>{status.email}</strong>
        </span>
        <Badge tone={label.tone}>{label.text}</Badge>
      </div>
      {status.phase === 'error' && status.lastError && <p className="text-sm text-seal-700 dark:text-seal-300">{status.lastError}</p>}
      {status.phase === 'expired' && (
        <p className="text-sm text-seal-700 dark:text-seal-300">
          Tài khoản đã hết hạn dùng thử hoặc bị khóa nên ngừng đồng bộ. Thay đổi vẫn lưu trên máy này và sẽ được gửi khi người quản lý app mở lại tài khoản. Đừng đăng xuất trong lúc chờ.
        </p>
      )}
      <p className="text-sm text-ink-500">API key cũng được đồng bộ. Lời nhắc học và cài đặt sao lưu chỉ lưu trên từng máy.</p>
      <Button
        variant="ghost"
        disabled={busy}
        onClick={async () => {
          setBusy(true)
          try {
            await cloud?.logout()
          } catch {
            /* hủy ở bước xác nhận */
          } finally {
            setBusy(false)
          }
        }}
      >
        Đăng xuất (giữ dữ liệu trên máy này)
      </Button>
    </div>
  )
}
