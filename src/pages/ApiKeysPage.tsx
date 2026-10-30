import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowLeft, Eye, EyeOff, KeyRound, ShieldAlert } from 'lucide-react'
import { saveSettings, useSettings, type AppSettings } from '@/lib/settings'
import { Card, PageHeader, cx, inputClass, selectClass } from '@/components/ui'

type KeyName = keyof AppSettings['apiKeys']

const KEYS: { name: KeyName; label: string; help: React.ReactNode; placeholder: string }[] = [
  {
    name: 'claude',
    label: 'Claude API (Anthropic)',
    placeholder: 'sk-ant-…',
    help: (
      <>
        Dùng để tự điền nghĩa tiếng Việt, ghi chú, câu ví dụ và dịch câu bạn bắt được. Tạo key tại{' '}
        <a className="text-indigo-600 hover:underline" href="https://console.anthropic.com/settings/keys" target="_blank" rel="noreferrer">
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
        <a className="text-indigo-600 hover:underline" href="https://unsplash.com/developers" target="_blank" rel="noreferrer">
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
        <a className="text-indigo-600 hover:underline" href="https://www.pexels.com/api/" target="_blank" rel="noreferrer">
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
        <a className="text-indigo-600 hover:underline" href="https://pixabay.com/api/docs/" target="_blank" rel="noreferrer">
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

  return (
    <>
      <Link to="/cai-dat" className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-indigo-600">
        <ArrowLeft className="size-4" /> Cài đặt
      </Link>
      <PageHeader title="API key" subtitle="Không bắt buộc. Không có key, app vẫn chạy với dữ liệu sẵn có, emoji và ảnh bạn tải lên." />

      <div role="note" className="mb-5 flex gap-3 rounded-2xl bg-amber-50 p-4 text-sm text-amber-900 dark:bg-amber-500/10 dark:text-amber-100">
        <ShieldAlert className="size-5 shrink-0" />
        <p>
          Key được lưu <strong>chỉ trên trình duyệt này</strong> (IndexedDB) và gửi thẳng tới dịch vụ tương ứng, không qua máy chủ nào khác. Tuy vậy, ai dùng
          được máy/trình duyệt của bạn cũng có thể đọc được key. Đừng dùng trên máy dùng chung; với Claude, nên đặt giới hạn chi tiêu trong console.
        </p>
      </div>

      <div className="space-y-3">
        {KEYS.map((k) => (
          <Card key={k.name}>
            <label htmlFor={`key-${k.name}`} className="flex items-center gap-2 font-semibold">
              <KeyRound className="size-4 text-indigo-500" /> {k.label}
              {settings.apiKeys[k.name] && <span className="text-xs font-normal text-emerald-600">● đã lưu</span>}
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
                className="absolute top-1/2 right-2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 hover:text-slate-600"
                aria-label={show[k.name] ? 'Ẩn key' : 'Hiện key'}
              >
                {show[k.name] ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
            <p className="mt-2 text-sm text-slate-500">{k.help}</p>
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
