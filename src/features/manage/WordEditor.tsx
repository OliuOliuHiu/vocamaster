import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useLiveQuery } from 'dexie-react-hooks'
import { Check, Loader2, PauseCircle, RotateCcw, ShieldCheck, Trash2 } from 'lucide-react'
import { db } from '@/db/db'
import type { ImageRef, WordCard } from '@/db/types'
import { storeImage } from '@/lib/images'
import { emojiKeywords } from '@/lib/emoji'
import { ImagePicker, type ImageChoice } from '@/features/add/ImagePicker'
import { Button, Card, cx, inputClass, selectClass } from '@/components/ui'
import { deleteWord, moveToDeck, resetProgress, updateWord } from './store'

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
  const [image, setImage] = useState<ImageChoice>({ emoji: card.emoji, stored: card.image, noImage: !!card.isAbstract })
  const [saving, setSaving] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)

  const save = async () => {
    setSaving(true)
    let imageRef: ImageRef | undefined = image.stored
    if (!image.noImage && image.pending) imageRef = { imageId: await storeImage(image.pending.blob), ...image.pending.meta }
    const patch: Partial<WordCard> = {}
    const set = <K extends keyof WordCard>(k: K, v: WordCard[K]) => {
      if (JSON.stringify(v ?? null) !== JSON.stringify(card[k] ?? null)) patch[k] = v
    }
    set('meaningVi', meaningVi.trim() || undefined)
    set('usageNote', usageNote.trim() || undefined)
    set('mnemonic', mnemonic.trim() || undefined)
    if (card.language === 'zh') {
      set('hanViet', hanViet.trim() || undefined)
      set('pinyin', ipa.trim() || card.pinyin)
    } else set('ipa', ipa.trim() || undefined)
    set('emoji', image.emoji)
    set('isAbstract', image.noImage)
    set('image', image.noImage ? undefined : imageRef)
    set('tags', tags.split(',').map((t) => t.trim()).filter(Boolean))
    if (Object.keys(patch).length) await updateWord(card, patch)
    if (deckId !== card.deckId) await moveToDeck('words', card.id, card.deckId, deckId)
    setSaving(false)
    onClose()
  }

  return (
    <Card className="mb-5 space-y-4">
      <h2 className="font-semibold">Sửa thẻ “{card.word}”</h2>
      <Field label="Nghĩa tiếng Việt" value={meaningVi} onChange={setMeaningVi} />
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label={card.language === 'zh' ? 'Pinyin' : 'Phiên âm IPA'} value={ipa} onChange={setIpa} />
        {card.language === 'zh' && <Field label="Hán Việt" value={hanViet} onChange={setHanViet} />}
      </div>
      <Field label="Ghi chú cách dùng" value={usageNote} onChange={setUsageNote} />
      <Field label="Mẹo nhớ của bạn" value={mnemonic} onChange={setMnemonic} placeholder="vd. afford ≈ “ơ, phố” — ra phố mua sắm cần đủ tiền" />
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Tag (phân cách bằng dấu phẩy)" value={tags} onChange={setTags} />
        <label className="block text-sm">
          <span className="mb-1 block font-medium text-slate-500">Deck</span>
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
        <p className="mb-2 text-sm font-medium text-slate-500">Hình ảnh</p>
        <ImagePicker query={card.language === 'en' ? card.word : (card.meaningEn[0]?.split(/[;,(]/)[0] ?? card.word)} keywords={emojiKeywords(card.language === 'en' ? card.word : '', ...card.meaningEn.slice(0, 2))} value={image} onChange={setImage} />
      </div>

      <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
        <Button onClick={save} disabled={saving}>
          {saving ? <Loader2 className="size-4 animate-spin" /> : <Check className="size-4" />} Lưu
        </Button>
        <Button variant="ghost" onClick={onClose}>
          Hủy
        </Button>
      </div>

      <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-4 text-sm dark:border-slate-800">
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
              navigate(`/kho?lang=${card.language}`)
            }}
          >
            <Trash2 className="size-4" /> Bấm lần nữa để xóa hẳn
          </Button>
        )}
      </div>
    </Card>
  )
}

function Field({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block font-medium text-slate-500">{label}</span>
      <input className={inputClass} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
    </label>
  )
}
