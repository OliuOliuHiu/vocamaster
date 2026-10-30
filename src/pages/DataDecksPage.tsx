import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { useLiveQuery } from 'dexie-react-hooks'
import { ArrowLeft, CheckCircle2, Download, Loader2, MessagesSquare, RefreshCw } from 'lucide-react'
import { db } from '@/db/db'
import { situationDeckId } from '@/db/cards'
import {
  deckTitle,
  importSituations,
  importWordDeck,
  loadManifest,
  setDeckEnabled,
  wordDeckId,
  type Manifest,
  type ManifestDeck,
} from '@/db/importer'
import type { Deck, Language } from '@/db/types'
import { Badge, Button, Card, PageHeader, ProgressBar, cx } from '@/components/ui'

const LANG_TITLE: Record<Language, string> = { en: '🇬🇧 Tiếng Anh', zh: '🇨🇳 Tiếng Trung' }

export default function DataDecksPage() {
  const [manifest, setManifest] = useState<Manifest | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState<Record<string, number>>({})
  const decks = useLiveQuery(() => db.decks.toArray(), [])
  const byId = new Map((decks ?? []).map((d) => [d.id, d]))

  useEffect(() => {
    loadManifest()
      .then(setManifest)
      .catch((e: Error) => setError(e.message))
  }, [])

  async function run(id: string, task: (onProgress: (p: number) => void) => Promise<unknown>) {
    setError(null)
    setBusy((b) => ({ ...b, [id]: 0 }))
    try {
      await task((p) => setBusy((b) => ({ ...b, [id]: p })))
    } catch (e) {
      setError(`Không nhập được dữ liệu: ${(e as Error).message}`)
    } finally {
      setBusy(({ [id]: _, ...rest }) => rest)
    }
  }

  const importWords = (meta: ManifestDeck) =>
    run(wordDeckId(meta), (onProgress) => importWordDeck(meta, manifest!.generatedAt, { onProgress }))
  const importSit = (lang: Language) => run(situationDeckId(lang), () => importSituations(lang))

  return (
    <>
      <Link to="/cai-dat" className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-indigo-600">
        <ArrowLeft className="size-4" /> Cài đặt
      </Link>
      <PageHeader
        title="Bộ dữ liệu"
        subtitle="Bật bộ nào thì app tải bộ đó về máy (dùng được offline). Tắt bộ chỉ tạm ẩn khỏi phiên học, tiến độ vẫn được giữ."
      />
      {error && (
        <div role="alert" className="mb-4 rounded-2xl bg-rose-50 px-4 py-3 text-rose-700 dark:bg-rose-500/10 dark:text-rose-300">
          {error}
        </div>
      )}
      {!manifest && !error && (
        <p className="flex items-center gap-2 text-slate-500">
          <Loader2 className="size-4 animate-spin" /> Đang tải danh sách bộ dữ liệu…
        </p>
      )}
      {manifest &&
        (['en', 'zh'] as const).map((lang) => (
          <section key={lang} className="mb-8">
            <h2 className="mb-3 text-lg font-semibold">{LANG_TITLE[lang]}</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {manifest.decks
                .filter((d) => d.language === lang)
                .map((meta) => (
                  <DeckRow
                    key={meta.file}
                    title={deckTitle(meta)}
                    detail={`${meta.count.toLocaleString('vi-VN')} từ · ${
                      meta.meaningVi ? `${Math.round((meta.meaningVi / meta.count) * 100)}% có nghĩa tiếng Việt` : 'chưa có nghĩa tiếng Việt (cần làm giàu bằng AI)'
                    }`}
                    deck={byId.get(wordDeckId(meta))}
                    progress={busy[wordDeckId(meta)]}
                    hasUpdate={byId.get(wordDeckId(meta))?.version !== manifest.generatedAt}
                    onImport={() => importWords(meta)}
                  />
                ))}
              <DeckRow
                title="Câu tình huống + hội thoại mini"
                detail="6 tình huống × 15 câu đời thường"
                icon={<MessagesSquare className="size-4" />}
                deck={byId.get(situationDeckId(lang))}
                progress={busy[situationDeckId(lang)]}
                hasUpdate={false}
                onImport={() => importSit(lang)}
              />
            </div>
          </section>
        ))}
    </>
  )
}

function DeckRow({
  title,
  detail,
  icon,
  deck,
  progress,
  hasUpdate,
  onImport,
}: {
  title: string
  detail: string
  icon?: React.ReactNode
  deck: Deck | undefined
  progress: number | undefined
  hasUpdate: boolean
  onImport: () => void
}) {
  const loading = progress !== undefined
  return (
    <Card className={cx('flex flex-col gap-3', deck?.enabled && 'ring-indigo-200 dark:ring-indigo-500/30')}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="flex items-center gap-1.5 font-semibold">
            {icon}
            {title}
          </p>
          <p className="text-sm text-slate-500">{detail}</p>
        </div>
        {deck && (
          <label className="relative inline-flex cursor-pointer items-center" title={deck.enabled ? 'Đang bật' : 'Đang tắt'}>
            <input
              type="checkbox"
              className="peer sr-only"
              checked={deck.enabled}
              onChange={(e) => setDeckEnabled(deck.id, e.target.checked)}
              aria-label={`Bật bộ ${title}`}
            />
            <span className="h-6 w-11 rounded-full bg-slate-200 transition-colors peer-checked:bg-indigo-500 peer-focus-visible:ring-2 peer-focus-visible:ring-indigo-500 dark:bg-slate-700" />
            <span className="absolute left-0.5 size-5 rounded-full bg-white shadow transition-transform peer-checked:translate-x-5" />
          </label>
        )}
      </div>
      {loading ? (
        <ProgressBar value={progress} label={`Đang nhập ${title}`} />
      ) : !deck ? (
        <Button variant="secondary" onClick={onImport} className="self-start">
          <Download className="size-4" /> Tải về và bật
        </Button>
      ) : (
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="emerald">
            <CheckCircle2 className="mr-1 size-3.5" /> Đã có {deck.count.toLocaleString('vi-VN')} mục
          </Badge>
          {hasUpdate && (
            <Button variant="ghost" onClick={onImport} className="px-2 py-1 text-sm">
              <RefreshCw className="size-3.5" /> Cập nhật dữ liệu mới
            </Button>
          )}
        </div>
      )}
    </Card>
  )
}
