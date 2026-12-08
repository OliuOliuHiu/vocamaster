import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { ArrowLeft, Check, CheckCircle2, Eye, EyeOff, KeyRound, Loader2, PlugZap, ShieldAlert, Trash2, XCircle } from 'lucide-react'
import { saveSettings, useSettings } from '@/lib/settings'
import { checkApiKey, type KeyName } from '@/lib/apiKeyCheck'
import { AI_PROVIDERS, DEFAULT_MODEL, aiAccess, providerOf, type AiProvider } from '@/lib/ai'
import { Badge, Button, Card, PageHeader, cx, inputClass, selectClass } from '@/components/ui'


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
        (trả theo lượng dùng, tính riêng với gói Claude Pro). Nên đặt giới hạn chi tiêu trong console.
      </>
    ),
  },
  {
    name: 'openai',
    label: 'OpenAI API (GPT)',
    placeholder: 'sk-…',
    help: (
      <>
        Thay cho Claude, dùng cho các tính năng AI giống hệt. Tạo key tại{' '}
        <a className="text-brand-600 hover:underline" href="https://platform.openai.com/api-keys" target="_blank" rel="noreferrer">
          platform.openai.com/api-keys
        </a>{' '}
        (trả theo lượng dùng, tính riêng với gói ChatGPT).
      </>
    ),
  },
  {
    name: 'gemini',
    label: 'Gemini API (Google)',
    placeholder: 'AIza…',
    help: (
      <>
        Thay cho Claude, dùng cho các tính năng AI giống hệt. Tạo key miễn phí tại{' '}
        <a className="text-brand-600 hover:underline" href="https://aistudio.google.com/apikey" target="_blank" rel="noreferrer">
          aistudio.google.com/apikey
        </a>{' '}
        (gói miễn phí có giới hạn lượt gọi mỗi phút).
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
  const setKey = (name: KeyName, value: string) => saveSettings({ apiKeys: { ...settings.apiKeys, [name]: value.trim() || undefined } })
  const hasAny = Object.values(settings.apiKeys).some(Boolean)

  return (
    <>
      <Link to="/settings" className="mb-4 inline-flex items-center gap-1 text-sm text-ink-500 hover:text-brand-600">
        <ArrowLeft className="size-4" /> Cài đặt
      </Link>
      <PageHeader title="API key" subtitle="Không bắt buộc. Không có key, app vẫn chạy với dữ liệu sẵn có, emoji và ảnh bạn tải lên." />

      <div role="note" className="mb-5 flex items-start gap-3 rounded-2xl bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:bg-amber-500/10 dark:text-amber-100">
        <ShieldAlert className="mt-0.5 size-4 shrink-0" />
        <p className="flex-1">Key lưu trên máy này và trong tài khoản đồng bộ, không mã hóa. Đừng lưu trên máy dùng chung.</p>
        {hasAny && (
          <button
            className="shrink-0 font-semibold text-rose-700 hover:underline dark:text-rose-300"
            onClick={() => {
              if (confirm('Xóa mọi API key? Nếu đang đồng bộ, các thiết bị khác cũng bị xóa.')) saveSettings({ apiKeys: {} })
            }}
          >
            Xóa hết
          </button>
        )}
      </div>

      <div className="space-y-3">
        {KEYS.map((k) => (
          <Card key={k.name}>
            <KeyField name={k.name} label={k.label} placeholder={k.placeholder} saved={settings.apiKeys[k.name]} onSave={(v) => setKey(k.name, v)} />
            <p className="mt-2 text-sm text-ink-500">{k.help}</p>
            {(AI_PROVIDERS as KeyName[]).includes(k.name) && <DefaultModel provider={k.name as AiProvider} />}
          </Card>
        ))}
      </div>
    </>
  )
}

// shortcut: danh sách model cố định, cập nhật tay khi hãng ra model mới
const MODELS: Record<AiProvider, { id: string; label: string }[]> = {
  claude: [
    { id: 'claude-sonnet-5-5', label: 'Claude Sonnet 5.5 (khuyên dùng)' },
    { id: 'claude-haiku-5-5', label: 'Claude Haiku 5.5 (rẻ nhất)' },
    { id: 'claude-opus-5-5', label: 'Claude Opus 5.5 (tốt nhất)' },
  ],
  openai: [
    { id: 'gpt-5.6-sol', label: 'GPT-5.6 Sol' },
    { id: 'gpt-5.5', label: 'GPT-5.5' },
  ],
  gemini: [
    { id: 'gemini-3.5-flash', label: 'Gemini 3.5 Flash (khuyên dùng)' },
    { id: 'gemini-3.5-flash-lite', label: 'Gemini 3.5 Flash-Lite (rẻ nhất)' },
    { id: 'gemini-3.1-pro', label: 'Gemini 3.1 Pro (tốt nhất)' },
  ],
}
const GROUP: Record<AiProvider, string> = { claude: 'Claude', openai: 'OpenAI', gemini: 'Gemini' }

/**
 * Mỗi thẻ AI: nút "Dùng làm mặc định" (cần có key). Thẻ mặc định có nhãn và ô chọn model của hãng đó.
 * Mặc định lưu trong `aiModel`; hãng suy ra từ tên model.
 */
function DefaultModel({ provider }: { provider: AiProvider }) {
  const settings = useSettings()
  const active = aiAccess(settings)
  const isDefault = !!active && providerOf(active.model) === provider
  if (!settings.apiKeys[provider]) return null
  return (
    <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-ink-100 pt-3 text-sm dark:border-ink-800">
      {isDefault ? (
        <>
          <Badge tone="emerald">Mặc định</Badge>
          <label className="flex items-center gap-2">
            Model:
            <select className={selectClass} value={active.model} onChange={(e) => saveSettings({ aiModel: e.target.value })}>
              {MODELS[provider].map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>
          </label>
          {providerOf(settings.aiModel) !== provider && <span className="text-ink-500">(hãng đã chọn trước đó chưa có key nên tạm dùng {GROUP[provider]})</span>}
        </>
      ) : (
        <Button variant="secondary" className="px-3 py-1.5 text-sm" onClick={() => saveSettings({ aiModel: DEFAULT_MODEL[provider] })}>
          Dùng {GROUP[provider]} làm mặc định
        </Button>
      )}
    </div>
  )
}

/**
 * Ô nhập một API key, hai bước: “Kiểm tra kết nối” → thành công mới bật nút “Lưu”.
 * Sửa key sau khi kiểm tra thì phải kiểm tra lại.
 */
function KeyField({ name, label, placeholder, saved, onSave }: { name: KeyName; label: string; placeholder: string; saved?: string; onSave: (value: string) => Promise<void> }) {
  const [draft, setDraft] = useState(saved ?? '')
  const [show, setShow] = useState(false)
  const [status, setStatus] = useState<{ tone: 'ok' | 'error' | 'info'; text: string } | null>(null)
  const [busy, setBusy] = useState<'test' | 'save' | null>(null)
  /** Giá trị key vừa kiểm tra thành công */
  const [verified, setVerified] = useState<string | null>(null)
  // Key đổi từ nơi khác (Xóa tất cả, tải xong cài đặt) → cập nhật ô nhập
  useEffect(() => setDraft(saved ?? ''), [saved])

  const value = draft.trim()
  const dirty = value !== (saved ?? '')
  const canSave = dirty && !!value && verified === value

  const test = async () => {
    if (!value) return
    setBusy('test')
    setStatus({ tone: 'info', text: 'Đang kiểm tra kết nối…' })
    try {
      await checkApiKey(name, value)
      setVerified(value)
      setStatus({ tone: 'ok', text: dirty ? 'Kết nối thành công! Bấm “Lưu” để lưu key.' : 'Kết nối thành công — key đang lưu vẫn dùng tốt.' })
    } catch (e) {
      setVerified(null)
      setStatus({ tone: 'error', text: (e as Error).message })
    } finally {
      setBusy(null)
    }
  }

  const save = async (v: string) => {
    setBusy('save')
    try {
      await onSave(v)
      setStatus(v ? { tone: 'ok', text: 'Đã lưu key thành công.' } : { tone: 'ok', text: 'Đã xóa key.' })
    } catch (e) {
      setStatus({ tone: 'error', text: `Không lưu được: ${(e as Error).message}` })
    } finally {
      setBusy(null)
    }
  }

  return (
    <>
      <label htmlFor={`key-${name}`} className="flex items-center gap-2 font-semibold">
        <KeyRound className="size-4 text-brand-500" /> {label}
        {saved && (
          <>
            <span className="text-xs font-normal text-emerald-600">● đã lưu</span>
            <button
              type="button"
              onClick={() => (setDraft(''), setVerified(null), save(''))}
              className="ml-auto flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10"
            >
              <Trash2 className="size-3.5" /> Xóa key
            </button>
          </>
        )}
      </label>
      <form
        className="mt-2 space-y-2"
        onSubmit={(e) => {
          e.preventDefault()
          // Enter: đã kiểm tra thì lưu, chưa thì kiểm tra
          if (canSave) save(value)
          else if (value && verified !== value) test()
        }}
      >
        <div className="relative">
          <input
            id={`key-${name}`}
            type={show ? 'text' : 'password'}
            autoComplete="off"
            spellCheck={false}
            className={cx(inputClass, 'pr-11 font-mono text-sm')}
            placeholder={placeholder}
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value)
              setStatus(null)
            }}
          />
          <button
            type="button"
            onClick={() => setShow((v) => !v)}
            className="absolute top-1/2 right-2 -translate-y-1/2 rounded-lg p-1.5 text-ink-400 hover:text-ink-600"
            aria-label={show ? 'Ẩn key' : 'Hiện key'}
          >
            {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="secondary" className="px-4" onClick={test} disabled={!value || !!busy}>
            {busy === 'test' ? <Loader2 className="size-4 animate-spin" /> : <PlugZap className="size-4" />} Kiểm tra kết nối
          </Button>
          <Button type="submit" className="px-4" disabled={!canSave || !!busy} title={canSave ? undefined : 'Kiểm tra kết nối thành công rồi mới lưu được'}>
            {busy === 'save' ? <Loader2 className="size-4 animate-spin" /> : <Check className="size-4" />} Lưu
          </Button>
        </div>
      </form>
      {status ? (
        <p
          role="status"
          className={cx(
            'mt-2 flex items-center gap-1.5 text-sm font-medium',
            status.tone === 'ok' ? 'text-emerald-600 dark:text-emerald-400' : status.tone === 'error' ? 'text-rose-600 dark:text-rose-400' : 'text-ink-500',
          )}
        >
          {status.tone === 'ok' && <CheckCircle2 className="size-4 shrink-0" />}
          {status.tone === 'error' && <XCircle className="size-4 shrink-0" />}
          {status.text}
        </p>
      ) : (
        dirty && value && <p className="mt-2 text-sm text-amber-700 dark:text-amber-300">Chưa lưu — bấm “Kiểm tra kết nối”, thành công rồi bấm “Lưu”.</p>
      )}
    </>
  )
}
