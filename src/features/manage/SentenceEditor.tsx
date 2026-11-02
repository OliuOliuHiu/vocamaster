import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { Check, PauseCircle, RotateCcw, Trash2 } from 'lucide-react'
import { db } from '@/db/db'
import type { Register, SentenceCard } from '@/db/types'
import { Button, cx, inputClass, selectClass } from '@/components/ui'
import { deleteSentenceCard, moveToDeck, resetProgress, updateSentence } from './store'

export function SentenceEditor({ card, onClose }: { card: SentenceCard; onClose: () => void }) {
  const decks = useLiveQuery(() => db.decks.where('language').equals(card.language).filter((d) => d.kind === 'sentences').toArray(), [card.language])
  const [translation, setTranslation] = useState(card.translationVi)
  const [note, setNote] = useState(card.usageNote ?? '')
  const [mnemonic, setMnemonic] = useState(card.mnemonic ?? '')
  const [register, setRegister] = useState<Register | ''>(card.register ?? '')
  const [sourceTitle, setSourceTitle] = useState(card.source?.title ?? '')
  const [timestamp, setTimestamp] = useState(card.source?.timestamp ?? '')
  const [deckId, setDeckId] = useState(card.deckId)
  const [confirmDelete, setConfirmDelete] = useState(false)

  const save = async () => {
    await updateSentence(card, {
      translationVi: translation.trim(),
      usageNote: note.trim() || undefined,
      mnemonic: mnemonic.trim() || undefined,
      register: register || undefined,
      source: sourceTitle || timestamp ? { ...(card.source ?? { kind: 'other' }), title: sourceTitle || undefined, timestamp: timestamp || undefined } : card.source,
    })
    if (deckId !== card.deckId) await moveToDeck('sentences', card.id, card.deckId, deckId)
    onClose()
  }

  const field = (label: string, value: string, set: (v: string) => void, placeholder?: string) => (
    <label className="block text-sm">
      <span className="mb-1 block text-slate-500">{label}</span>
      <input className={cx(inputClass, 'py-2')} value={value} onChange={(e) => set(e.target.value)} placeholder={placeholder} />
    </label>
  )

  return (
    <div className="mt-3 space-y-3 border-t border-slate-100 pt-3 dark:border-slate-800">
      {field('Nghĩa tiếng Việt', translation, setTranslation)}
      {field('Ghi chú cách dùng', note, setNote)}
      {field('Mẹo nhớ', mnemonic, setMnemonic)}
      <div className="grid gap-2 sm:grid-cols-2">
        {field('Gặp ở đâu', sourceTitle, setSourceTitle, 'Tên phim, bài báo…')}
        {field('Mốc thời gian', timestamp, setTimestamp, '00:12:31')}
      </div>
      <div className="flex flex-wrap gap-2">
        <select className={selectClass} value={register} onChange={(e) => setRegister(e.target.value as Register | '')} aria-label="Sắc thái">
          <option value="">Sắc thái —</option>
          <option value="casual">Thân mật</option>
          <option value="neutral">Trung tính</option>
          <option value="formal">Trang trọng</option>
        </select>
        <select className={selectClass} value={deckId} onChange={(e) => setDeckId(e.target.value)} aria-label="Deck">
          {(decks ?? []).map((d) => (
            <option key={d.id} value={d.id}>
              {d.title}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button onClick={save} className="px-3 py-1.5 text-sm">
          <Check className="size-4" /> Lưu
        </Button>
        <Button variant="ghost" className="px-3 py-1.5 text-sm" onClick={onClose}>
          Hủy
        </Button>
        <Button variant="ghost" className="px-3 py-1.5 text-sm" onClick={() => updateSentence(card, { suspended: !card.suspended })}>
          <PauseCircle className="size-4" /> {card.suspended ? 'Học lại' : 'Tạm dừng'}
        </Button>
        <Button variant="ghost" className="px-3 py-1.5 text-sm" onClick={() => resetProgress('sentences', card.id)}>
          <RotateCcw className="size-4" /> Học lại từ đầu
        </Button>
        {!confirmDelete ? (
          <Button variant="ghost" className="px-3 py-1.5 text-sm text-rose-600" onClick={() => setConfirmDelete(true)}>
            <Trash2 className="size-4" /> Xóa
          </Button>
        ) : (
          <Button variant="danger" className="px-3 py-1.5 text-sm" onClick={() => deleteSentenceCard(card.id)}>
            Bấm lần nữa để xóa
          </Button>
        )}
      </div>
    </div>
  )
}
