import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowLeft, Eye, EyeOff, KeyRound, ShieldAlert, Trash2 } from 'lucide-react'
import { saveSettings, useSettings, type AppSettings } from '@/lib/settings'
import { Button, Card, PageHeader, cx, inputClass, selectClass } from '@/components/ui'

type KeyName = keyof AppSettings['apiKeys']

const KEYS: { name: KeyName; label: string; help: React.ReactNode; placeholder: string }[] = [
  {
    name: 'claude',
    label: 'Claude API (Anthropic)',
    placeholder: 'sk-ant-…',
    help: (
      <>
        Dùng để tự điền nghĩa tiếng Việt, ghi chú, câu ví dụ và dịch câu bạn bắt được. Tạo key tại{' '}
        <a className="text-brand-600 hover:underline" href="https://console.anthropic.com/settings/keys" target="_blank" rel="noreferrer">
          console.anthropic.com
        </a>{' '}
        (trả theo lượng dùng, tính riêng với gói Claude Pro).
      </>
    ),
  },
  {
    name: 'unsplash',
    label: 'Unsplash (ảnh miễn phí)',
    placeholder: 'Access Key',
    help: (
      <>
        Đăng ký tại{' '}
        <a className="text-brand-600 hover:underline" href="https://unsplash.com/developers" target="_blank" rel="noreferrer">
          unsplash.com/developers
        </a>{' '}
        → New Application → dán <strong>Access Key</strong>. Miễn phí 50 lượt tìm/giờ.
      </>
    ),
  },
  {
    name: 'pexels',
    label: 'Pexels (ảnh miễn phí)',
    placeholder: 'API key',
    help: (
      <>
        Lấy key tại{' '}
        <a className="text-brand-600 hover:underline" href="https://www.pexels.com/api/" target="_blank" rel="noreferrer">
          pexels.com/api
        </a>{' '}
        (đăng nhập → Your API Key). Miễn phí 200 lượt/giờ.
      </>
    ),
  },
  {
    name: 'pixabay',
    label: 'Pixabay (ảnh miễn phí)',
    placeholder: 'API key',
    help: (
      <>
        Đăng nhập{' '}
        <a className="text-brand-600 hover:underline" href="https://pixabay.com/api/docs/" target="_blank" rel="noreferrer">
          pixabay.com/api/docs
        </a>{' '}
        → key hiện ngay trong trang tài liệu. Miễn phí 100 lượt/phút.
      </>
    ),
  },
]

export default function ApiKeysPage() {
  const settings = useSettings()
  const [show, setShow] = useState<Record<string, boolean>>({})
  const setKey = (name: KeyName, value: string) => saveSettings({ apiKeys: { ...settings.apiKeys, [name]: value.trim() || undefined } })
  const hasAny = Object.values(settings.apiKeys).some(Boolean)

  return (
    <>
      <Link to="/settings" className="mb-4 inline-flex items-center gap-1 text-sm text-ink-500 hover:text-brand-600">
        <ArrowLeft className="size-4" /> Cài đặt
      </Link>
      <PageHeader title="API key" subtitle="Không bắt buộc. Không có key, app vẫn chạy với dữ liệu sẵn có, emoji và ảnh bạn tải lên." />

      <div role="note" className="mb-5 flex gap-3 rounded-2xl bg-amber-50 p-4 text-sm text-amber-900 dark:bg-amber-500/10 dark:text-amber-100">
        <ShieldAlert className="size-5 shrink-0" />
        <div className="space-y-2">
          <p>
            Key được lưu <strong>chỉ trên trình duyệt này</strong> (IndexedDB), ở <strong>dạng chữ thường, không mã hóa</strong>, và gửi thẳng tới dịch vụ tương
            ứng, không qua máy chủ nào khác.
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>Ai dùng được máy hoặc trình duyệt này đều có thể đọc key. Đừng lưu key trên máy dùng chung.</li>
            <li>File sao lưu không kèm key, trừ khi bạn tự chọn “kèm API key” lúc xuất.</li>
            <li>Với Claude, nên đặt giới hạn chi tiêu trong console. Lỡ lộ key thì vào console thu hồi key đó.</li>
          </ul>
          {hasAny && (
            <Button
              variant="danger"
              className="mt-1 px-3 py-1.5 text-sm"
              onClick={() => {
                if (confirm('Xóa mọi API key đã lưu trên trình duyệt này?')) saveSettings({ apiKeys: {} })
              }}
            >
              <Trash2 className="size-4" /> Xóa tất cả key trên máy này
            </Button>
          )}
        </div>
      </div>

      <div className="space-y-3">
        {KEYS.map((k) => (
          <Card key={k.name}>
            <label htmlFor={`key-${k.name}`} className="flex items-center gap-2 font-semibold">
              <KeyRound className="size-4 text-brand-500" /> {k.label}
              {settings.apiKeys[k.name] && (
                <>
                  <span className="text-xs font-normal text-emerald-600">● đã lưu</span>
                  <button
                    type="button"
                    onClick={() => setKey(k.name, '')}
                    className="ml-auto flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10"
                  >
                    <Trash2 className="size-3.5" /> Xóa key
                  </button>
                </>
              )}
            </label>
            <div className="relative mt-2">
              <input
                id={`key-${k.name}`}
                type={show[k.name] ? 'text' : 'password'}
                autoComplete="off"
                spellCheck={false}
                className={cx(inputClass, 'pr-11 font-mono text-sm')}
                placeholder={k.placeholder}
                defaultValue={settings.apiKeys[k.name] ?? ''}
                key={settings.apiKeys[k.name] ? 'set' : 'empty'}
                onBlur={(e) => setKey(k.name, e.target.value)}
              />
              <button
                type="button"
                onClick={() => setShow((s) => ({ ...s, [k.name]: !s[k.name] }))}
                className="absolute top-1/2 right-2 -translate-y-1/2 rounded-lg p-1.5 text-ink-400 hover:text-ink-600"
                aria-label={show[k.name] ? 'Ẩn key' : 'Hiện key'}
              >
                {show[k.name] ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
            <p className="mt-2 text-sm text-ink-500">{k.help}</p>
            {k.name === 'claude' && (
              <label className="mt-3 flex items-center gap-2 text-sm">
                Model:
                <select className={selectClass} value={settings.aiModel} onChange={(e) => saveSettings({ aiModel: e.target.value })}>
                  <option value="claude-sonnet-5-5">Claude Sonnet 5.5 (khuyên dùng)</option>
                  <option value="claude-haiku-5-5">Claude Haiku 5.5 (rẻ nhất)</option>
                  <option value="claude-opus-5-5">Claude Opus 5.5 (tốt nhất)</option>
                </select>
              </label>
            )}
          </Card>
        ))}
      </div>
    </>
  )
}
