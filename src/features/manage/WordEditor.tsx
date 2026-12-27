import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useLiveQuery } from 'dexie-react-hooks'
import { Check, Loader2, PauseCircle, Plus, RotateCcw, ShieldCheck, Sparkles, Trash2, X } from 'lucide-react'
import { db } from '@/db/db'
import type { ImageRef, WordCard } from '@/db/types'
import type { Example } from '@/lib/data-schema'
import { toPinyin } from '@/features/add/store'
import { zhFont } from '@/components/DiffView'
import { storeImage } from '@/lib/images'
import { emojiKeywords } from '@/lib/emoji'
import { ImagePicker, type ImageChoice } from '@/features/add/ImagePicker'
import { Button, Card, cx, inputClass, selectClass } from '@/components/ui'
import { deleteWord, moveToDeck, resetProgress, updateWord } from './store'
import { useSettings } from '@/lib/settings'
import { aiAccess, aiWordInfo, type AiWordInfo } from '@/lib/ai'

export function WordEditor({ card, onClose }: { card: WordCard; onClose: () => void }) {
  const navigate = useNavigate()
  const decks = useLiveQuery(() => db.decks.where('language').equals(card.language).filter((d) => d.kind === 'words').toArray(), [card.language])
  const [meaningVi, setMeaningVi] = useState(card.meaningVi ?? '')
  const [usageNote, setUsageNote] = useState(card.usageNote ?? '')
  const [mnemonic, setMnemonic] = useState(card.mnemonic ?? '')
  const [hanViet, setHanViet] = useState(card.hanViet ?? '')
  const [ipa, setIpa] = useState(card.ipa ?? card.pinyin ?? '')
  const [tags, setTags] = useState(card.tags.join(', '))
  const [deckId, setDeckId] = useState(card.deckId)
  const [examples, setExamples] = useState<Pair[]>(() => card.examples.map((e) => ({ text: e.text, vi: e.vi, orig: e })))
  const [collocations, setCollocations] = useState<Pair[]>(() => (card.collocations ?? []).map((c) => ({ ...c })))
  const [image, setImage] = useState<ImageChoice>({ emoji: card.emoji, stored: card.image, noImage: !!card.isAbstract })
  const [saving, setSaving] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const ai = aiAccess(useSettings())
  /** Đề xuất của AI: chỉ hiện cạnh từng ô, người học chọn ô nào dùng; chưa ghi gì cho tới khi bấm Lưu */
  const [suggest, setSuggest] = useState<AiWordInfo | null>(null)
  const [asking, setAsking] = useState(false)
  const [aiError, setAiError] = useState<string | null>(null)
  const askAi = async () => {
    if (!ai) return
    setAsking(true)
    setAiError(null)
    try {
      setSuggest(await aiWordInfo(ai.key, ai.model, { word: card.word, language: card.language, pinyin: card.pinyin }))
    } catch (e) {
      setAiError((e as Error).message)
    } finally {
      setAsking(false)
    }
  }
  const isZh = card.language === 'zh'
  /** Các ô AI có đề xuất khác với giá trị đang gõ */
  const offers = suggest
    ? ([
        ['meaningVi', suggest.meaningVi, meaningVi, setMeaningVi],
        ['ipa', isZh ? '' : suggest.ipa, ipa, setIpa],
        ['hanViet', isZh ? suggest.hanViet : '', hanViet, setHanViet],
        ['usageNote', suggest.usageNote, usageNote, setUsageNote],
      ] as const).filter(([, v, cur]) => v.trim() && v.trim() !== cur.trim())
    : []
  const offerOf = (key: string) => offers.find(([k]) => k === key)
  const emojiOffer = suggest?.emoji && suggest.emoji !== image.emoji ? suggest.emoji : undefined
  const useAll = () => {
    for (const [, v, , setter] of offers) setter(v.trim())
    if (emojiOffer) setImage({ ...image, emoji: emojiOffer })
  }

  const save = async () => {
    setSaving(true)
    let imageRef: ImageRef | undefined = image.stored
    if (!image.noImage && image.pending) imageRef = { imageId: await storeImage(image.pending.blob), ...image.pending.meta }
    const patch: Partial<WordCard> = {}
    const set = <K extends keyof WordCard>(k: K, v: WordCard[K]) => {
      if (JSON.stringify(v ?? null) !== JSON.stringify(card[k] ?? null)) patch[k] = v
    }
    set('meaningVi', meaningVi.trim() || undefined)
    // Nguồn nghĩa: lấy đúng đề xuất AI → 'ai'; tự gõ → 'user' (Làm giàu bằng AI sau này không ghi đè)
    if (patch.meaningVi) patch.meaningViSource = suggest && patch.meaningVi === suggest.meaningVi.trim() ? 'ai' : 'user'
    set('usageNote', usageNote.trim() || undefined)
    set('mnemonic', mnemonic.trim() || undefined)
    if (card.language === 'zh') {
      set('hanViet', hanViet.trim() || undefined)
      set('pinyin', ipa.trim() || card.pinyin)
    } else set('ipa', ipa.trim() || undefined)
    set('emoji', image.emoji)
    set('isAbstract', image.noImage)
    set('image', image.noImage ? undefined : imageRef)
    const nextExamples = await Promise.all(
      examples
        .map((e) => ({ ...e, text: e.text.trim(), vi: e.vi.trim() }))
        .filter((e) => e.text)
        .map(async ({ text, vi, orig }): Promise<Example> => {
          // Giữ nguồn/pinyin khi câu không đổi; câu viết lại thành câu của người dùng
          if (orig?.text === text) return orig.vi === vi ? orig : { ...orig, vi, viSource: 'user' }
          return { text, vi, source: 'user', ...(isZh ? { pinyin: await toPinyin(text) } : {}) }
        }),
    )
    set('examples', nextExamples)
    const nextCollocations = collocations.map((c) => ({ text: c.text.trim(), vi: c.vi.trim() })).filter((c) => c.text)
    set('collocations', nextCollocations.length ? nextCollocations : undefined)
    set('tags', tags.split(',').map((t) => t.trim()).filter(Boolean))
    if (Object.keys(patch).length) await updateWord(card, patch)
    if (deckId !== card.deckId) await moveToDeck('words', card.id, card.deckId, deckId)
    setSaving(false)
    onClose()
  }

  return (
    <Card className="mb-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-semibold">Sửa thẻ “{card.word}”</h2>
        {ai ? (
          <Button type="button" variant="secondary" className="px-3 py-1.5 text-sm" onClick={askAi} disabled={asking} title="AI đề xuất cho từng ô — bạn chọn ô nào dùng, chưa lưu gì cho tới khi bấm Lưu">
            {asking ? <Loader2 className="size-4 animate-spin" /> : <Sparkles className="size-4" />} {suggest ? 'Đề xuất lại' : 'Đề xuất của AI'}
          </Button>
        ) : (
          <Link to="/settings/api-keys" className="text-sm text-brand-600 hover:underline">
            Thêm API key AI để AI đề xuất
          </Link>
        )}
      </div>
      {aiError && <p className="text-sm text-rose-600">AI chưa trả lời được: {aiError}</p>}
      {suggest && (
        <p className="flex flex-wrap items-center gap-2 text-xs text-ink-500">
          {offers.length || emojiOffer ? (
            <>
              AI đề xuất cho {offers.length + (emojiOffer ? 1 : 0)} ô bên dưới. Bấm “Dùng” ở ô bạn muốn, rồi Lưu.
              <button type="button" onClick={useAll} className="font-semibold text-brand-700 hover:underline dark:text-brand-300">
                Dùng tất cả
              </button>
            </>
          ) : (
            'Đề xuất của AI giống hệt nội dung hiện tại.'
          )}
        </p>
      )}
      <Field label="Nghĩa tiếng Việt" value={meaningVi} onChange={setMeaningVi} offer={offerOf('meaningVi')?.[1]} />
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label={isZh ? 'Pinyin' : 'Phiên âm IPA'} value={ipa} onChange={setIpa} offer={offerOf('ipa')?.[1]} />
        {isZh && <Field label="Hán Việt" value={hanViet} onChange={setHanViet} offer={offerOf('hanViet')?.[1]} />}
      </div>
      <Field label="Ghi chú cách dùng" value={usageNote} onChange={setUsageNote} offer={offerOf('usageNote')?.[1]} />
      <PairList label="Câu ví dụ" items={examples} onChange={setExamples} zh={isZh} addLabel="Thêm câu ví dụ" textPlaceholder={isZh ? `Câu có chứa “${card.word}”` : `vd. This view is ${card.word}!`} />
      <PairList label="Cụm từ hay dùng" items={collocations} onChange={setCollocations} zh={isZh} addLabel="Thêm cụm từ" textPlaceholder={isZh ? `Cụm có “${card.word}”` : `vd. ${card.word} ...`} />
      <Field label="Mẹo nhớ của bạn" value={mnemonic} onChange={setMnemonic} placeholder="vd. afford ≈ “ơ, phố” — ra phố mua sắm cần đủ tiền" />
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Tag (phân cách bằng dấu phẩy)" value={tags} onChange={setTags} />
        <label className="block text-sm">
          <span className="mb-1 block font-medium text-ink-500">Deck</span>
          <select className={cx(selectClass, 'w-full py-2.5')} value={deckId} onChange={(e) => setDeckId(e.target.value)}>
            {(decks ?? []).map((d) => (
              <option key={d.id} value={d.id}>
                {d.title}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div>
        <p className="mb-2 text-sm font-medium text-ink-500">Hình ảnh</p>
        {emojiOffer && <Offer value={emojiOffer} onUse={() => setImage({ ...image, emoji: emojiOffer })} label="Emoji" />}
        <ImagePicker query={card.language === 'en' ? card.word : (card.meaningEn[0]?.split(/[;,(]/)[0] ?? card.word)} keywords={emojiKeywords(card.language === 'en' ? card.word : '', ...card.meaningEn.slice(0, 2))} value={image} onChange={setImage} />
      </div>

      <div className="flex flex-wrap gap-2 border-t border-ink-100 pt-4 dark:border-ink-800">
        <Button onClick={save} disabled={saving}>
          {saving ? <Loader2 className="size-4 animate-spin" /> : <Check className="size-4" />} Lưu
        </Button>
        <Button variant="ghost" onClick={onClose}>
          Hủy
        </Button>
      </div>

      <div className="flex flex-wrap gap-2 border-t border-ink-100 pt-4 text-sm dark:border-ink-800">
        <Button variant="ghost" className="px-3 py-1.5 text-sm" onClick={() => updateWord(card, { suspended: !card.suspended })}>
          <PauseCircle className="size-4" /> {card.suspended ? 'Học lại thẻ này' : 'Tạm dừng học thẻ này'}
        </Button>
        <Button variant="ghost" className="px-3 py-1.5 text-sm" onClick={() => updateWord(card, { knownAt: card.knownAt ? undefined : new Date() })}>
          <Check className="size-4" /> {card.knownAt ? 'Bỏ đánh dấu “đã biết”' : 'Đánh dấu “đã biết” (không học nữa)'}
        </Button>
        <Button variant="ghost" className="px-3 py-1.5 text-sm" onClick={() => resetProgress('words', card.id)}>
          <RotateCcw className="size-4" /> Học lại từ đầu
        </Button>
        {card.flagged && (
          <Button variant="ghost" className="px-3 py-1.5 text-sm" onClick={() => updateWord(card, { flagged: false, flags: [] })}>
            <ShieldCheck className="size-4" /> Dữ liệu đã kiểm tra, bỏ đánh dấu
          </Button>
        )}
        {!confirmDelete ? (
          <Button variant="ghost" className="px-3 py-1.5 text-sm text-rose-600" onClick={() => setConfirmDelete(true)}>
            <Trash2 className="size-4" /> Xóa thẻ
          </Button>
        ) : (
          <Button
            variant="danger"
            className="px-3 py-1.5 text-sm"
            onClick={async () => {
              await deleteWord(card.id)
              navigate(`/library?lang=${card.language}`)
            }}
          >
            <Trash2 className="size-4" /> Bấm lần nữa để xóa hẳn
          </Button>
        )}
      </div>
    </Card>
  )
}

type Pair = { text: string; vi: string; orig?: Example }

/** Danh sách câu/cụm (chữ + nghĩa tiếng Việt) sửa trực tiếp; ô chữ để trống sẽ bị bỏ khi Lưu */
function PairList({ label, items, onChange, zh, addLabel, textPlaceholder }: { label: string; items: Pair[]; onChange: (v: Pair[]) => void; zh: boolean; addLabel: string; textPlaceholder: string }) {
  const edit = (i: number, patch: Partial<Pair>) => onChange(items.map((it, j) => (j === i ? { ...it, ...patch } : it)))
  return (
    <div className="text-sm">
      <p className="mb-1 font-medium text-ink-500">{label}</p>
      <ul className="space-y-2">
        {items.map((it, i) => (
          <li key={i} className="flex items-start gap-2">
            <div className="grid min-w-0 flex-1 gap-1.5 sm:grid-cols-2">
              <input className={cx(inputClass, zhFont(zh ? 'zh' : undefined))} value={it.text} onChange={(e) => edit(i, { text: e.target.value })} placeholder={textPlaceholder} aria-label={`${label} ${i + 1}`} />
              <input className={inputClass} value={it.vi} onChange={(e) => edit(i, { vi: e.target.value })} placeholder="Nghĩa tiếng Việt" aria-label={`Nghĩa tiếng Việt của ${label.toLowerCase()} ${i + 1}`} />
            </div>
            <button type="button" onClick={() => onChange(items.filter((_, j) => j !== i))} className="mt-2 shrink-0 text-ink-400 hover:text-rose-600" aria-label={`Xóa ${label.toLowerCase()} ${i + 1}`}>
              <X className="size-4" />
            </button>
          </li>
        ))}
      </ul>
      <button type="button" onClick={() => onChange([...items, { text: '', vi: '' }])} className="mt-2 inline-flex items-center gap-1 font-semibold text-brand-700 hover:underline dark:text-brand-300">
        <Plus className="size-4" /> {addLabel}
      </button>
    </div>
  )
}

function Field({ label, value, onChange, placeholder, offer }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; offer?: string }) {
  return (
    <div className="text-sm">
      <label className="block">
        <span className="mb-1 block font-medium text-ink-500">{label}</span>
        <input className={inputClass} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
      </label>
      {offer && <Offer value={offer} onUse={() => onChange(offer.trim())} />}
    </div>
  )
}

/** Một đề xuất của AI dưới ô: xem trước, bấm "Dùng" mới thay vào ô (vẫn sửa tiếp được) */
function Offer({ value, onUse, label = 'AI' }: { value: string; onUse: () => void; label?: string }) {
  return (
    <div className="mt-1.5 mb-2 flex items-start gap-2 rounded-lg bg-sun-100 px-2.5 py-1.5 text-sm dark:bg-sun-500/10">
      <Sparkles className="mt-0.5 size-3.5 shrink-0 text-sun-600" aria-hidden />
      <span className="min-w-0 flex-1">
        <span className="font-semibold">{label}: </span>
        {value}
      </span>
      <button type="button" onClick={onUse} className="shrink-0 font-semibold text-brand-700 hover:underline dark:text-brand-300">
        Dùng
      </button>
    </div>
  )
}
