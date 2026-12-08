import { useEffect, useMemo, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'react-router'
import { BookCheck, Check, Loader2, Search, Sparkles, Volume2 } from 'lucide-react'
import { db } from '@/db/db'
import type { Language, WordCard } from '@/db/types'
import { detectLanguage } from '@/lib/detectLanguage'
import { type ChineseLookup } from '@/lib/dictionary'
import { shortViMeaning } from '@/lib/cvdict'
import { emojiKeywords } from '@/lib/emoji'
import { aiAccess, aiWordInfo } from '@/lib/ai'
import { levelRank } from '@/lib/data-schema'
import { storeImage } from '@/lib/images'
import { useSettings } from '@/lib/settings'
import { useSpeak } from '@/hooks/useSpeak'
import { zhFont } from '@/components/DiffView'
import { Badge, Button, Card, cx, inputClass } from '@/components/ui'
import { moveToDeck } from '@/features/manage/store'
import { gatherExamples, type ExampleOption } from './examples'
import { ImagePicker, type ImageChoice } from './ImagePicker'
import { findExistingWord, loadTatoebaIndex, saveUserWord, toPinyin, type SuggestableField, type SuggestSource, type WordDraft } from './store'
import { DeckSelect, deckTitleOf, ensureDefaultDeck, useDeckChoice } from './DeckSelect'
import { aiPatch, emptyDraft, prefillWord } from './prefill'
import { findKeywordSpan } from '@/lib/keywords'
import { clearComposerDraft, loadComposerDraft, saveComposerDraft } from './draft'

const SOURCE_LABEL: Record<ExampleOption['source'], string> = { user: 'Kho của bạn', tatoeba: 'Tatoeba', ai: 'AI tạo' }


export function WordComposer({
  initialWord = '',
  editing,
  onSaved,
}: {
  initialWord?: string
  /** Sửa một từ có sẵn (từ trong Inbox) */
  editing?: WordCard
  onSaved?: (id: string, word: string) => void
}) {
  const settings = useSettings()
  const aiCfg = aiAccess(settings)
  const { say } = useSpeak()
  // Thêm từ mới (không phải duyệt Inbox, không mở sẵn một từ): giữ nháp khi rời trang rồi quay lại
  const keepDraft = !editing && !initialWord
  const [restored] = useState(() => (keepDraft ? loadComposerDraft() : undefined))
  const [input, setInput] = useState(restored?.input ?? editing?.word ?? initialWord)
  const [phase, setPhase] = useState<'input' | 'loading' | 'edit' | 'exists'>(restored?.draft ? 'edit' : 'input')
  const [existing, setExisting] = useState<WordCard>()
  const [draft, setDraft] = useState<WordDraft>(restored?.draft ?? emptyDraft('en', ''))
  const [readings, setReadings] = useState<ChineseLookup[]>(restored?.readings ?? [])
  const [baseForms, setBaseForms] = useState<string[]>([])
  const [examples, setExamples] = useState<ExampleOption[]>(restored?.examples ?? [])
  const [selected, setSelected] = useState<Set<string>>(() => new Set(restored?.selected ?? []))
  const [image, setImage] = useState<ImageChoice>(restored?.image ?? { noImage: false })
  const [ai, setAi] = useState<'idle' | 'running' | 'done'>('idle')
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  // Bộ sẽ lưu từ vào ('' = bộ default); duyệt từ Inbox thì bắt đầu từ bộ hiện tại của từ
  const { deckId, setDeckId, decks, target: targetDeck } = useDeckChoice(editing?.deckId)
  const [moved, setMoved] = useState<string | null>(null)
  const lang = draft.language
  /** Người dùng tự sửa → bỏ nhãn “gợi ý” của các trường đó */
  const edit = (patch: Partial<WordDraft>) =>
    setDraft((d) => {
      const suggested = { ...d.suggested }
      for (const k of Object.keys(patch)) delete suggested[k as SuggestableField]
      return { ...d, ...patch, suggested }
    })

  const lookup = async (raw: string, opts: { lemma?: boolean } = {}) => {
    const word = raw.trim()
    const detected = detectLanguage(word)
    if (!word || detected === 'unknown') return
    setError(null)
    setPhase('loading')
    setAi('idle')
    try {
      const found = await findExistingWord(detected, word)
      if (found && found.id !== editing?.id) {
        setMoved(null)
        setExisting(found)
        setPhase('exists')
        return
      }
      const { draft: d, readings: r, baseForms: bf } = await prefillWord(word, detected, { lemma: editing ? false : opts.lemma })
      // Gõ dạng biến đổi (vd. “went”) mà dạng gốc đã có trong kho → báo đã có
      const base = d.inflectedFrom ? await findExistingWord(detected, d.word) : undefined
      if (base && base.id !== editing?.id) {
        setMoved(null)
        setExisting(base)
        setPhase('exists')
        return
      }
      if (editing) {
        // Nghĩa đã lưu do AI/từ điển điền (từ thêm hàng loạt) → vẫn đánh dấu là gợi ý
        const viSource: SuggestSource | undefined = editing.meaningViSource === 'ai' ? 'ai' : editing.meaningViSource === 'cvdict' ? 'dict' : undefined
        Object.assign(d, {
          ...editing,
          meaningVi: editing.meaningVi ?? d.meaningVi,
          pos: editing.pos.length ? editing.pos : d.pos,
          suggested: editing.meaningVi ? (viSource ? { meaningVi: viSource } : {}) : d.suggested,
        })
      }
      setDraft(d)
      setReadings(r)
      setBaseForms(editing ? [] : bf)
      setImage({ emoji: d.emoji, stored: editing?.image, noImage: d.isAbstract })

      // Câu ví dụ: kho của bạn → Tatoeba
      const userSentences = await db.sentences.where('language').equals(detected).filter((s) => s.status === 'active').toArray()
      const levels = new Map((await db.words.where('language').equals(detected).toArray()).map((w) => [w.word.toLowerCase(), levelRank(w.level)]))
      const tatoeba = await loadTatoebaIndex(detected, (t) => levels.has(t)).catch(() => null)
      const ex = gatherExamples({
        word: d.word,
        language: detected,
        pos: d.pos,
        userSentences,
        tatoeba,
        rank: { targetLevel: d.level ? levelRank(d.level) : 3, levelOf: (w) => levels.get(w.toLowerCase()) },
      })
      // Câu ví dụ sẵn có của từ (bộ dữ liệu) nếu chưa có trong danh sách
      const fromEntry = (editing?.examples ?? []).map<ExampleOption>((e, i) => ({ key: `e:${i}`, text: e.text, vi: e.vi, en: e.en, pinyin: e.pinyin, source: e.source, tatoebaId: e.tatoebaId }))
      const all = [...fromEntry, ...ex.filter((x) => !fromEntry.some((f) => f.text === x.text))]
      setExamples(all)
      setSelected(new Set(all.slice(0, 1).map((x) => x.key)))
      setPhase('edit')
      if (aiCfg && !d.meaningVi) runAi(d)
    } catch (e) {
      setError((e as Error).message)
      setPhase('input')
    }
  }

  const runAi = async (base: WordDraft = draft, overwrite = false) => {
    if (!aiCfg) return
    setAi('running')
    setError(null)
    try {
      const info = await aiWordInfo(aiCfg.key, aiCfg.model, { word: base.word, language: base.language, pinyin: base.pinyin })
      setDraft((d) => ({ ...d, ...aiPatch(d, info, { overwrite }) }))
      setImage((im) => ({ ...im, emoji: overwrite ? info.emoji || im.emoji : im.emoji || info.emoji, noImage: im.noImage || info.isAbstract }))
      const pinyins = await Promise.all(info.examples.map((e) => (base.language === 'zh' ? toPinyin(e.text) : Promise.resolve(undefined))))
      setExamples((list) => {
        const extra = info.examples
          .filter((e) => !list.some((x) => x.text === e.text))
          .map<ExampleOption>((e, i) => ({ key: `a:${Date.now()}:${i}`, text: e.text, vi: e.vi, pinyin: pinyins[i], source: 'ai' }))
        if (overwrite) setSelected((sel) => new Set([...sel, ...extra.map((x) => x.key)]))
        else if (!list.length && extra[0]) setSelected(new Set([extra[0].key]))
        return [...list, ...extra]
      })
      setAi('done')
    } catch (e) {
      setError((e as Error).message)
      setAi('idle')
    }
  }

  const save = async () => {
    setSaving(true)
    setError(null)
    try {
      let imageRef = image.stored
      if (!image.noImage && image.pending) imageRef = { imageId: await storeImage(image.pending.blob), ...image.pending.meta }
      const id = await saveUserWord(
        { ...draft, emoji: image.emoji, isAbstract: image.noImage, image: image.noImage ? undefined : imageRef },
        examples.filter((e) => selected.has(e.key)),
        { existingId: editing?.id, deckId: targetDeck(draft.language) },
      )
      onSaved?.(id, draft.word)
      if (!editing) {
        clearComposerDraft()
        setInput('')
        setPhase('input')
        setExamples([])
      }
    } catch (e) {
      setError(`Không lưu được: ${(e as Error).message}`)
    } finally {
      setSaving(false)
    }
  }

  // Ghi nháp sau mỗi thay đổi; ô tra trống thì xóa nháp
  useEffect(() => {
    if (!keepDraft) return
    if (phase === 'edit') saveComposerDraft({ input, draft, readings, examples, selected: [...selected], image })
    else if (input.trim()) saveComposerDraft({ input, readings: [], examples: [], selected: [], image: { noImage: false } })
    else if (phase === 'input') clearComposerDraft()
  }, [keepDraft, input, phase, draft, readings, examples, selected, image])

  useEffect(() => {
    if (editing) lookup(editing.word)
    else if (initialWord) lookup(initialWord)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editing?.id, initialWord])

  const keywords = useMemo(() => emojiKeywords(lang === 'en' ? draft.word : '', ...draft.meaningEn.slice(0, 2)), [lang, draft.word, draft.meaningEn])
  const detected = detectLanguage(input)

  return (
    <div className="space-y-5">
      {!editing && (
        <form
          onSubmit={(e) => {
            e.preventDefault()
            lookup(input)
          }}
          className="flex gap-2"
        >
          <input
            className={cx(inputClass, 'py-3 text-lg', zhFont(detected === 'zh' ? 'zh' : undefined))}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="vd. afford, 经验…"
            aria-label="Từ cần thêm"
            autoFocus
          />
          <Button type="submit" disabled={detected === 'unknown' || phase === 'loading'} className="shrink-0">
            {phase === 'loading' ? <Loader2 className="size-5 animate-spin" /> : <Search className="size-5" />}
            <span className="hidden sm:inline">Tra</span>
          </Button>
        </form>
      )}
      {!editing && input && <p className="-mt-3 text-sm text-ink-500">Ngôn ngữ: {detected === 'zh' ? 'Tiếng Trung' : detected === 'en' ? 'Tiếng Anh' : '—'}</p>}
      {!editing && !input && phase === 'input' && <RecentWords onPick={(w) => (setInput(w), lookup(w))} />}

      {error && <p className="rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-700 dark:bg-rose-500/10 dark:text-rose-300">{error}</p>}

      {phase === 'exists' && existing && (
        <Card className="flex items-center gap-4 bg-emerald-50/60 dark:bg-emerald-500/5">
          <BookCheck className="size-8 shrink-0 text-emerald-600" />
          <div className="flex-1">
            <p className="font-semibold">
              “{existing.word}” đã có trong kho ({existing.level}){existing.origin === 'user' ? ' — từ bạn tự thêm' : ''}
            </p>
            <p className="text-sm text-ink-500">{existing.meaningVi ?? existing.meaningEn.slice(0, 2).join('; ')}</p>
            <p className="mt-1 text-sm text-ink-500">
              Đang ở bộ: <strong>{decks?.find((d) => d.id === existing.deckId)?.title ?? existing.deckId}</strong>
            </p>
            {moved ? (
              <p className="mt-2 text-sm font-medium text-emerald-700 dark:text-emerald-300">Đã chuyển vào “{moved}”</p>
            ) : (
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <DeckSelect language={existing.language} decks={decks} value={deckId} onChange={setDeckId} />
                <Button
                  variant="primary"
                  className="px-3 py-1.5 text-sm"
                  disabled={targetDeck(existing.language) === existing.deckId}
                  onClick={async () => {
                    const to = targetDeck(existing.language)
                    await ensureDefaultDeck(existing.language, to)
                    await moveToDeck('words', existing.id, existing.deckId, to)
                    setMoved(deckTitleOf(decks, to, existing.language))
                    setExisting({ ...existing, deckId: to })
                  }}
                >
                  Thêm vào bộ này
                </Button>
              </div>
            )}
          </div>
          <Link to={`/library/words/${encodeURIComponent(existing.id)}`} className="self-start">
            <Button variant="secondary">Mở thẻ</Button>
          </Link>
        </Card>
      )}

      {phase === 'edit' && (
        <>
          <Card className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <p className={cx('text-3xl font-bold', zhFont(lang))}>{draft.word}</p>
              <button type="button" onClick={() => say(draft.word, lang)} className="rounded-full bg-brand-50 p-2 text-brand-600 dark:bg-brand-500/15" aria-label="Nghe phát âm">
                <Volume2 className="size-5" />
              </button>
              {draft.level && <Badge tone="slate">{draft.level}</Badge>}
              {draft.builtinId && <Badge tone="emerald">Có trong bộ dữ liệu</Badge>}
              {aiCfg ? (
                <Button type="button" variant="secondary" className="ml-auto px-3 py-1.5 text-sm" onClick={() => runAi(draft, true)} disabled={ai === 'running'} title="AI điền tất cả các ô — xem lại, sửa rồi mới lưu">
                  {ai === 'running' ? <Loader2 className="size-4 animate-spin" /> : <Sparkles className="size-4" />}
                  {ai === 'done' ? 'Đề xuất lại' : 'Đề xuất của AI'}
                </Button>
              ) : (
                <Link to="/settings/api-keys" className="ml-auto text-sm text-brand-600 underline">
                  Thêm API key AI (Claude, OpenAI hoặc Gemini) để AI đề xuất
                </Link>
              )}
            </div>

            {draft.inflectedFrom && (
              <p className="flex flex-wrap items-center gap-2 rounded-xl bg-sun-100 px-3 py-2 text-sm dark:bg-sun-500/10">
                <span>
                  Đã chuyển về dạng gốc <strong>“{draft.word}”</strong> (bạn gõ “{draft.inflectedFrom}”).
                </span>
                <button type="button" className="font-medium text-brand-600 underline underline-offset-2" onClick={() => lookup(draft.inflectedFrom!, { lemma: false })}>
                  Giữ nguyên “{draft.inflectedFrom}”
                </button>
              </p>
            )}

            {!draft.inflectedFrom && baseForms.length > 0 && (
              <p className="flex flex-wrap items-center gap-2 text-sm text-ink-500">
                <span>Có thể là dạng biến đổi của:</span>
                {baseForms.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => (setInput(b), lookup(b))}
                    className="rounded-full bg-brand-50 px-3 py-0.5 font-medium text-brand-700 hover:bg-brand-100 dark:bg-brand-500/10 dark:text-brand-300"
                  >
                    {b}
                  </button>
                ))}
              </p>
            )}

            {Object.values(draft.suggested ?? {}).some((x) => x === 'ai' || x === 'dict' || x === 'auto') && (
              <p className="text-xs text-ink-500">Ô có nhãn <Badge tone="amber">Gợi ý</Badge> do app tự điền — xem lại và sửa nếu chưa đúng.</p>
            )}

            <div className="rounded-xl bg-brand-50/60 px-3 py-2 dark:bg-brand-500/10">
              <DeckSelect language={lang} decks={decks} value={deckId} onChange={setDeckId} />
            </div>

            {readings.length > 1 && (
              <div className="flex flex-wrap gap-1.5">
                <span className="text-sm text-ink-500">Âm đọc:</span>
                {readings.map((r) => (
                  <button
                    key={r.pinyin}
                    type="button"
                    onClick={() =>
                      setDraft((d) => ({
                        ...d,
                        pinyin: r.pinyin,
                        meaningVi: shortViMeaning(r.meaningVi) ?? '',
                        meaningEn: r.meaningEn.slice(0, 4),
                        suggested: { ...d.suggested, pinyin: 'dict', meaningVi: 'dict', meaningEn: 'dict' },
                      }))
                    }
                    className={cx('rounded-lg px-2 py-1 text-sm', draft.pinyin === r.pinyin ? 'bg-brand-500 text-white' : 'bg-ink-100 dark:bg-ink-800')}
                  >
                    {r.pinyin}
                  </button>
                ))}
              </div>
            )}

            <div className="grid gap-3 sm:grid-cols-2">
              {lang === 'zh' ? (
                <Field label="Pinyin" value={draft.pinyin ?? ''} onChange={(v) => edit({ pinyin: v })} source={draft.suggested?.pinyin} />
              ) : (
                <Field label="Phiên âm IPA" value={draft.ipa ?? ''} onChange={(v) => edit({ ipa: v })} placeholder="/əˈfɔːrd/" source={draft.suggested?.ipa} />
              )}
              <Field label="Loại từ" value={draft.pos.join(', ')} onChange={(v) => edit({ pos: v.split(',').map((x) => x.trim()).filter(Boolean) })} placeholder="verb, noun…" source={draft.suggested?.pos} />
            </div>
            <Field
              label="Nghĩa tiếng Việt"
              value={draft.meaningVi}
              onChange={(v) => edit({ meaningVi: v })}
              source={draft.suggested?.meaningVi}
              placeholder={aiCfg ? 'AI sẽ điền, hoặc tự gõ…' : 'Gõ nghĩa tiếng Việt…'}
              hint={!draft.meaningVi && draft.meaningEn.length ? `Gợi ý (tiếng Anh): ${draft.meaningEn.slice(0, 3).join('; ')}` : undefined}
              big
            />
            {lang === 'zh' && <Field label="Hán Việt" value={draft.hanViet ?? ''} onChange={(v) => edit({ hanViet: v })} placeholder="kinh nghiệm" source={draft.suggested?.hanViet} />}
            <Field label="Ghi chú cách dùng" value={draft.usageNote ?? ''} onChange={(v) => edit({ usageNote: v })} source={draft.suggested?.usageNote} />
            <Field label="Mẹo nhớ của bạn" value={draft.mnemonic ?? ''} onChange={(v) => edit({ mnemonic: v })} />
          </Card>

          <Card>
            <h3 className="mb-1 font-semibold">Câu ví dụ</h3>
            <p className="mb-3 text-sm text-ink-500">Chọn 1–2 câu — câu được chọn lưu kèm trong thẻ từ để minh họa khi học, không thành thẻ câu riêng.</p>
            {examples.length === 0 && (
              <p className="text-sm text-ink-500">
                Chưa tìm thấy câu nào chứa từ này.{' '}
                {aiCfg ? 'Bấm “AI điền giúp” để AI tạo câu.' : 'Thêm API key AI (Claude, OpenAI hoặc Gemini) để AI tạo câu, hoặc bắt câu khi gặp ngoài đời.'}
              </p>
            )}
            <ul className="space-y-2">
              {examples.map((ex) => {
                const on = selected.has(ex.key)
                return (
                  <li key={ex.key}>
                    <label
                      className={cx(
                        'flex cursor-pointer gap-3 rounded-2xl border-2 p-3 transition',
                        on ? 'border-brand-500 bg-brand-50/60 dark:bg-brand-500/10' : 'border-ink-200 dark:border-ink-700',
                      )}
                    >
                      <input
                        type="checkbox"
                        className="mt-1 size-4 accent-brand-500"
                        checked={on}
                        onChange={() =>
                          setSelected((s) => {
                            const n = new Set(s)
                            if (n.has(ex.key)) n.delete(ex.key)
                            else n.add(ex.key)
                            return n
                          })
                        }
                      />
                      <span className="min-w-0 flex-1">
                        <span className={cx('block text-lg', zhFont(lang))}>{ex.text}</span>
                        {ex.pinyin && <span className="block text-sm text-ink-500">{ex.pinyin}</span>}
                        <span className="block text-ink-600 dark:text-ink-300">{ex.vi || (ex.en ? `🇬🇧 ${ex.en}` : '')}</span>
                      </span>
                      <span className="shrink-0 self-start">
                        <Badge tone={ex.source === 'ai' ? 'amber' : ex.source === 'user' ? 'emerald' : 'slate'}>{ex.source === 'user' && !ex.sentenceId ? 'Bạn tự viết' : SOURCE_LABEL[ex.source]}</Badge>
                      </span>
                    </label>
                  </li>
                )
              })}
            </ul>
            <CustomExample
              word={draft.word}
              language={lang}
              onAdd={(ex) => {
                setExamples((list) => [ex, ...list])
                setSelected((sel) => new Set([...sel, ex.key]))
              }}
            />
          </Card>

          <Card>
            <h3 className="mb-3 font-semibold">Hình ảnh</h3>
            <ImagePicker query={(lang === 'en' ? draft.word : draft.meaningEn[0]?.split(/[;,(]/)[0]?.trim()) ?? draft.word} keywords={keywords} value={image} onChange={setImage} />
          </Card>

          <div className="sticky bottom-20 z-10 flex justify-end md:bottom-4">
            <Button onClick={save} disabled={saving || !draft.word.trim()} className="px-8 py-3 text-lg shadow-lg">
              {saving ? <Loader2 className="size-5 animate-spin" /> : <Check className="size-5" />} {editing ? 'Lưu và duyệt' : 'Lưu từ'}
            </Button>
          </div>
        </>
      )}
    </div>
  )
}

/** Người dùng tự viết câu ví dụ (câu gặp ngoài đời, câu tự đặt) — thêm vào đầu danh sách và chọn sẵn. */
function CustomExample({ word, language, onAdd }: { word: string; language: Language; onAdd: (ex: ExampleOption) => void }) {
  const [text, setText] = useState('')
  const [vi, setVi] = useState('')
  const sentence = text.trim()
  // Câu không chứa từ thì bài “điền vào chỗ trống” không dùng được câu này — chỉ nhắc, vẫn cho thêm
  const missing = !!sentence && !findKeywordSpan(sentence, word, language)
  const add = () => {
    if (!sentence) return
    onAdd({ key: `c:${Date.now()}`, text: sentence, vi: vi.trim(), source: 'user' })
    setText('')
    setVi('')
  }
  return (
    <div className="mt-3 space-y-2 rounded-2xl border-2 border-dashed border-ink-200 p-3 dark:border-ink-700">
      <p className="text-sm font-medium text-ink-600 dark:text-ink-300">Tự thêm câu của bạn</p>
      <input
        className={cx(inputClass, zhFont(language))}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), add())}
        placeholder={language === 'zh' ? `Câu có chứa “${word}”` : `vd. This view is ${word}!`}
        aria-label="Câu ví dụ của bạn"
      />
      <input
        className={inputClass}
        value={vi}
        onChange={(e) => setVi(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), add())}
        placeholder="Nghĩa tiếng Việt (nên có, để luyện dịch và nói)"
        aria-label="Nghĩa tiếng Việt của câu"
      />
      {missing && <p className="text-xs text-amber-700 dark:text-amber-300">Câu chưa chứa “{word}” — vẫn thêm được, nhưng bài điền vào chỗ trống sẽ không dùng câu này.</p>}
      <Button type="button" variant="secondary" className="px-3 py-1.5 text-sm" onClick={add} disabled={!sentence}>
        Thêm câu
      </Button>
    </div>
  )
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  hint,
  big,
  source,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
  hint?: string
  big?: boolean
  /** Ô do app tự điền và người dùng chưa sửa */
  source?: SuggestSource
}) {
  return (
    <label className="block">
      <span className="mb-1 flex items-center gap-2 text-sm font-medium text-ink-500">
        {label}
        {value && source && <SuggestBadge source={source} />}
      </span>
      <input className={cx(inputClass, big && 'py-3 text-lg')} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
      {hint && <span className="mt-1 block text-xs text-ink-500">{hint}</span>}
    </label>
  )
}

/** Khi ô tra còn trống: gợi ý cách dùng và các từ tự thêm gần đây, để trang không trống trơn. */
function RecentWords({ onPick }: { onPick: (word: string) => void }) {
  const recent = useLiveQuery(async () => (await db.words.filter((w) => w.origin === 'user').toArray()).sort((a, b) => +b.createdAt - +a.createdAt).slice(0, 8), [])
  return (
    <Card className="space-y-3">
      <p className="text-sm text-ink-500">
        Gõ một từ tiếng Anh hoặc tiếng Trung rồi bấm <Search className="inline size-4 align-[-2px]" aria-label="Tra" />. App tự tìm nghĩa, phiên âm, câu ví dụ và hình minh họa; bạn chỉ cần xem lại rồi lưu.
      </p>
      {recent && recent.length > 0 && (
        <div>
          <p className="mb-2 text-xs font-semibold tracking-[0.12em] text-ink-400 uppercase">Bạn vừa thêm</p>
          <ul className="flex flex-wrap gap-2">
            {recent.map((w) => (
              <li key={w.id}>
                <Link to={`/library/words/${encodeURIComponent(w.id)}`} className={cx('inline-block rounded-full bg-ink-100 px-3 py-1 text-sm hover:bg-brand-50 hover:text-brand-700 dark:bg-ink-800', zhFont(w.language))}>
                  {w.word}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
      {recent && recent.length === 0 && (
        <p className="flex flex-wrap gap-2 text-sm">
          <span className="text-ink-500">Thử:</span>
          {['afford', 'commute', '经验'].map((w) => (
            <button key={w} type="button" onClick={() => onPick(w)} className={cx('rounded-full bg-brand-50 px-3 py-0.5 font-medium text-brand-700 hover:bg-brand-100 dark:bg-brand-500/10 dark:text-brand-300', zhFont(w === '经验' ? 'zh' : undefined))}>
              {w}
            </button>
          ))}
        </p>
      )}
    </Card>
  )
}

const SUGGEST_LABEL: Partial<Record<SuggestSource, string>> = { dict: 'Gợi ý · từ điển', ai: 'Gợi ý · AI', auto: 'Gợi ý · tự động' }

/** Nhãn cho ô app tự điền. Dữ liệu từ bộ có sẵn đã được kiểm duyệt nên không gắn nhãn. */
export function SuggestBadge({ source }: { source: SuggestSource }) {
  const label = SUGGEST_LABEL[source]
  return label ? <Badge tone="amber">{label}</Badge> : null
}
