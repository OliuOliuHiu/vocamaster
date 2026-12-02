import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { Camera, Check, ImageOff, KeyRound, Loader2, Search, Upload, X } from 'lucide-react'
import { saveSettings, useSettings } from '@/lib/settings'
import { checkApiKey } from '@/lib/apiKeyCheck'
import { loadEmojiData, suggestEmojis } from '@/lib/emoji'
import { PROVIDER_LABEL, downloadImage, resizeImage, searchImages, type ImageProvider, type ImageResult } from '@/lib/images'
import type { ImageRef } from '@/db/types'
import { StoredImage } from '@/components/StoredImage'
import { Button, cx, inputClass, selectClass } from '@/components/ui'

/** Ảnh chọn xong nhưng chưa lưu (lưu khi bấm Lưu từ). */
export interface PendingImage {
  blob: Blob
  url: string
  meta: Omit<ImageRef, 'imageId'>
}

export interface ImageChoice {
  emoji?: string
  pending?: PendingImage
  /** Ảnh đã lưu sẵn trên thẻ (khi sửa thẻ) */
  stored?: ImageRef
  noImage: boolean
}

export function ImagePicker({
  query,
  keywords,
  value,
  onChange,
}: {
  /** Từ khóa tìm ảnh (tiếng Anh) */
  query: string
  /** Từ khóa gợi ý emoji (tiếng Anh) */
  keywords: string[]
  value: ImageChoice
  onChange: (v: ImageChoice) => void
}) {
  const { apiKeys } = useSettings()
  const providers = (['unsplash', 'pexels', 'pixabay'] as ImageProvider[]).filter((p) => apiKeys[p])
  const [emojis, setEmojis] = useState<string[]>([])
  const [provider, setProvider] = useState<ImageProvider | undefined>(providers[0])
  const [q, setQ] = useState(query)
  const [results, setResults] = useState<ImageResult[] | null>(null)
  const [busy, setBusy] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)
  const camRef = useRef<HTMLInputElement>(null)

  useEffect(() => setQ(query), [query])
  useEffect(() => {
    if (!provider && providers[0]) setProvider(providers[0])
  }, [providers, provider])
  useEffect(() => {
    let alive = true
    loadEmojiData().then((d) => alive && setEmojis(suggestEmojis(keywords, d, 10)))
    return () => {
      alive = false
    }
  }, [keywords.join('|')]) // eslint-disable-line react-hooks/exhaustive-deps

  const search = async () => {
    if (!provider || !q.trim()) return
    setError(null)
    setBusy('search')
    try {
      setResults(await searchImages(provider, q.trim(), apiKeys[provider]!))
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setBusy(null)
    }
  }

  const choose = async (r: ImageResult) => {
    setBusy(r.id)
    setError(null)
    try {
      const blob = await downloadImage(r, apiKeys[r.provider])
      onChange({ ...value, pending: { blob, url: URL.createObjectURL(blob), meta: { provider: r.provider, author: r.author, authorUrl: r.authorUrl, sourceUrl: r.sourceUrl } }, stored: undefined })
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setBusy(null)
    }
  }

  const fromFile = async (file: File | undefined, provider: 'upload' | 'camera') => {
    if (!file) return
    setBusy('upload')
    try {
      const blob = await resizeImage(file)
      onChange({ ...value, pending: { blob, url: URL.createObjectURL(blob), meta: { provider } }, stored: undefined })
    } catch {
      setError('Không đọc được ảnh này. Hãy thử ảnh JPG hoặc PNG khác.')
    } finally {
      setBusy(null)
    }
  }

  const hasImage = !!value.pending || !!value.stored

  return (
    <div className="space-y-4">
      {/* Emoji */}
      <div>
        <p className="mb-2 text-sm font-medium text-ink-500">Emoji</p>
        <div className="flex flex-wrap items-center gap-1.5">
          {[...new Set([...(value.emoji ? [value.emoji] : []), ...emojis])].map((e) => (
            <button
              key={e}
              type="button"
              onClick={() => onChange({ ...value, emoji: value.emoji === e ? undefined : e })}
              className={cx(
                'grid size-11 place-items-center rounded-xl text-2xl transition',
                value.emoji === e ? 'bg-brand-100 ring-2 ring-brand-500 dark:bg-brand-500/20' : 'bg-ink-50 hover:bg-ink-100 dark:bg-ink-800',
              )}
              aria-pressed={value.emoji === e}
              aria-label={`Chọn emoji ${e}`}
            >
              {e}
            </button>
          ))}
          <input
            className={cx(inputClass, 'w-24 py-2 text-center text-xl')}
            placeholder="Khác…"
            maxLength={8}
            aria-label="Emoji khác"
            onChange={(e) => e.target.value.trim() && onChange({ ...value, emoji: e.target.value.trim() })}
          />
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={value.noImage} onChange={(e) => onChange({ ...value, noImage: e.target.checked })} className="size-4 accent-brand-500" />
        <ImageOff className="size-4 text-ink-400" /> Không cần ảnh (từ trừu tượng — câu ví dụ là trọng tâm)
      </label>

      {!value.noImage && (
        <>
          {hasImage && (
            <div className="relative inline-block">
              {value.pending ? (
                <figure className="flex flex-col items-center gap-1">
                  <img src={value.pending.url} alt="" className="h-40 rounded-2xl object-cover" />
                  {value.pending.meta.author && (
                    <figcaption className="text-[11px] text-ink-400">
                      Ảnh: {value.pending.meta.author} / {PROVIDER_LABEL[value.pending.meta.provider as ImageProvider]}
                    </figcaption>
                  )}
                </figure>
              ) : (
                value.stored && <StoredImage image={value.stored} className="h-40" />
              )}
              <button
                type="button"
                onClick={() => onChange({ ...value, pending: undefined, stored: undefined })}
                className="absolute top-1 right-1 rounded-full bg-black/60 p-1 text-white"
                aria-label="Bỏ ảnh"
              >
                <X className="size-4" />
              </button>
            </div>
          )}

          {providers.length > 0 ? (
            <div>
              <div className="flex flex-wrap gap-2">
                <select className={selectClass} value={provider} onChange={(e) => setProvider(e.target.value as ImageProvider)} aria-label="Nguồn ảnh">
                  {providers.map((p) => (
                    <option key={p} value={p}>
                      {PROVIDER_LABEL[p]}
                    </option>
                  ))}
                </select>
                <input
                  className={cx(inputClass, 'min-w-40 flex-1 py-2')}
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), search())}
                  placeholder="Từ khóa tiếng Anh…"
                  aria-label="Từ khóa tìm ảnh"
                />
                <Button type="button" variant="secondary" onClick={search} disabled={busy === 'search'}>
                  {busy === 'search' ? <Loader2 className="size-4 animate-spin" /> : <Search className="size-4" />} Tìm ảnh
                </Button>
              </div>
              {results && (
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {results.length === 0 && <p className="col-span-3 text-sm text-ink-500">Không tìm thấy ảnh. Thử từ khóa khác.</p>}
                  {results.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => choose(r)}
                      className="group relative aspect-square overflow-hidden rounded-xl bg-ink-100 dark:bg-ink-800"
                      aria-label={`Chọn ảnh của ${r.author}`}
                    >
                      <img src={r.thumb} alt="" loading="lazy" className="size-full object-cover transition group-hover:scale-105" />
                      <span className="absolute inset-x-0 bottom-0 truncate bg-black/50 px-1 text-[10px] text-white">{r.author}</span>
                      {busy === r.id && (
                        <span className="absolute inset-0 grid place-items-center bg-black/40">
                          <Loader2 className="size-6 animate-spin text-white" />
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <InlineImageKey />
          )}

          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="ghost" onClick={() => fileRef.current?.click()} disabled={busy === 'upload'}>
              <Upload className="size-4" /> Tải ảnh lên
            </Button>
            <Button type="button" variant="ghost" onClick={() => camRef.current?.click()} disabled={busy === 'upload'}>
              <Camera className="size-4" /> Chụp ảnh
            </Button>
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => fromFile(e.target.files?.[0], 'upload')} />
            <input ref={camRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={(e) => fromFile(e.target.files?.[0], 'camera')} />
          </div>
        </>
      )}
      {error && <p className="rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-700 dark:bg-rose-500/10 dark:text-rose-300">{error}</p>}
    </div>
  )
}

const KEY_HELP: Record<ImageProvider, { url: string; host: string; hint: string }> = {
  unsplash: { url: 'https://unsplash.com/developers', host: 'unsplash.com/developers', hint: 'New Application → copy Access Key' },
  pexels: { url: 'https://www.pexels.com/api/', host: 'pexels.com/api', hint: 'Đăng nhập → Your API Key' },
  pixabay: { url: 'https://pixabay.com/api/docs/', host: 'pixabay.com/api/docs', hint: 'Đăng nhập → key hiện trong trang' },
}

/**
 * Chưa có key tìm ảnh: cho dán key ngay tại đây (kiểm tra rồi lưu) thay vì phải rời trang
 * — rời trang đang thêm từ dễ mất công đang làm.
 */
function InlineImageKey() {
  const { apiKeys } = useSettings()
  const [open, setOpen] = useState(false)
  const [provider, setProvider] = useState<ImageProvider>('unsplash')
  const [key, setKey] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function submit(e: FormEvent) {
    e.preventDefault()
    const value = key.trim()
    if (!value) return
    setBusy(true)
    setError(null)
    try {
      await checkApiKey(provider, value)
      // Lưu xong thì ô tìm ảnh hiện ra ngay (ImagePicker đọc key từ cài đặt)
      await saveSettings({ apiKeys: { ...apiKeys, [provider]: value } })
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setBusy(false)
    }
  }

  if (!open) {
    return (
      <div className="space-y-1 text-sm text-ink-500">
        <p>Muốn tìm ảnh online? Cần một API key miễn phí của Unsplash, Pexels hoặc Pixabay.</p>
        <button type="button" className="inline-flex items-center gap-1 font-semibold text-brand-700 hover:underline dark:text-brand-300" onClick={() => setOpen(true)}>
          <KeyRound className="size-4" /> Thêm key ngay tại đây
        </button>
      </div>
    )
  }

  const help = KEY_HELP[provider]
  return (
    <form onSubmit={submit} className="space-y-2 rounded-2xl bg-ink-50 p-3 dark:bg-ink-800/60">
      <p className="flex items-center gap-2 text-sm font-medium">
        <KeyRound className="size-4 text-brand-500" /> Thêm key tìm ảnh
      </p>
      <div className="flex flex-wrap gap-2">
        <select className={selectClass} value={provider} onChange={(e) => (setProvider(e.target.value as ImageProvider), setError(null))} aria-label="Dịch vụ ảnh">
          {(Object.keys(KEY_HELP) as ImageProvider[]).map((p) => (
            <option key={p} value={p}>
              {PROVIDER_LABEL[p]}
            </option>
          ))}
        </select>
        <input
          className={cx(inputClass, 'min-w-40 flex-1 py-2 font-mono text-sm')}
          value={key}
          onChange={(e) => setKey(e.target.value)}
          placeholder={provider === 'unsplash' ? 'Access Key' : 'API key'}
          aria-label={`API key ${PROVIDER_LABEL[provider]}`}
          autoComplete="off"
          spellCheck={false}
          autoFocus
        />
        <Button type="submit" variant="secondary" disabled={busy || !key.trim()}>
          {busy ? <Loader2 className="size-4 animate-spin" /> : <Check className="size-4" />} Kiểm tra và lưu
        </Button>
      </div>
      <p className="text-xs text-ink-500">
        Lấy key tại{' '}
        <a className="text-brand-600 hover:underline" href={help.url} target="_blank" rel="noreferrer">
          {help.host}
        </a>{' '}
        ({help.hint}). Mở ở tab mới nên từ đang thêm vẫn còn. Quản lý mọi key ở{' '}
        <Link to="/settings/api-keys" className="text-brand-600 hover:underline">
          Cài đặt → API key
        </Link>
        .
      </p>
      {error && <p className="text-sm text-rose-700 dark:text-rose-300">{error}</p>}
    </form>
  )
}
