import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { useLiveQuery } from 'dexie-react-hooks'
import { ArrowLeft, Check, ClipboardCheck } from 'lucide-react'
import { db } from '@/db/db'
import { PLACEMENT_BANDS, PlacementQuiz, applyPlacement, type PlacementOutcome } from '@/features/stats/PlacementQuiz'
import { Button, Card, PageHeader, cx, selectClass } from '@/components/ui'
import { saveSettings } from '@/lib/settings'

export default function PlacementPage() {
  const decks = useLiveQuery(() => db.decks.filter((d) => d.kind === 'words' && d.source === 'builtin').toArray(), [])
  const [deckId, setDeckId] = useState('')
  const [running, setRunning] = useState(false)
  const [outcome, setOutcome] = useState<PlacementOutcome | null>(null)
  const [applied, setApplied] = useState<number | null>(null)

  useEffect(() => {
    if (!deckId && decks?.length) setDeckId(decks[0].id)
  }, [decks, deckId])

  const start = () => {
    setOutcome(null)
    setApplied(null)
    setRunning(true)
  }
  const apply = async () => setApplied(await applyPlacement(outcome!.toMark))
  const passed = outcome?.passedBands ?? 0
  const toMark = outcome?.toMark ?? []

  return (
    <>
      <Link to="/learn" className="mb-4 inline-flex items-center gap-1 text-sm text-ink-500 hover:text-brand-600">
        <ArrowLeft className="size-4" /> Học
      </Link>
      <PageHeader title="Kiểm tra trình độ đầu vào" subtitle="30 câu hỏi nhanh. Từ dễ bạn đã biết sẽ được đánh dấu để app không bắt học lại, bạn bắt đầu đúng chỗ của mình." />

      {!running && !outcome && (
        <Card className="space-y-3">
          {decks && decks.length === 0 ? (
            <p className="text-ink-500">Hãy bật một bộ từ trong Cài đặt → Bộ dữ liệu trước.</p>
          ) : (
            <>
              <label className="block text-sm text-ink-500">
                Kiểm tra bộ
                <select className={cx(selectClass, 'mt-1 block w-full')} value={deckId} onChange={(e) => setDeckId(e.target.value)}>
                  {(decks ?? []).map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.title}
                    </option>
                  ))}
                </select>
              </label>
              <Button onClick={start} disabled={!deckId}>
                <ClipboardCheck className="size-4" /> Bắt đầu (khoảng 3 phút)
              </Button>
            </>
          )}
        </Card>
      )}

      {running && !outcome && (
        <PlacementQuiz
          deckId={deckId}
          onFinish={(o) => {
            setOutcome(o)
            setRunning(false)
            saveSettings({ placementAt: new Date().toISOString() })
          }}
        />
      )}

      {outcome && (
        <Card className="space-y-3 text-center">
          <p className="text-2xl font-bold">
            Đúng {outcome.correct}/{outcome.total} câu
          </p>
          {passed === 0 ? (
            <p className="text-ink-500">Bạn nên học bộ này từ đầu — app sẽ dẫn bạn từ những từ phổ biến nhất.</p>
          ) : (
            <p className="text-ink-500">
              Bạn đã nắm chắc {Math.round((passed / PLACEMENT_BANDS) * 100)}% từ phổ biến nhất của bộ {decks?.find((d) => d.id === deckId)?.title}. Đánh dấu <strong>{toMark.length}</strong> từ này là “đã biết” để không phải học lại?
            </p>
          )}
          {applied === null ? (
            <div className="flex flex-wrap justify-center gap-2">
              {passed > 0 && toMark.length > 0 && (
                <Button onClick={apply}>
                  <Check className="size-4" /> Đánh dấu {toMark.length} từ đã biết
                </Button>
              )}
              <Button variant="ghost" onClick={() => setOutcome(null)}>
                Làm lại
              </Button>
            </div>
          ) : (
            <p className="font-medium text-emerald-700 dark:text-emerald-300">
              Đã đánh dấu {applied} từ. Bạn có thể bỏ đánh dấu từng từ trong Kho → Sửa thẻ.
            </p>
          )}
        </Card>
      )}
    </>
  )
}
