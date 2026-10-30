import { Link, useParams } from 'react-router'
import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { ArrowLeft, Flag, Loader2, MessagesSquare, Quote, Sparkles } from 'lucide-react'
import { db } from '@/db/db'
import { STATUS_LABEL, wordStatus } from '@/lib/status'
import { Badge, Button, Card, EmptyState, cx } from '@/components/ui'
import { StoredImage } from '@/components/StoredImage'
import { useSettings } from '@/lib/settings'
import { enrichWordWithAi } from '@/features/add/enrich'
import { SentenceItem } from './LibraryPage'

const SOURCE_LABEL = { tatoeba: 'Tatoeba', ai: 'AI tạo', user: 'Của bạn' } as const

export default function WordDetailPage() {
  const id = decodeURIComponent(useParams().id ?? '')
  const word = useLiveQuery(() => db.words.get(id), [id])
  const sentences = useLiveQuery(() => db.sentences.where('keywordIds').equals(id).toArray(), [id])
  const settings = useSettings()
  const [enriching, setEnriching] = useState(false)
  const [enrichError, setEnrichError] = useState<string | null>(null)

  if (word === undefined) return null
  if (!word) return <EmptyState icon={<Quote className="size-10" />} title="Không tìm thấy từ này" />

  const zh = word.language === 'zh'
  return (
    <>
      <Link to={`/kho?lang=${word.language}`} className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-indigo-600">
        <ArrowLeft className="size-4" /> Kho từ vựng
      </Link>

      <Card className="mb-5">
        <div className="flex items-start gap-4">
          <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-indigo-50 text-4xl dark:bg-indigo-500/10">
            {word.emoji ?? '📘'}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h1 className={cx('text-3xl font-bold', zh && 'font-zh text-4xl')}>{word.word}</h1>
              {word.pinyin && <span className="text-xl text-slate-500">{word.pinyin}</span>}
              {word.ipa && <span className="text-lg text-slate-500">{word.ipa}</span>}
            </div>
            {word.hanViet && <p className="mt-1 font-medium tracking-wide text-amber-700 uppercase dark:text-amber-400">{word.hanViet}</p>}
            <div className="mt-2 flex flex-wrap gap-1.5">
              <Badge>{word.level}</Badge>
              {word.oldHskLevel && <Badge tone="slate">HSK 2.0: cấp {word.oldHskLevel}</Badge>}
              {word.pos.length > 0 && <Badge tone="slate">{word.pos.join(', ')}</Badge>}
              <Badge tone="emerald">{STATUS_LABEL[wordStatus(word)]}</Badge>
              {word.flagged && (
                <Badge tone="rose">
                  <Flag className="mr-1 size-3" /> Cần xem lại
                </Badge>
              )}
            </div>
          </div>
        </div>

        {word.image && !word.isAbstract && (
          <div className="mt-4">
            <StoredImage image={word.image} className="max-h-56" />
          </div>
        )}

        {!word.enriched && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {settings.apiKeys.claude ? (
              <Button
                variant="secondary"
                disabled={enriching}
                onClick={async () => {
                  setEnriching(true)
                  setEnrichError(null)
                  try {
                    await enrichWordWithAi(word, settings.apiKeys.claude!, settings.aiModel)
                  } catch (e) {
                    setEnrichError((e as Error).message)
                  } finally {
                    setEnriching(false)
                  }
                }}
              >
                {enriching ? <Loader2 className="size-4 animate-spin" /> : <Sparkles className="size-4" />} Làm giàu từ này
              </Button>
            ) : (
              <p className="text-sm text-slate-500">
                Muốn có nghĩa tiếng Việt, ghi chú và câu ví dụ đầy đủ?{' '}
                <Link to="/cai-dat/api" className="text-indigo-600 hover:underline">
                  Thêm Claude API key
                </Link>{' '}
                rồi bấm “Làm giàu từ này”.
              </p>
            )}
            {enrichError && <p className="text-sm text-rose-600">{enrichError}</p>}
          </div>
        )}

        <div className="mt-5 space-y-2">
          {word.senseNote && <p className="text-sm text-slate-500">Nghĩa đang học: {word.senseNote}</p>}
          {word.meaningVi ? (
            <p className="text-lg">{word.meaningVi}</p>
          ) : (
            <p className="text-slate-500">
              <span className="text-sm">Nghĩa tiếng Anh: </span>
              {word.meaningEn.length ? word.meaningEn.slice(0, 6).join('; ') : 'chưa có — cần làm giàu bằng AI'}
            </p>
          )}
          {word.usageNote && <p className="rounded-2xl bg-amber-50 px-4 py-3 text-sm dark:bg-amber-500/10">💡 {word.usageNote}</p>}
          {word.mnemonic && <p className="rounded-2xl bg-indigo-50 px-4 py-3 text-sm dark:bg-indigo-500/10">🧠 Mẹo nhớ: {word.mnemonic}</p>}
          {word.meaningVi && word.meaningViSource === 'cvdict' && <p className="text-xs text-slate-400">Nghĩa tiếng Việt từ từ điển CVDICT</p>}
          {word.radicals && word.radicals.length > 0 && (
            <ul className="flex flex-wrap gap-2 text-sm">
              {word.radicals.map((r) => (
                <li key={r.char} className="rounded-xl bg-slate-50 px-3 py-2 dark:bg-slate-800">
                  <span className="font-zh text-lg">{r.char}</span> {r.hanViet} ({r.meaningVi}) ={' '}
                  {r.parts.map((p) => `${p.part} ${p.meaningVi}`).join(' + ')}
                </li>
              ))}
            </ul>
          )}
          {word.altReadings && word.altReadings.length > 0 && (
            <p className="text-sm text-slate-500">
              Âm đọc khác: {word.altReadings.map((r) => `${r.pinyin} (${r.meaningEn.slice(0, 2).join('; ')})`).join(' · ')}
            </p>
          )}
          {word.collocations && word.collocations.length > 0 && (
            <p className="text-sm">
              <span className="text-slate-500">Cụm từ hay gặp: </span>
              {word.collocations.map((c) => `${c.text} (${c.vi})`).join(' · ')}
            </p>
          )}
          {word.wordFamily && word.wordFamily.length > 0 && (
            <p className="text-sm">
              <span className="text-slate-500">Họ từ: </span>
              {word.wordFamily.join(', ')}
            </p>
          )}
        </div>
      </Card>

      <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold">
        <Quote className="size-5 text-indigo-500" /> Câu ví dụ
      </h2>
      <ul className="mb-6 space-y-2">
        {word.examples.length === 0 && <li className="text-slate-500">Chưa có câu ví dụ.</li>}
        {word.examples.map((ex) => (
          <li key={ex.text} className="rounded-2xl bg-white p-4 ring-1 ring-slate-200/80 dark:bg-slate-900 dark:ring-slate-800">
            <p className={cx('text-lg', zh && 'font-zh')}>{ex.text}</p>
            {ex.pinyin && <p className="text-sm text-slate-500">{ex.pinyin}</p>}
            <p className="mt-1 text-slate-600 dark:text-slate-300">{ex.vi || <span className="text-slate-400">{ex.en}</span>}</p>
            <p className="mt-1 text-xs text-slate-400">
              {SOURCE_LABEL[ex.source]}
              {ex.tatoebaId && (
                <>
                  {' '}
                  <a className="hover:underline" href={`https://tatoeba.org/sentences/show/${ex.tatoebaId}`} target="_blank" rel="noreferrer">
                    #{ex.tatoebaId}
                  </a>
                </>
              )}
              {ex.viSource === 'ai' && ' · bản dịch do AI viết'}
            </p>
          </li>
        ))}
      </ul>

      <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold">
        <MessagesSquare className="size-5 text-indigo-500" /> Câu trong kho chứa từ này
      </h2>
      {sentences && sentences.length === 0 && <p className="text-slate-500">Chưa có câu nào trong kho chứa từ này.</p>}
      <ul className="space-y-2">{sentences?.map((s) => <SentenceItem key={s.id} s={s} />)}</ul>
    </>
  )
}
