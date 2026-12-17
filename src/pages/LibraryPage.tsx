import { useMemo, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router'
import { useLiveQuery } from 'dexie-react-hooks'
import { BookText, MessagesSquare, Pencil, Search, Star } from 'lucide-react'
import { db } from '@/db/db'
import { deckScope } from '@/db/deckScope'
import { SITUATION_TITLES } from '@/db/cards'
import type { Language, SentenceCard, WordCard } from '@/db/types'
import { STATUS_LABEL, isLeech, sentenceStatus, wordStatus, type CardStatus } from '@/lib/status'
import { InteractiveText } from '@/components/InteractiveText'
import { ChineseText, ViReading } from '@/components/ChineseText'
import { SentenceEditor } from '@/features/manage/SentenceEditor'
import { useSettings } from '@/lib/settings'
import { useState as useStateAlias } from 'react'
import { posLabel } from '@/lib/pos'
import { THEMES, isThemeId, themesOf } from '@/features/topics/themes'
import { Badge, Button, EmptyState, PageHeader, cx, inputClass, selectClass } from '@/components/ui'
import { useDefaultLanguage } from '@/hooks/useDefaultLanguage'
import { rememberLanguage } from '@/lib/lastLanguage'
import { DeckFilter, MoveBar, SelectMark, SelectToggle } from '@/features/manage/BulkMove'

const PAGE = 60
type WordFilter = 'all' | CardStatus | 'leech' | 'flagged' | 'user' | 'starred'
const WORD_FILTERS: { value: WordFilter; label: string }[] = [
  { value: 'all', label: 'Mọi trạng thái' },
  { value: 'new', label: STATUS_LABEL.new },
  { value: 'learning', label: STATUS_LABEL.learning },
  { value: 'mastered', label: STATUS_LABEL.mastered },
  { value: 'starred', label: '★ Đã ghim' },
  { value: 'leech', label: 'Hay quên' },
  { value: 'flagged', label: 'Bị đánh dấu' },
  { value: 'user', label: 'Tự thêm' },
]

export default function LibraryPage() {
  const [params, setParams] = useSearchParams()
  const tab = params.get('tab') === 'sentences' ? 'sentences' : 'words'
  const fallbackLang = useDefaultLanguage()
  const param = params.get('lang')
  const lang: Language = param === 'zh' || param === 'en' ? param : fallbackLang
  const set = (k: string, v: string) => setParams((p) => (p.set(k, v), p), { replace: true })

  return (
    <>
      <PageHeader title="Kho" subtitle="Toàn bộ từ vựng và câu của bạn" />
      <div className="mb-5 flex items-center justify-between gap-3">
        <div className="inline-flex min-w-0 rounded-2xl bg-ink-100 p-1 dark:bg-ink-800" role="tablist">
          <TabButton active={tab === 'words'} onClick={() => set('tab', 'words')} icon={<BookText className="size-4" />}>
            Từ vựng
          </TabButton>
          <TabButton active={tab === 'sentences'} onClick={() => set('tab', 'sentences')} icon={<MessagesSquare className="size-4" />}>
            Câu
          </TabButton>
        </div>
        <select className={cx(selectClass, 'shrink-0')} value={lang} onChange={(e) => (rememberLanguage(e.target.value as Language), set('lang', e.target.value))} aria-label="Ngôn ngữ">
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
        'flex items-center gap-2 whitespace-nowrap rounded-xl px-3.5 py-2 text-sm font-medium transition-colors',
        active ? 'bg-white text-brand-700 shadow-sm dark:bg-ink-900 dark:text-brand-300' : 'text-ink-500 hover:text-ink-800 dark:hover:text-ink-200',
      )}
    >
      {icon}
      {children}
    </button>
  )
}

function matchesWordFilter(w: WordCard, f: WordFilter) {
  if (f === 'all') return true
  if (f === 'starred') return !!w.starred
  if (f === 'leech') return isLeech(w)
  if (f === 'flagged') return w.flagged
  if (f === 'user') return w.origin === 'user'
  return wordStatus(w) === f
}

/**
 * Bộ lọc lưu trên URL (thay vì state) để mở một thẻ rồi quay lại vẫn giữ nguyên bộ lọc.
 * Giá trị mặc định thì xoá khỏi URL cho gọn.
 */
function useUrlState<T extends string = string>(key: string, def: NoInfer<T>): [T, (v: T) => void] {
  const [params, setParams] = useSearchParams()
  const value = (params.get(key) ?? def) as T
  const set = (v: T) =>
    setParams(
      (p) => {
        if (v === def) p.delete(key)
        else p.set(key, v)
        return p
      },
      { replace: true },
    )
  return [value, set]
}

function WordList({ lang }: { lang: Language }) {
  const [query, setQuery] = useUrlState('q', '')
  const [level, setLevel] = useUrlState('level', 'all')
  const [rawFilter, setFilter] = useUrlState<WordFilter>('status', 'all')
  const filter: WordFilter = WORD_FILTERS.some((f) => f.value === rawFilter) ? rawFilter : 'all'
  /** Lọc theo chủ đề; 'none' = chưa thuộc chủ đề nào */
  const [theme, setTheme] = useUrlState('theme', 'all')
  const [limit, setLimit] = useState(PAGE)
  const [deck, setDeck] = useUrlState('deck', 'all')
  const sel = useSelection()
  // Chỉ thẻ thuộc bộ đang bật; liveQuery theo dõi cả bảng decks nên bật/tắt bộ là cập nhật ngay
  const words = useLiveQuery(async () => {
    const scope = await deckScope()
    return (await db.words.where('language').equals(lang).toArray()).filter(scope.hasWord)
  }, [lang])

  const settings = useSettings()
  const { hskSystem } = settings
  // Hệ HSK 2.0: phân loại theo cấp cũ (từ không có trong HSK 2.0 gom vào một nhóm)
  const levelLabel = (w: WordCard) =>
    lang === 'zh' && hskSystem === '2.0' && w.origin === 'builtin' ? (w.oldHskLevel ? `HSK ${w.oldHskLevel} (2.0)` : 'Ngoài HSK 2.0') : w.level
  const levels = useMemo(() => [...new Set((words ?? []).map(levelLabel))].sort(), [words, hskSystem]) // eslint-disable-line react-hooks/exhaustive-deps
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return (words ?? [])
      .filter((w) => deck === 'all' || w.deckId === deck)
      .filter((w) => level === 'all' || levelLabel(w) === level)
      .filter((w) => matchesWordFilter(w, filter))
      .filter((w) => theme === 'all' || (theme === 'none' ? themesOf(w).length === 0 : isThemeId(theme) && themesOf(w).includes(theme)))
      .filter(
        (w) =>
          !q ||
          w.word.toLowerCase().includes(q) ||
          w.meaningVi?.toLowerCase().includes(q) ||
          w.pinyin?.normalize('NFD').replace(/[̀-ͯ\s]/g, '').includes(q.replace(/\s/g, '')) ||
          w.meaningEn.some((m) => m.toLowerCase().includes(q)),
      )
      .sort((a, b) => (a.frequencyRank ?? 1e9) - (b.frequencyRank ?? 1e9))
  }, [words, query, deck, level, filter, theme, hskSystem]) // eslint-disable-line react-hooks/exhaustive-deps

  // Cùng mặt chữ nhưng khác nghĩa (vd. "last" hạn định từ / danh từ) → hiện từ loại để phân biệt
  const duplicated = useMemo(() => {
    const seen = new Map<string, number>()
    for (const w of words ?? []) seen.set(w.word, (seen.get(w.word) ?? 0) + 1)
    return new Set([...seen].filter(([, n]) => n > 1).map(([k]) => k))
  }, [words])

  if (words && words.length === 0) return <NoData what="từ vựng" />

  return (
    <>
      {/* Ô tìm luôn rộng tối thiểu 14rem (như tab Câu); màn vừa thì ô tìm chiếm cả hàng, 4 bộ lọc xuống hàng dưới */}
      <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-[minmax(14rem,1fr)_auto_auto_auto_auto]">
        <div className="relative col-span-2 sm:col-span-4 lg:col-span-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink-400" />
          <input
            className={cx(inputClass, 'pl-9')}
            placeholder={lang === 'en' ? 'Tìm từ hoặc nghĩa…' : 'Tìm chữ Hán, pinyin hoặc nghĩa…'}
            value={query}
            onChange={(e) => (setQuery(e.target.value), setLimit(PAGE))}
            aria-label="Tìm kiếm từ"
          />
        </div>
        <select className={cx(selectClass, 'w-full min-w-0')} value={level} onChange={(e) => setLevel(e.target.value)} aria-label="Cấp độ">
          <option value="all">Mọi cấp</option>
          {levels.map((l) => (
            <option key={l}>{l}</option>
          ))}
        </select>
        <DeckFilter table="words" language={lang} value={deck} onChange={(v) => (setDeck(v), setLimit(PAGE))} />
        <select className={cx(selectClass, 'w-full min-w-0')} value={theme} onChange={(e) => (setTheme(e.target.value), setLimit(PAGE))} aria-label="Chủ đề">
          <option value="all">Mọi chủ đề</option>
          {THEMES.map((t) => (
            <option key={t.id} value={t.id}>
              {t.title}
            </option>
          ))}
          <option value="none">Chưa thuộc chủ đề nào</option>
        </select>
        <select className={cx(selectClass, 'w-full min-w-0')} value={filter} onChange={(e) => setFilter(e.target.value as WordFilter)} aria-label="Trạng thái">
          {WORD_FILTERS.map((f) => (
            <option key={f.value} value={f.value}>
              {f.label}
            </option>
          ))}
        </select>
      </div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-ink-500" aria-live="polite">
          {words ? `${filtered.length.toLocaleString('vi-VN')} từ` : 'Đang tải…'}
        </p>
        <SelectToggle active={sel.active} onClick={sel.toggleMode} />
      </div>
      {sel.notice && <p className="mb-3 rounded-xl bg-jade-100 px-3 py-2 text-sm text-jade-700 dark:bg-jade-500/15 dark:text-jade-300" role="status">{sel.notice}</p>}
      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {filtered.slice(0, limit).map((w) => (
          <li key={w.id} className="min-w-0">
            <CardLink
              to={`/library/words/${encodeURIComponent(w.id)}`}
              selecting={sel.active}
              checked={sel.has(w.id)}
              onToggle={() => sel.toggle(w.id)}
              className="flex w-full items-center gap-3 rounded-2xl bg-white p-3 text-left ring-1 ring-ink-200/70 transition duration-150 hover:-translate-y-px hover:shadow-card hover:ring-ink-300 dark:bg-ink-900 dark:ring-ink-800 dark:hover:ring-ink-700"
            >
              {sel.active && <SelectMark checked={sel.has(w.id)} />}
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-ink-50 text-xl dark:bg-ink-800">
                {(settings.showEmoji && w.emoji) || (lang === 'zh' ? w.word[0] : w.word[0].toUpperCase())}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline gap-2">
                  <span className={cx('truncate font-semibold', lang === 'zh' && 'text-lg')}>{lang === 'zh' ? <ChineseText text={w.word} ruby={false} /> : w.word}</span>
                  {w.pinyin && <span className="truncate text-sm text-ink-500">{w.pinyin}</span>}
                  <ViReading pinyin={w.pinyin} className="truncate text-sm" />
                  {duplicated.has(w.word) && w.pos.length > 0 && <span className="shrink-0 text-xs text-ink-400 italic">{posLabel(w.pos.slice(0, 1), w.language)}</span>}
                  {w.starred && <Star className="size-3.5 shrink-0 fill-amber-400 text-amber-400" aria-label="Đã ghim" />}
                </span>
                <span className="block truncate text-sm text-ink-500">
                  {w.meaningVi ?? w.meaningEn.slice(0, 2).join('; ') ?? ''}
                  {!w.meaningVi && !w.meaningEn.length && <em>chưa có nghĩa</em>}
                </span>
              </span>
              <span className={cx('shrink-0 rounded-md px-1.5 py-0.5 text-[0.7rem] font-semibold tabular-nums ring-1 ring-inset', lang === 'zh' ? 'bg-seal-500/10 text-seal-600 ring-seal-500/20 dark:text-seal-400' : 'bg-brand-500/10 text-brand-700 ring-brand-500/20 dark:text-brand-300')}>{levelLabel(w)}</span>
            </CardLink>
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
      {sel.active && (
        <MoveBar table="words" language={lang} selected={sel.ids} total={filtered.length} onSelectAll={() => sel.setAll(filtered.map((w) => w.id))} onClear={sel.clear} onDone={sel.finish} />
      )}
    </>
  )
}

function SentenceList({ lang }: { lang: Language }) {
  const [situation, setSituation] = useUrlState('situation', 'all')
  const [query, setQuery] = useUrlState('q', '')
  const [deck, setDeck] = useUrlState('deck', 'all')
  const sel = useSelection()
  const sentences = useLiveQuery(async () => {
    const scope = await deckScope()
    return (await db.sentences.where('language').equals(lang).toArray()).filter(scope.hasSentence)
  }, [lang])
  const situations = useMemo(() => [...new Set((sentences ?? []).flatMap((s) => (s.situation ? [s.situation] : [])))], [sentences])
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return (sentences ?? [])
      .filter((s) => deck === 'all' || s.deckId === deck)
      .filter((s) => situation === 'all' || s.situation === situation)
      .filter((s) => !q || s.text.toLowerCase().includes(q) || s.translationVi.toLowerCase().includes(q))
  }, [sentences, deck, situation, query])

  if (sentences && sentences.length === 0) return <NoData what="câu" />

  return (
    <>
      <div className="mb-4 flex flex-wrap gap-2">
        <div className="relative min-w-0 flex-1 basis-56">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink-400" />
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
        <div className="basis-48">
          <DeckFilter table="sentences" language={lang} value={deck} onChange={setDeck} />
        </div>
      </div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-ink-500" aria-live="polite">
          {sentences ? `${filtered.length.toLocaleString('vi-VN')} câu` : 'Đang tải…'}
        </p>
        <SelectToggle active={sel.active} onClick={sel.toggleMode} />
      </div>
      {sel.notice && <p className="mb-3 rounded-xl bg-jade-100 px-3 py-2 text-sm text-jade-700 dark:bg-jade-500/15 dark:text-jade-300" role="status">{sel.notice}</p>}

      <ul className="space-y-2">
        {filtered.map((s) => (
          <SentenceItem key={s.id} s={s} select={sel.active ? { checked: sel.has(s.id), onToggle: () => sel.toggle(s.id) } : undefined} />
        ))}
      </ul>
      {sel.active && (
        <MoveBar table="sentences" language={lang} selected={sel.ids} total={filtered.length} onSelectAll={() => sel.setAll(filtered.map((s) => s.id))} onClear={sel.clear} onDone={sel.finish} />
      )}
    </>
  )
}

const REGISTER_LABEL = { casual: 'Thân mật', neutral: 'Trung tính', formal: 'Trang trọng' } as const

export function SentenceItem({ s, select }: { s: SentenceCard; select?: { checked: boolean; onToggle: () => void } }) {
  const status = sentenceStatus(s)
  const settings = useSettings()
  const [editing, setEditing] = useStateAlias(false)
  return (
    <li
      className={cx('rounded-2xl bg-white p-4 ring-1 ring-ink-200/80 dark:bg-ink-900 dark:ring-ink-800', select && 'cursor-pointer', select?.checked && 'ring-2 ring-brand-500')}
      onClick={select?.onToggle}
      aria-selected={select?.checked}
    >
      <div className="flex items-start gap-2">
        {select && <SelectMark checked={select.checked} />}
        <p className="flex-1 text-lg leading-loose">
          {/* Đang chọn: bấm vào đâu cũng là tích chọn, không mở tra từ */}
          {select ? s.text : <InteractiveText text={s.text} language={s.language} keywords={s.keywords} />}
        </p>
        {!select && <button onClick={() => setEditing((e) => !e)} className="rounded-lg p-1.5 text-ink-400 hover:bg-ink-100 dark:hover:bg-ink-800" aria-label="Sửa câu">
          <Pencil className="size-4" />
        </button>}
      </div>
      {s.pinyin && !settings.showPinyin && <p className="text-sm text-ink-500">{s.pinyin}</p>}
      {s.language === 'zh' && <ViReading pinyin={s.pinyin} className="block text-sm" />}
      <p className="mt-1 text-ink-600 dark:text-ink-300">{s.translationVi}</p>
      {s.usageNote && <p className="mt-1 text-sm text-ink-500">💡 {s.usageNote}</p>}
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

/** Ô thẻ: bình thường là link mở thẻ; đang chọn thì bấm để tích/bỏ tích */
function CardLink({ to, selecting, checked, onToggle, className, children }: { to: string; selecting: boolean; checked: boolean; onToggle: () => void; className: string; children: React.ReactNode }) {
  const location = useLocation()
  if (selecting)
    return (
      <button type="button" className={cx(className, checked && 'ring-2 ring-brand-500')} onClick={onToggle} aria-pressed={checked}>
        {children}
      </button>
    )
  // Gửi kèm URL Kho hiện tại (có bộ lọc) để nút quay lại ở trang chi tiết trở về đúng chỗ
  return (
    <Link to={to} state={{ from: `${location.pathname}${location.search}` }} className={className}>
      {children}
    </Link>
  )
}

/** Trạng thái chọn nhiều thẻ để chuyển bộ */
function useSelection() {
  const [active, setActive] = useState(false)
  const [ids, setIds] = useState<ReadonlySet<string>>(new Set())
  const [notice, setNotice] = useState<string>()
  return {
    active,
    ids,
    notice,
    has: (id: string) => ids.has(id),
    toggle: (id: string) =>
      setIds((prev) => {
        const next = new Set(prev)
        if (!next.delete(id)) next.add(id)
        return next
      }),
    setAll: (all: string[]) => setIds(new Set(all)),
    clear: () => setIds(new Set()),
    toggleMode: () => {
      setActive((a) => !a)
      setIds(new Set())
      setNotice(undefined)
    },
    finish: (message: string) => {
      setActive(false)
      setIds(new Set())
      setNotice(message)
    },
  }
}

function NoData({ what }: { what: string }) {
  return (
    <EmptyState mascot="reading" title={`Chưa có ${what} nào`}>
      Hãy bật bộ dữ liệu trong{' '}
      <Link to="/settings/decks" className="font-medium text-brand-600 hover:underline">
        Cài đặt → Bộ dữ liệu
      </Link>
      .
    </EmptyState>
  )
}
