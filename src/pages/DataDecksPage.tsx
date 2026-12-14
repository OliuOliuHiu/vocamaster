import { rememberLanguage } from '@/lib/lastLanguage'
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { useLiveQuery } from 'dexie-react-hooks'
import { ArrowLeft, CheckCircle2, Download, FolderPlus, Loader2, MessagesSquare, Pencil, RefreshCw, Trash2 } from 'lucide-react'
import { createDeck, deleteDeck, renameDeck } from '@/features/manage/store'
import { inputClass, selectClass } from '@/components/ui'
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
import { LangMark } from '@/components/Notebook'
import { Badge, Button, Card, PageHeader, ProgressBar, cx } from '@/components/ui'

const LANG_TITLE: Record<Language, string> = { en: 'Tiếng Anh', zh: 'Tiếng Trung' }
const ZH_NUM: Record<string, string> = { '1': '一', '2': '二', '3': '三', '4': '四', '5': '五', '6': '六' }
const LEVEL_ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'HSK1', 'HSK2', 'HSK3', 'HSK4', 'HSK5', 'HSK6']
const levelRank = (l: string) => (LEVEL_ORDER.includes(l) ? LEVEL_ORDER.indexOf(l) : 99)
/** Chữ trên "bìa" bộ: A2, B1… cho tiếng Anh; 一 二 三 四 cho HSK. */
const coverOf = (level: string) => (level.startsWith('HSK') ? (ZH_NUM[level.slice(3)] ?? '+') : level.length > 3 ? '+' : level)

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
    run(wordDeckId(meta), (onProgress) => (rememberLanguage(meta.language), importWordDeck(meta, manifest!.generatedAt, { onProgress })))
  const importSit = (lang: Language) => run(situationDeckId(lang), () => importSituations(lang))

  return (
    <>
      <Link to="/settings" className="mb-4 inline-flex items-center gap-1 text-sm text-ink-500 hover:text-brand-600">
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
        <p className="flex items-center gap-2 text-ink-500">
          <Loader2 className="size-4 animate-spin" /> Đang tải danh sách bộ dữ liệu…
        </p>
      )}
      {manifest &&
        (['en', 'zh'] as const).map((lang) => (
          <section key={lang} className="mb-8">
            <h2 className="mb-3 flex items-center gap-2.5 text-lg font-semibold">
              <LangMark lang={lang} /> {LANG_TITLE[lang]}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {manifest.decks
                .filter((d) => d.language === lang)
                .sort((a, b) => levelRank(a.level) - levelRank(b.level))
                .map((meta, i, list) => (
                  <DeckRow
                    key={meta.file}
                    recommended={i === 0 && !list.some((m) => byId.has(wordDeckId(m)))}
                    cover={<LangMark lang={lang} size="lg" label={coverOf(meta.level)} />}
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
                title={`Câu tình huống + hội thoại (${LANG_TITLE[lang]})`}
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
      {manifest && <MyDecks decks={(decks ?? []).filter((d) => d.source === 'user')} />}
    </>
  )
}

function DeckRow({
  title,
  detail,
  icon,
  cover,
  deck,
  progress,
  hasUpdate,
  onImport,
  recommended,
}: {
  title: string
  detail: string
  icon?: React.ReactNode
  cover?: React.ReactNode
  deck: Deck | undefined
  progress: number | undefined
  hasUpdate: boolean
  onImport: () => void
  recommended?: boolean
}) {
  const loading = progress !== undefined
  return (
    <Card className={cx('flex flex-col gap-3', deck?.enabled && 'ring-brand-200 dark:ring-brand-500/30')}>
      <div className="flex items-start justify-between gap-3">
        {cover}
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-center gap-1.5 font-semibold">
            {icon}
            {title}
            {recommended && <Badge tone="amber">Gợi ý bắt đầu</Badge>}
          </p>
          <p className="text-sm text-ink-500">{detail}</p>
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
            <span className="h-6 w-11 rounded-full bg-ink-200 transition-colors peer-checked:bg-brand-500 peer-focus-visible:ring-2 peer-focus-visible:ring-brand-500 dark:bg-ink-700" />
            <span className="absolute left-0.5 size-5 rounded-full bg-white shadow transition-transform peer-checked:translate-x-5" />
          </label>
        )}
      </div>
      {loading ? (
        <ProgressBar value={progress} label={`Đang nhập ${title}`} />
      ) : !deck ? (
        <Button variant={recommended ? 'primary' : 'secondary'} onClick={onImport} className="self-start">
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

function MyDecks({ decks }: { decks: Deck[] }) {
  const [title, setTitle] = useState('')
  const [lang, setLang] = useState<Language>('en')
  const [kind, setKind] = useState<Deck['kind']>('words')
  const [renaming, setRenaming] = useState<string | null>(null)
  const [newName, setNewName] = useState('')
  const [deleting, setDeleting] = useState<string | null>(null)
  return (
    <section className="mb-8">
      <h2 className="mb-1 text-lg font-semibold">📁 Bộ của tôi</h2>
      <p className="mb-3 text-sm text-ink-500">Tự tạo bộ để gom những từ, câu bạn thêm vào (vd. Từ lóng, Tiếng Anh công sở).</p>
      <div className="space-y-2">
        {decks.map((d) => (
          <Card key={d.id} className="flex flex-wrap items-center gap-3 p-4">
            {renaming === d.id ? (
              <form
                className="flex flex-1 gap-2"
                onSubmit={async (e) => {
                  e.preventDefault()
                  if (newName.trim()) await renameDeck(d.id, newName)
                  setRenaming(null)
                }}
              >
                <input className={cx(inputClass, 'py-1.5')} value={newName} onChange={(e) => setNewName(e.target.value)} autoFocus aria-label="Tên mới" />
                <Button type="submit" className="px-3 py-1.5 text-sm">
                  Lưu
                </Button>
              </form>
            ) : (
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{d.title}</p>
                <p className="text-sm text-ink-500">
                  {d.language === 'en' ? 'Tiếng Anh' : 'Tiếng Trung'} · {d.kind === 'words' ? 'từ' : 'câu'} · {d.count} thẻ
                </p>
              </div>
            )}
            <label className="relative inline-flex cursor-pointer items-center" title={d.enabled ? 'Đang bật' : 'Đang tắt'}>
              <input type="checkbox" className="peer sr-only" checked={d.enabled} onChange={(e) => setDeckEnabled(d.id, e.target.checked)} aria-label={`Bật bộ ${d.title}`} />
              <span className="h-6 w-11 rounded-full bg-ink-200 transition-colors peer-checked:bg-brand-500 dark:bg-ink-700" />
              <span className="absolute left-0.5 size-5 rounded-full bg-white shadow transition-transform peer-checked:translate-x-5" />
            </label>
            <Button variant="ghost" className="px-2 py-1.5" onClick={() => (setRenaming(d.id), setNewName(d.title))} aria-label="Đổi tên">
              <Pencil className="size-4" />
            </Button>
            {deleting === d.id ? (
              <span className="flex gap-1">
                <Button variant="ghost" className="px-2 py-1 text-xs" onClick={async () => (await deleteDeck(d, false), setDeleting(null))}>
                  Xóa bộ, giữ thẻ
                </Button>
                <Button variant="danger" className="px-2 py-1 text-xs" onClick={async () => (await deleteDeck(d, true), setDeleting(null))}>
                  Xóa cả thẻ
                </Button>
              </span>
            ) : (
              <Button variant="ghost" className="px-2 py-1.5 text-rose-600" onClick={() => setDeleting(d.id)} aria-label="Xóa bộ">
                <Trash2 className="size-4" />
              </Button>
            )}
          </Card>
        ))}
        <form
          className="flex flex-wrap gap-2"
          onSubmit={async (e) => {
            e.preventDefault()
            if (!title.trim()) return
            await createDeck(title, lang, kind)
            setTitle('')
          }}
        >
          <input className={cx(inputClass, 'min-w-48 flex-1 py-2')} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Tên bộ mới, vd. Từ lóng, Tiếng Anh công sở…" aria-label="Tên bộ mới" />
          <select className={selectClass} value={lang} onChange={(e) => setLang(e.target.value as Language)} aria-label="Ngôn ngữ">
            <option value="en">Tiếng Anh</option>
            <option value="zh">Tiếng Trung</option>
          </select>
          <select className={selectClass} value={kind} onChange={(e) => setKind(e.target.value as Deck['kind'])} aria-label="Loại">
            <option value="words">Từ</option>
            <option value="sentences">Câu</option>
          </select>
          <Button type="submit" variant="secondary" disabled={!title.trim()}>
            <FolderPlus className="size-4" /> Tạo bộ
          </Button>
        </form>
      </div>
    </section>
  )
}
