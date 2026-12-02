/**
 * Giao diện đăng nhập đồng bộ của app (thay hộp thoại mặc định của Dexie Cloud):
 *  - EmailLoginForm: ô email + nút, dùng ở màn chào và trong Cài đặt
 *  - SyncInteractionDialog: các bước Dexie Cloud hỏi người dùng (nhập mã, báo lỗi, xác nhận đăng xuất)
 */
import { useEffect, useState, type FormEvent } from 'react'
import { Loader2, Mail, X } from 'lucide-react'
import type { DXCAlert, DXCUserInteraction } from 'dexie-cloud-addon'
import { Button, cx, inputClass } from '@/components/ui'
import { useSync } from './useSync'

/** Thông báo của Dexie Cloud → tiếng Việt (mã lạ thì giữ nguyên câu gốc) */
function alertText(a: DXCAlert): string {
  switch (a.messageCode) {
    case 'OTP_SENT':
      return `Đã gửi mã đăng nhập tới ${a.messageParams.email ?? 'email của bạn'}. Mở email và nhập mã vào đây.`
    case 'INVALID_OTP':
      return 'Mã không đúng hoặc đã hết hạn. Kiểm tra lại email.'
    case 'INVALID_EMAIL':
      return 'Email không hợp lệ.'
    case 'LICENSE_LIMIT_REACHED':
    case 'NO_SEATS_AVAILABLE':
      return 'Máy chủ đồng bộ đã đủ số người dùng cho phép. Hãy báo người quản lý app.'
    case 'USER_NOT_REGISTERED':
    case 'USER_NOT_ACCEPTED':
      return 'Email này chưa được phép dùng đồng bộ.'
    case 'USER_DEACTIVATED':
      return 'Tài khoản này đã bị tắt.'
    case 'LOGOUT_CONFIRMATION':
      return 'Còn thay đổi trên máy này chưa kịp gửi lên. Đăng xuất bây giờ thì các thay đổi đó sẽ không có trên máy khác (vẫn còn trên máy này).'
    default:
      return a.message
  }
}

const TITLES: Partial<Record<DXCUserInteraction['type'], string>> = {
  email: 'Đăng nhập để đồng bộ',
  otp: 'Nhập mã trong email',
  'logout-confirmation': 'Đăng xuất?',
}

/** Ô email: đăng nhập hoặc tạo tài khoản (cùng một bước). onDone khi đã đăng nhập xong. */
export function EmailLoginForm({ onDone, autoFocus, submitLabel = 'Tiếp tục' }: { onDone?: () => void; autoFocus?: boolean; submitLabel?: string }) {
  const { cloud } = useSync()
  const [email, setEmail] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string>()

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (!cloud || !email.trim()) return
    setBusy(true)
    setError(undefined)
    try {
      await cloud.login(email.trim())
      onDone?.()
    } catch (err) {
      // Hủy ở bước nhập mã: không coi là lỗi
      const msg = String((err as Error)?.message ?? err)
      if (!/cancel/i.test(msg)) setError('Không đăng nhập được. Kiểm tra kết nối mạng rồi thử lại.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} className="space-y-2">
      <label className="block text-sm font-medium">
        Email
        <input
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          className={cx(inputClass, 'mt-1 py-2.5')}
          placeholder="ban@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoFocus={autoFocus}
        />
      </label>
      {error && <p className="text-sm text-seal-700 dark:text-seal-300">{error}</p>}
      <Button type="submit" className="w-full" disabled={!cloud || busy || !email.trim()}>
        {busy ? <Loader2 className="size-4 animate-spin" /> : <Mail className="size-4" />}
        {submitLabel}
      </Button>
      <p className="text-xs text-ink-500">Chúng tôi gửi một mã qua email, không cần mật khẩu. Email mới sẽ tự tạo tài khoản.</p>
    </form>
  )
}

/** Hộp thoại các bước Dexie Cloud cần người dùng trả lời. Gắn một lần ở gốc app. */
export function SyncInteractionDialog() {
  const { status } = useSync()
  const ui = status.interaction
  const [values, setValues] = useState<Record<string, string>>({})
  useEffect(() => setValues({}), [ui])
  if (!ui) return null

  const fields = Object.entries(ui.fields ?? {}) as [string, { type: string; label?: string; placeholder?: string }][]
  const submit = (e: FormEvent) => {
    e.preventDefault()
    ui.onSubmit(values)
  }
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-ink-950/40 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={TITLES[ui.type] ?? ui.title}>
      <form onSubmit={submit} className="w-full max-w-sm space-y-4 rounded-3xl bg-white p-5 shadow-2xl ring-1 ring-ink-200 dark:bg-ink-900 dark:ring-ink-700">
        <div className="flex items-start justify-between gap-2">
          <h2 className="text-lg font-semibold">{TITLES[ui.type] ?? ui.title}</h2>
          {ui.cancelLabel !== null && (
            <button type="button" className="grid size-8 place-items-center rounded-lg hover:bg-ink-100 dark:hover:bg-ink-800" onClick={ui.onCancel} aria-label="Đóng">
              <X className="size-4" />
            </button>
          )}
        </div>
        {ui.alerts.map((a, i) => (
          <p key={i} className={cx('text-sm', a.type === 'error' ? 'text-seal-700 dark:text-seal-300' : 'text-ink-600 dark:text-ink-300')}>
            {alertText(a)}
          </p>
        ))}
        {fields.map(([name, f], i) => (
          <label key={name} className="block text-sm font-medium">
            {name === 'otp' ? 'Mã đăng nhập' : name === 'email' ? 'Email' : (f.label ?? name)}
            <input
              className={cx(inputClass, 'mt-1 py-2.5', name === 'otp' && 'text-center font-mono text-xl tracking-[0.3em]')}
              type={name === 'email' ? 'email' : 'text'}
              inputMode={name === 'otp' ? 'numeric' : name === 'email' ? 'email' : undefined}
              autoComplete={name === 'otp' ? 'one-time-code' : name === 'email' ? 'email' : 'off'}
              placeholder={name === 'email' ? 'ban@email.com' : f.placeholder}
              value={values[name] ?? ''}
              onChange={(e) => setValues((v) => ({ ...v, [name]: e.target.value.trim() }))}
              autoFocus={i === 0}
              required
            />
          </label>
        ))}
        <div className="flex gap-2">
          <Button type="submit" className="flex-1" variant={ui.type === 'logout-confirmation' ? 'danger' : 'primary'}>
            {ui.type === 'otp' ? 'Đăng nhập' : ui.type === 'email' ? 'Gửi mã' : ui.type === 'logout-confirmation' ? 'Vẫn đăng xuất' : 'OK'}
          </Button>
          {ui.cancelLabel !== null && ui.type !== 'message-alert' && (
            <Button type="button" variant="ghost" onClick={ui.onCancel}>
              Hủy
            </Button>
          )}
        </div>
      </form>
    </div>
  )
}
