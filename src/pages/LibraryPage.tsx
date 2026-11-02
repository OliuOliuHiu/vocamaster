import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { useLiveQuery } from 'dexie-react-hooks'
import { BookText, MessagesSquare, Pencil, Search } from 'lucide-react'
import { db } from '@/db/db'
import { SITUATION_TITLES } from '@/db/cards'
import type { Language, SentenceCard, WordCard } from '@/db/types'
import { STATUS_LABEL, isLeech, sentenceStatus, wordStatus, type CardStatus } from '@/lib/status'
import { InteractiveText } from '@/components/InteractiveText'
import { ChineseText } from '@/components/ChineseText'
import { SentenceEditor } from '@/features/manage/SentenceEditor'
import { useSettings } from '@/lib/settings'
import { useState as useStateAlias } from 'react'
import { Badge, Button, Card, EmptyState, PageHeader, cx, inputClass, selectClass } from '@/components/ui'

const PAGE = 60
type WordFilter = 'all' | CardStatus | 'leech' | 'flagged' | 'user'
const WORD_FILTERS: { value: WordFilter; label: string }[] = [
  { value: 'all', label: 'Tất cả' },
  { value: 'new', label: STATUS_LABEL.new },
  { value: 'learning', label: STATUS_LABEL.learning },
  { value: 'mastered', label: STATUS_LABEL.mastered },
  { value: 'leech', label: 'Hay quên' },
  { value: 'flagged', label: 'Bị đánh dấu' },
  { value: 'user', label: 'Tự thêm' },
]

export default function LibraryPage() {
  const [params, setParams] = useSearchParams()
  const tab = params.get('tab') === 'cau' ? 'sentences' : 'words'
  const lang = (params.get('lang') === 'zh' ? 'zh' : 'en') as Language
  const set = (k: string, v: string) => setParams((p) => (p.set(k, v), p), { replace: true })

  return (
    <>
      <PageHeader title="Kho" subtitle="Toàn bộ từ vựng và câu của bạn" />
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <div className="inline-flex rounded-2xl bg-slate-100 p-1 dark:bg-slate-800" role="tablist">
          <TabButton active={tab === 'words'} onClick={() => set('tab', 'tu')} icon={<BookText className="size-4" />}>
            Từ vựng
          </TabButton>
          <TabButton active={tab === 'sentences'} onClick={() => set('tab', 'cau')} icon={<MessagesSquare className="size-4" />}>
            Kho câu
          </TabButton>
        </div>
        <select className={selectClass} value={lang} onChange={(e) => set('lang', e.target.value)} aria-label="Ngôn ngữ">
          <option value="en">Tiếng Anh</option>
          <option value="zh">Tiếng Trung</option>
        </select>
      </div>
      {tab === 'words' ? <WordList lang={lang} /> : <SentenceList lang={lang} />}
    </>
  )
}

function TabButton({ active, onClick, icon, children }: { active: boolean; onClick: () => void; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <button
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={cx(
        'flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-colors',
        active ? 'bg-white text-indigo-700 shadow-sm dark:bg-slate-900 dark:text-indigo-300' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200',
      )}
    >
      {icon}
      {children}
    </button>
  )
}

function matchesWordFilter(w: WordCard, f: WordFilter) {
  if (f === 'all') return true
  if (f === 'leech') return isLeech(w)
  if (f === 'flagged') return w.flagged
  if (f === 'user') return w.origin === 'user'
  return wordStatus(w) === f
}

function WordList({ lang }: { lang: Language }) {
  const [query, setQuery] = useState('')
  const [level, setLevel] = useState('all')
  const [filter, setFilter] = useState<WordFilter>('all')
  const [limit, setLimit] = useState(PAGE)
  const words = useLiveQuery(() => db.words.where('language').equals(lang).toArray(), [lang])

  const { hskSystem } = useSettings()
  // Hệ HSK 2.0: phân loại theo cấp cũ (từ không có trong HSK 2.0 gom vào một nhóm)
  const levelLabel = (w: WordCard) =>
    lang === 'zh' && hskSystem === '2.0' && w.origin === 'builtin' ? (w.oldHskLevel ? `HSK ${w.oldHskLevel} (2.0)` : 'Ngoài HSK 2.0') : w.level
  const levels = useMemo(() => [...new Set((words ?? []).map(levelLabel))].sort(), [words, hskSystem]) // eslint-disable-line react-hooks/exhaustive-deps
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return (words ?? [])
      .filter((w) => level === 'all' || levelLabel(w) === level)
      .filter((w) => matchesWordFilter(w, filter))
      .filter(
        (w) =>
          !q ||
          w.word.toLowerCase().includes(q) ||
          w.meaningVi?.toLowerCase().includes(q) ||
          w.pinyin?.normalize('NFD').replace(/[̀-ͯ\s]/g, '').includes(q.replace(/\s/g, '')) ||
          w.meaningEn.some((m) => m.toLowerCase().includes(q)),
      )
      .sort((a, b) => (a.frequencyRank ?? 1e9) - (b.frequencyRank ?? 1e9))
  }, [words, query, level, filter, hskSystem]) // eslint-disable-line react-hooks/exhaustive-deps

  if (words && words.length === 0) return <NoData what="từ vựng" />

  return (
    <>
      <div className="mb-4 flex flex-wrap gap-2">
        <div className="relative min-w-56 flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" />
          <input
            className={cx(inputClass, 'pl-9')}
            placeholder={lang === 'en' ? 'Tìm từ hoặc nghĩa…' : 'Tìm chữ Hán, pinyin hoặc nghĩa…'}
            value={query}
            onChange={(e) => (setQuery(e.target.value), setLimit(PAGE))}
            aria-label="Tìm kiếm từ"
          />
        </div>
        <select className={selectClass} value={level} onChange={(e) => setLevel(e.target.value)} aria-label="Cấp độ">
          <option value="all">Mọi cấp</option>
          {levels.map((l) => (
            <option key={l}>{l}</option>
          ))}
        </select>
        <select className={selectClass} value={filter} onChange={(e) => setFilter(e.target.value as WordFilter)} aria-label="Trạng thái">
          {WORD_FILTERS.map((f) => (
            <option key={f.value} value={f.value}>
              {f.label}
            </option>
          ))}
        </select>
      </div>
      <p className="mb-3 text-sm text-slate-500" aria-live="polite">
        {words ? `${filtered.length.toLocaleString('vi-VN')} từ` : 'Đang tải…'}
      </p>
      <ul className="grid gap-2 sm:grid-cols-2">
        {filtered.slice(0, limit).map((w) => (
          <li key={w.id}>
            <Link
              to={`/kho/tu/${encodeURIComponent(w.id)}`}
              className="flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-slate-200/80 transition hover:ring-indigo-300 dark:bg-slate-900 dark:ring-slate-800 dark:hover:ring-indigo-500/50"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-slate-50 text-xl dark:bg-slate-800">
                {w.emoji ?? (lang === 'zh' ? w.word[0] : w.word[0].toUpperCase())}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline gap-2">
                  <span className={cx('truncate font-semibold', lang === 'zh' && 'text-lg')}>{lang === 'zh' ? <ChineseText text={w.word} ruby={false} /> : w.word}</span>
                  {w.pinyin && <span className="truncate text-sm text-slate-500">{w.pinyin}</span>}
                </span>
                <span className="block truncate text-sm text-slate-500">
                  {w.meaningVi ?? w.meaningEn.slice(0, 2).join('; ') ?? ''}
                  {!w.meaningVi && !w.meaningEn.length && <em>chưa có nghĩa</em>}
                </span>
              </span>
              <Badge tone="slate">{levelLabel(w)}</Badge>
            </Link>
          </li>
        ))}
      </ul>
      {filtered.length > limit && (
        <div className="mt-4 text-center">
          <Button variant="secondary" onClick={() => setLimit((l) => l + PAGE)}>
            Xem thêm ({(filtered.length - limit).toLocaleString('vi-VN')})
          </Button>
        </div>
      )}
    </>
  )
}

function SentenceList({ lang }: { lang: Language }) {
  const [situation, setSituation] = useState('all')
  const [query, setQuery] = useState('')
  const sentences = useLiveQuery(() => db.sentences.where('language').equals(lang).toArray(), [lang])
  const dialogue = useLiveQuery(
    () => (situation === 'all' ? undefined : db.dialogues.get(`d-${lang}-${situation}`)),
    [lang, situation],
  )
  const situations = useMemo(() => [...new Set((sentences ?? []).flatMap((s) => (s.situation ? [s.situation] : [])))], [sentences])
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return (sentences ?? [])
      .filter((s) => situation === 'all' || s.situation === situation)
      .filter((s) => !q || s.text.toLowerCase().includes(q) || s.translationVi.toLowerCase().includes(q))
  }, [sentences, situation, query])

  if (sentences && sentences.length === 0) return <NoData what="câu" />

  return (
    <>
      <div className="mb-4 flex flex-wrap gap-2">
        <div className="relative min-w-56 flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" />
          <input className={cx(inputClass, 'pl-9')} placeholder="Tìm câu hoặc nghĩa…" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Tìm câu" />
        </div>
        <select className={selectClass} value={situation} onChange={(e) => setSituation(e.target.value)} aria-label="Tình huống">
          <option value="all">Mọi tình huống</option>
          {situations.map((s) => (
            <option key={s} value={s}>
              {SITUATION_TITLES[s]?.emoji} {SITUATION_TITLES[s]?.title ?? s}
            </option>
          ))}
        </select>
      </div>

      {dialogue && (
        <Card className="mb-5 bg-indigo-50/60 dark:bg-indigo-500/5">
          <h3 className="mb-3 flex items-center gap-2 font-semibold">
            <MessagesSquare className="size-4 text-indigo-500" /> Hội thoại mini: {dialogue.title}
          </h3>
          <ol className="space-y-3">
            {dialogue.lines.map((l, i) => (
              <li key={i} className={cx('flex flex-col', i % 2 === 1 && 'items-end text-right')}>
                <span className="text-xs font-medium text-slate-500">{l.speaker}</span>
                <span className={cx('rounded-2xl px-3 py-2', i % 2 === 1 ? 'bg-indigo-50 dark:bg-indigo-500/15' : 'bg-white dark:bg-slate-800')}>
                  <span className={cx('block leading-loose', lang === 'zh' && 'text-lg')}>
                    <InteractiveText text={l.text} language={lang} />
                  </span>
                </span>
                <span className="mt-1 text-sm text-slate-500">{l.vi}</span>
              </li>
            ))}
          </ol>
        </Card>
      )}

      <ul className="space-y-2">
        {filtered.map((s) => (
          <SentenceItem key={s.id} s={s} />
        ))}
      </ul>
    </>
  )
}

const REGISTER_LABEL = { casual: 'Thân mật', neutral: 'Trung tính', formal: 'Trang trọng' } as const

export function SentenceItem({ s }: { s: SentenceCard }) {
  const status = sentenceStatus(s)
  const settings = useSettings()
  const [editing, setEditing] = useStateAlias(false)
  return (
    <li className="rounded-2xl bg-white p-4 ring-1 ring-slate-200/80 dark:bg-slate-900 dark:ring-slate-800">
      <div className="flex items-start gap-2">
        <p className="flex-1 text-lg leading-loose">
          <InteractiveText text={s.text} language={s.language} keywords={s.keywords} />
        </p>
        <button onClick={() => setEditing((e) => !e)} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Sửa câu">
          <Pencil className="size-4" />
        </button>
      </div>
      {s.pinyin && !settings.showPinyin && <p className="text-sm text-slate-500">{s.pinyin}</p>}
      <p className="mt-1 text-slate-600 dark:text-slate-300">{s.translationVi}</p>
      {s.usageNote && <p className="mt-1 text-sm text-slate-500">💡 {s.usageNote}</p>}
      <div className="mt-2 flex flex-wrap gap-1.5">
        {s.register && <Badge tone="slate">{REGISTER_LABEL[s.register]}</Badge>}
        {s.level && <Badge tone="slate">{s.level}</Badge>}
        {s.situation && <Badge tone="indigo">{SITUATION_TITLES[s.situation]?.title ?? s.situation}</Badge>}
        {status !== 'new' && <Badge tone="emerald">{STATUS_LABEL[status]}</Badge>}
        {s.suspended && <Badge tone="amber">Tạm dừng</Badge>}
        {s.source?.timestamp && <Badge tone="slate">⏱ {s.source.timestamp}</Badge>}
      </div>
      {editing && <SentenceEditor card={s} onClose={() => setEditing(false)} />}
    </li>
  )
}

function NoData({ what }: { what: string }) {
  return (
    <EmptyState icon={<BookText className="size-10" />} title={`Chưa có ${what} nào`}>
      Hãy bật bộ dữ liệu trong{' '}
      <Link to="/cai-dat/du-lieu" className="font-medium text-indigo-600 hover:underline">
        Cài đặt → Bộ dữ liệu
      </Link>
      .
    </EmptyState>
  )
}
