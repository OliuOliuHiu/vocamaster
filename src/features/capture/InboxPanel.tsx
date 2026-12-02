import { useEffect, useMemo, useRef, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'react-router'
import { Check, ChevronDown, ChevronUp, Inbox, Loader2, Sparkles, Trash2, Volume2 } from 'lucide-react'
import { db } from '@/db/db'
import type { Language, Register, SentenceCard, WordCard } from '@/db/types'
import { aiSentenceInfo, aiWordInfo } from '@/lib/ai'
import { useSettings, type AppSettings } from '@/lib/settings'
import { useSpeak } from '@/hooks/useSpeak'
import { approveSentence, deleteSentence, findExistingWordOrLemma, knownWordsIn, type WordDraft } from '@/features/add/store'
import { SuggestBadge, WordComposer } from '@/features/add/WordComposer'
import { moveToDeck } from '@/features/manage/store'
import { aiPatch, emptyDraft, prefillWord } from '@/features/add/prefill'
import { zhFont } from '@/components/DiffView'
import { Badge, Button, Card, EmptyState, cx, inputClass, selectClass } from '@/components/ui'

export function InboxPanel({ onToast }: { onToast: (text: string, tone?: 'ok' | 'error') => void }) {
  const sentences = useLiveQuery(() => db.sentences.where('status').equals('inbox').reverse().sortBy('createdAt'), [])
  const words = useLiveQuery(() => db.words.filter((w) => !!w.inbox).toArray(), [])
  if (!sentences || !words) return null
  if (!sentences.length && !words.length)
    return (
      <EmptyState icon={<Inbox className="size-10" />} title="Inbox trống">
        Câu bạn bắt được (Thêm nhanh, chia sẻ, OCR, phụ đề) và từ thêm hàng loạt sẽ chờ ở đây để duyệt trước khi vào lịch học.
      </EmptyState>
    )
  return (
    <div className="space-y-6">
      {sentences.length > 0 && (
        <section>
          <h3 className="mb-2 font-semibold">Câu chờ duyệt ({sentences.length})</h3>
          <ul className="space-y-3">
            {sentences.map((s, i) => (
              <InboxSentence key={s.id} sentence={s} defaultOpen={i === 0} onToast={onToast} />
            ))}
          </ul>
        </section>
      )}
      {words.length > 0 && (
        <section>
          <h3 className="mb-2 font-semibold">Từ chờ duyệt ({words.length})</h3>
          <ul className="space-y-2">
            {words.map((w) => (
              <InboxWord key={w.id} word={w} onToast={onToast} />
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}

// ───────────────────────────── Câu ─────────────────────────────

/** Tách câu thành mảnh để chạm chọn từ khóa (giữ vị trí ký tự). */
function tokensOf(text: string, language: Language): { text: string; start: number; end: number; word: boolean }[] {
  const out: { text: string; start: number; end: number; word: boolean }[] = []
  if (language === 'zh') {
    const seg = new Intl.Segmenter('zh', { granularity: 'word' })
    for (const s of seg.segment(text)) out.push({ text: s.segment, start: s.index, end: s.index + s.segment.length, word: !!s.isWordLike })
    return out
  }
  const re = /[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*|[^\p{L}\p{N}]+/gu
  for (const m of text.matchAll(re)) out.push({ text: m[0], start: m.index!, end: m.index! + m[0].length, word: /[\p{L}\p{N}]/u.test(m[0]) })
  return out
}

async function makeWordDraft(keyword: string, language: Language, settings: AppSettings, context: string): Promise<WordDraft> {
  const { draft } = await prefillWord(keyword, language)
  if (!draft.meaningVi && settings.apiKeys.claude) {
    try {
      const info = await aiWordInfo(settings.apiKeys.claude, settings.aiModel, { word: draft.word, language, pinyin: draft.pinyin, context })
      Object.assign(draft, aiPatch(draft, info))
    } catch {
      /* không có nghĩa thì người dùng tự gõ trong phần xem trước, hoặc sửa sau trong Kho */
    }
  }
  return draft
}

/** Xem trước từ khóa: đã có trong kho, hoặc bản nháp từ mới (nghĩa gợi ý, sửa được trước khi duyệt). */
type KeywordPreview = { status: 'loading' } | { status: 'existing'; word: WordCard } | { status: 'new'; draft: WordDraft }

function KeywordPreviews({
  keywords,
  previews,
  language,
  onMeaning,
}: {
  keywords: string[]
  previews: Record<string, KeywordPreview>
  language: Language
  onMeaning: (keyword: string, meaningVi: string) => void
}) {
  if (!keywords.length) return null
  return (
    <ul className="mt-2 space-y-1.5" aria-label="Xem trước từ khóa">
      {keywords.map((k) => {
        const p = previews[k] ?? { status: 'loading' }
        return (
          <li key={k} className="rounded-xl border border-ink-200 px-3 py-2 text-sm dark:border-ink-700">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <strong className={cx('text-base', zhFont(language))}>{k}</strong>
              {p.status === 'new' && p.draft.inflectedFrom && <span className={cx('text-ink-500', zhFont(language))}>→ {p.draft.word}</span>}
              {p.status === 'new' && (p.draft.pinyin || p.draft.ipa) && <span className="text-ink-500">{p.draft.pinyin || p.draft.ipa}</span>}
              {p.status === 'new' && p.draft.pos.length > 0 && <span className="text-xs text-ink-400">{p.draft.pos.join(', ')}</span>}
              {p.status === 'existing' && <Badge tone="emerald">Đã có trong kho</Badge>}
              {p.status === 'new' && <Badge tone="slate">Từ mới</Badge>}
              {p.status === 'new' && p.draft.meaningVi && p.draft.suggested?.meaningVi && <SuggestBadge source={p.draft.suggested.meaningVi} />}
            </div>
            {p.status === 'loading' && (
              <p className="mt-1 flex items-center gap-1.5 text-ink-500">
                <Loader2 className="size-3.5 animate-spin" /> Đang tìm nghĩa…
              </p>
            )}
            {p.status === 'existing' && <p className="mt-1 text-ink-500">{p.word.meaningVi ?? p.word.meaningEn.slice(0, 2).join('; ')}</p>}
            {p.status === 'new' && (
              <input
                className={cx(inputClass, 'mt-1 py-1.5 text-sm')}
                value={p.draft.meaningVi}
                onChange={(e) => onMeaning(k, e.target.value)}
                placeholder="Nghĩa tiếng Việt (để trống thì bổ sung sau trong Kho)"
                aria-label={`Nghĩa tiếng Việt của “${k}”`}
              />
            )}
          </li>
        )
      })}
    </ul>
  )
}

function InboxSentence({ sentence, defaultOpen, onToast }: { sentence: SentenceCard; defaultOpen: boolean; onToast: (t: string, tone?: 'ok' | 'error') => void }) {
  const settings = useSettings()
  const { say } = useSpeak()
  const lang = sentence.language
  const [open, setOpen] = useState(defaultOpen)
  const [text, setText] = useState(sentence.text)
  const [translation, setTranslation] = useState(sentence.translationVi)
  const [note, setNote] = useState(sentence.usageNote ?? '')
  const [register, setRegister] = useState<Register | ''>(sentence.register ?? '')
  const [sourceTitle, setSourceTitle] = useState(sentence.source?.title ?? '')
  const [speaker, setSpeaker] = useState(sentence.source?.speaker ?? '')
  const [timestamp, setTimestamp] = useState(sentence.source?.timestamp ?? '')
  const [keywords, setKeywords] = useState<string[]>(sentence.keywords.map((k) => k.text))
  const [deckId, setDeckId] = useState(sentence.deckId)
  const decks = useLiveQuery(() => db.decks.where('language').equals(lang).filter((d) => d.kind === 'sentences' && d.source === 'user').toArray(), [lang])
  const [known, setKnown] = useState<{ text: string; start: number; end: number }[]>([])
  const [ai, setAi] = useState<'idle' | 'running'>('idle')
  const [busy, setBusy] = useState(false)
  const sentenceRef = useRef<HTMLParagraphElement>(null)
  const autoAi = useRef(false)
  const [previews, setPreviews] = useState<Record<string, KeywordPreview>>({})
  const requested = useRef(new Set<string>())

  // Mỗi từ khóa mới chọn: tìm trong kho, chưa có thì điền sẵn nghĩa (từ điển → AI) để xem/sửa trước khi duyệt.
  // Cài đặt (API key) tải xong sau → thử lại những từ còn thiếu nghĩa, không đè nghĩa đã có.
  const claudeKey = settings.apiKeys.claude
  useEffect(() => {
    for (const k of keywords) {
      const reqKey = `${k}|${claudeKey ? 'ai' : ''}`
      if (requested.current.has(reqKey)) continue
      requested.current.add(reqKey)
      setPreviews((p) => (p[k] ? p : { ...p, [k]: { status: 'loading' } }))
      ;(async (): Promise<KeywordPreview> => {
        const word = await findExistingWordOrLemma(lang, k)
        return word ? { status: 'existing', word } : { status: 'new', draft: await makeWordDraft(k, lang, settings, text) }
      })()
        .catch((): KeywordPreview => ({ status: 'new', draft: emptyDraft(lang, k) }))
        .then((preview) =>
          setPreviews((p) => {
            const cur = p[k]
            if (cur?.status === 'new' && (cur.draft.meaningVi || (preview.status === 'new' && !preview.draft.meaningVi))) return p
            return { ...p, [k]: preview }
          }),
        )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [keywords, lang, claudeKey])

  const setKeywordMeaning = (k: string, meaningVi: string) =>
    setPreviews((p) => {
      const cur = p[k]
      if (cur?.status !== 'new') return p
      const suggested = { ...cur.draft.suggested }
      delete suggested.meaningVi
      return { ...p, [k]: { status: 'new', draft: { ...cur.draft, meaningVi, suggested } } }
    })

  useEffect(() => {
    knownWordsIn(text, lang).then(setKnown)
  }, [text, lang])

  /** overwrite: người dùng bấm “Đề xuất của AI” → AI điền mọi ô (từ khóa AI thêm vào từ khóa đã chọn). */
  const runAi = async (overwrite = false) => {
    const key = settings.apiKeys.claude
    if (!key) return
    setAi('running')
    try {
      const info = await aiSentenceInfo(key, settings.aiModel, { text, language: lang })
      const aiKeywords = info.keywords.filter((x) => text.includes(x))
      setTranslation((t) => (overwrite ? info.translationVi || t : t || info.translationVi))
      setNote((n) => (overwrite ? info.usageNote || n : n || info.usageNote))
      setRegister((r) => (overwrite ? info.register || r : r || info.register))
      setKeywords((k) => (overwrite ? [...new Set([...k, ...aiKeywords])] : k.length ? k : aiKeywords))
    } catch (e) {
      onToast((e as Error).message, 'error')
    } finally {
      setAi('idle')
    }
  }
  // Có API key: tự điền khi mở câu chưa có bản dịch (chờ cài đặt tải xong mới biết có key)
  useEffect(() => {
    if (open && !translation && settings.apiKeys.claude && !autoAi.current) {
      autoAi.current = true
      runAi()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, settings.apiKeys.claude])

  const toggleKeyword = (k: string) => setKeywords((list) => (list.includes(k) ? list.filter((x) => x !== k) : [...list, k]))
  const addSelection = () => {
    const sel = window.getSelection()
    const t = sel?.toString().trim()
    if (!t || !sentenceRef.current?.contains(sel!.anchorNode)) return onToast('Hãy bôi đen một từ hoặc cụm từ trong câu trước.', 'error')
    if (text.includes(t) && !keywords.includes(t)) setKeywords((k) => [...k, t])
  }

  const approve = async () => {
    setBusy(true)
    try {
      const { createdWords } = await approveSentence(
        sentence.id,
        {
          text: text.trim(),
          translationVi: translation.trim(),
          usageNote: note.trim(),
          register: register || undefined,
          source: sourceTitle || speaker || timestamp ? { ...(sentence.source ?? { kind: 'other' }), title: sourceTitle || undefined, speaker: speaker || undefined, timestamp: timestamp || undefined } : sentence.source,
          keywords,
        },
        (kw, language) => {
          const p = previews[kw]
          return p?.status === 'new' ? Promise.resolve(p.draft) : makeWordDraft(kw, language, settings, text)
        },
      )
      if (deckId !== sentence.deckId) await moveToDeck('sentences', sentence.id, sentence.deckId, deckId)
      onToast(`Đã duyệt câu${createdWords.length ? ` · tạo ${createdWords.length} từ mới: ${createdWords.join(', ')}` : ''}`)
    } catch (e) {
      onToast((e as Error).message, 'error')
      setBusy(false)
    }
  }

  const tokens = useMemo(() => tokensOf(text, lang), [text, lang])
  const isKnown = (t: { start: number; end: number }) => known.some((k) => t.start >= k.start && t.end <= k.end)

  return (
    <li>
      <Card className="p-4">
        <div className="flex items-start gap-2">
          <button onClick={() => setOpen((o) => !o)} className="min-w-0 flex-1 text-left" aria-expanded={open}>
            <p className={cx('text-lg', zhFont(lang))}>{text}</p>
            {!open && <p className="text-sm text-ink-500">{translation || 'Chưa có bản dịch'}</p>}
          </button>
          <Badge tone="slate">{lang === 'en' ? 'EN' : '中文'}</Badge>
          <button onClick={() => setOpen((o) => !o)} className="p-1 text-ink-400" aria-label={open ? 'Thu gọn' : 'Mở rộng'}>
            {open ? <ChevronUp className="size-5" /> : <ChevronDown className="size-5" />}
          </button>
        </div>

        {open && (
          <div className="mt-4 space-y-3">
            <div>
              <p className="mb-1 text-sm text-ink-500">
                Chạm vào từ để chọn làm <strong>từ khóa</strong> (từ đã có trong kho được gạch chân xanh). Muốn chọn cả cụm: bôi đen rồi bấm “Chọn cụm đang bôi đen”.
              </p>
              <p ref={sentenceRef} className={cx('flex flex-wrap items-baseline text-xl leading-loose', zhFont(lang))}>
                {tokens.map((t, i) => {
                  const selected = keywords.some((k) => k === t.text || (k.includes(t.text) && t.word && text.indexOf(k) <= t.start && text.indexOf(k) + k.length >= t.end))
                  return t.word ? (
                    <button
                      key={i}
                      type="button"
                      onClick={() => toggleKeyword(t.text)}
                      className={cx(
                        'rounded px-0.5 transition',
                        selected ? 'bg-amber-200 font-semibold text-amber-950 dark:bg-amber-500/40 dark:text-amber-50' : 'hover:bg-ink-100 dark:hover:bg-ink-800',
                        isKnown(t) && 'underline decoration-emerald-500 decoration-2 underline-offset-4',
                      )}
                    >
                      {t.text}
                    </button>
                  ) : (
                    <span key={i} className="whitespace-pre">
                      {t.text}
                    </span>
                  )
                })}
                <button type="button" onClick={() => say(text, lang)} className="ml-2 self-center rounded-full bg-brand-50 p-1.5 text-brand-600 dark:bg-brand-500/15" aria-label="Nghe câu">
                  <Volume2 className="size-4" />
                </button>
              </p>
              {sentence.pinyin && <p className="text-sm text-ink-500">{sentence.pinyin}</p>}
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                <Button variant="ghost" className="px-2 py-1 text-sm" onClick={addSelection}>
                  Chọn cụm đang bôi đen
                </Button>
                {keywords.map((k) => (
                  <button key={k} onClick={() => toggleKeyword(k)} className="rounded-full bg-amber-100 px-2.5 py-0.5 text-sm text-amber-900 dark:bg-amber-500/20 dark:text-amber-100" title="Bỏ chọn">
                    {k} ✕
                  </button>
                ))}
              </div>
              <KeywordPreviews keywords={keywords} previews={previews} language={lang} onMeaning={setKeywordMeaning} />
            </div>

            <label className="block text-sm">
              <span className="text-ink-500">Câu (sửa nếu bắt sai)</span>
              <input className={cx(inputClass, 'mt-1', zhFont(lang))} value={text} onChange={(e) => setText(e.target.value)} />
            </label>
            <div className="flex flex-wrap items-center justify-between gap-2">
              {decks?.length ? (
                <label className="flex items-center gap-2 text-sm">
                  <span className="font-medium text-ink-600 dark:text-ink-300">Lưu vào bộ</span>
                  <select className={cx(selectClass, 'py-2')} value={deckId} onChange={(e) => setDeckId(e.target.value)} aria-label="Lưu vào bộ câu">
                    {decks.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.title}
                      </option>
                    ))}
                  </select>
                </label>
              ) : (
                <span />
              )}
              {settings.apiKeys.claude ? (
                <Button variant="secondary" className="px-3 py-1.5 text-sm" onClick={() => runAi(true)} disabled={ai === 'running'} title="AI dịch, ghi chú, sắc thái và gợi ý từ khóa — xem lại rồi mới duyệt">
                  {ai === 'running' ? <Loader2 className="size-4 animate-spin" /> : <Sparkles className="size-4" />} Đề xuất của AI
                </Button>
              ) : (
                <Link to="/settings/api-keys" className="text-sm text-brand-600 underline">
                  Thêm Claude API key để AI dịch
                </Link>
              )}
            </div>
            <label className="block text-sm">
              <span className="text-ink-500">Nghĩa tiếng Việt</span>
              <input className={cx(inputClass, 'mt-1')} value={translation} onChange={(e) => setTranslation(e.target.value)} placeholder={settings.apiKeys.claude ? 'AI đang điền…' : 'Gõ bản dịch tự nhiên…'} />
            </label>
            <label className="block text-sm">
              <span className="text-ink-500">Ghi chú cách dùng</span>
              <input className={cx(inputClass, 'mt-1')} value={note} onChange={(e) => setNote(e.target.value)} />
            </label>
            <div className="grid gap-2 sm:grid-cols-4">
              <label className="text-sm sm:col-span-2">
                <span className="text-ink-500">Gặp ở đâu (phim, bài báo…)</span>
                <input className={cx(inputClass, 'mt-1 py-2')} value={sourceTitle} onChange={(e) => setSourceTitle(e.target.value)} placeholder="Friends S01E03" />
              </label>
              <label className="text-sm">
                <span className="text-ink-500">Ai nói</span>
                <input className={cx(inputClass, 'mt-1 py-2')} value={speaker} onChange={(e) => setSpeaker(e.target.value)} />
              </label>
              <label className="text-sm">
                <span className="text-ink-500">Mốc thời gian</span>
                <input className={cx(inputClass, 'mt-1 py-2')} value={timestamp} onChange={(e) => setTimestamp(e.target.value)} placeholder="00:12:31" />
              </label>
            </div>
            <label className="flex items-center gap-2 text-sm">
              <span className="text-ink-500">Sắc thái:</span>
              <select className={selectClass} value={register} onChange={(e) => setRegister(e.target.value as Register | '')}>
                <option value="">—</option>
                <option value="casual">Thân mật</option>
                <option value="neutral">Trung tính</option>
                <option value="formal">Trang trọng</option>
              </select>
            </label>
            <div className="flex flex-wrap gap-2 pt-1">
              <Button onClick={approve} disabled={busy || !text.trim()}>
                {busy ? <Loader2 className="size-4 animate-spin" /> : <Check className="size-4" />} Duyệt
                {keywords.length ? ` (${keywords.length} từ khóa)` : ''}
              </Button>
              <Button
                variant="ghost"
                onClick={async () => {
                  await deleteSentence(sentence.id)
                  onToast('Đã xóa câu')
                }}
              >
                <Trash2 className="size-4" /> Xóa
              </Button>
              {!translation && <span className="self-center text-xs text-amber-600">Nên có bản dịch trước khi duyệt</span>}
            </div>
          </div>
        )}
      </Card>
    </li>
  )
}

// ───────────────────────────── Từ ─────────────────────────────

function InboxWord({ word, onToast }: { word: WordCard; onToast: (t: string, tone?: 'ok' | 'error') => void }) {
  const [open, setOpen] = useState(false)
  if (open)
    return (
      <li>
        <Card className="p-4">
          <WordComposer
            editing={word}
            onSaved={() => {
              onToast(`Đã duyệt “${word.word}”`)
              setOpen(false)
            }}
          />
          <Button variant="ghost" className="mt-2" onClick={() => setOpen(false)}>
            Đóng
          </Button>
        </Card>
      </li>
    )
  return (
    <li>
      <Card className="flex items-center gap-3 p-3">
        <span className="text-2xl">{word.emoji ?? '📝'}</span>
        <div className="min-w-0 flex-1">
          <p className={cx('font-semibold', zhFont(word.language))}>
            {word.word} {word.pinyin && <span className="text-sm font-normal text-ink-500">{word.pinyin}</span>}
          </p>
          <p className="truncate text-sm text-ink-500">{word.meaningVi ?? (word.meaningEn.slice(0, 2).join('; ') || 'chưa có nghĩa')}</p>
        </div>
        <Button variant="secondary" className="px-3 py-1.5 text-sm" onClick={() => setOpen(true)}>
          Duyệt kỹ
        </Button>
        <Button
          variant="ghost"
          className="px-3 py-1.5 text-sm"
          onClick={async () => {
            // Chỉ gỡ cờ chờ duyệt — giữ nguyên nghĩa và câu ví dụ đã có
            await db.words.update(word.id, { inbox: undefined, updatedAt: new Date() })
            onToast(`Đã thêm “${word.word}” vào lịch học`)
          }}
          title="Thêm luôn, không chọn câu ví dụ"
        >
          <Check className="size-4" />
        </Button>
        <Button
          variant="ghost"
          className="px-2 py-1.5"
          onClick={async () => {
            await db.words.delete(word.id)
            onToast('Đã xóa')
          }}
          aria-label="Xóa"
        >
          <Trash2 className="size-4" />
        </Button>
      </Card>
    </li>
  )
}
