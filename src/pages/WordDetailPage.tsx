import { Link, useLocation, useNavigate, useParams } from 'react-router'
import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { ArrowLeft, Dumbbell, Flag, Loader2, MessagesSquare, PenLine, Pencil, Quote, Sparkles, Star, Volume2 } from 'lucide-react'
import { db } from '@/db/db'
import { STATUS_LABEL, wordStatus } from '@/lib/status'
import { Badge, Button, Card, EmptyState, cx } from '@/components/ui'
import { StoredImage } from '@/components/StoredImage'
import { aiAccess } from '@/lib/ai'
import { useSettings } from '@/lib/settings'
import { enrichWordWithAi } from '@/features/add/enrich'
import { SentenceItem } from './LibraryPage'
import { ChineseText, HanVietLine, RadicalChips, ViReading } from '@/components/ChineseText'
import { InteractiveText } from '@/components/InteractiveText'
import { CollocationList } from '@/components/CollocationList'
import { CopybookWord } from '@/components/Notebook'
import { StrokeOrder, WritingQuiz } from '@/features/chinese/HanziWriterViews'
import { WordEditor } from '@/features/manage/WordEditor'
import { posLabel } from '@/lib/pos'
import { useSpeak } from '@/hooks/useSpeak'
import { practiceHref } from '@/features/study/items'

const SOURCE_LABEL = { tatoeba: 'Tatoeba', ai: 'AI tạo', user: 'Của bạn' } as const

export default function WordDetailPage() {
  const id = decodeURIComponent(useParams().id ?? '')
  const word = useLiveQuery(() => db.words.get(id), [id])
  const sentences = useLiveQuery(() => db.sentences.where('keywordIds').equals(id).toArray(), [id])
  const settings = useSettings()
  const ai = aiAccess(settings)
  const [enriching, setEnriching] = useState(false)
  const [enrichError, setEnrichError] = useState<string | null>(null)
  const [editing, setEditing] = useState(false)
  const [practice, setPractice] = useState<'idle' | 'guide' | 'memory'>('idle')
  const [practiceResult, setPracticeResult] = useState<string | null>(null)
  const { say } = useSpeak()
  const navigate = useNavigate()
  // Mở từ Kho thì quay về đúng URL Kho cũ (giữ bộ lọc trạng thái, cấp, chủ đề…)
  const from = (useLocation().state as { from?: unknown } | null)?.from
  const backTo = typeof from === 'string' && from.startsWith('/library') ? from : undefined

  if (word === undefined) return null
  if (!word) return <EmptyState mascot="surprised" title="Không tìm thấy từ này" />

  const zh = word.language === 'zh'
  return (
    <>
      <div className="mb-4 flex items-center justify-between gap-3">
        <Link to={backTo ?? `/library?lang=${word.language}`} className="inline-flex items-center gap-1 text-sm text-ink-500 hover:text-brand-600">
          <ArrowLeft className="size-4" /> Kho từ vựng
        </Link>
        <div className="flex flex-wrap items-center justify-end gap-1">
          {/* Ôn ngay: luyện từ này + các câu của nó, không đổi bậc / lịch ôn */}
          <Button
            className="px-3 py-1.5 text-sm"
            onClick={() =>
              navigate(practiceHref([{ cardType: 'word', id: word.id }, ...(sentences ?? []).filter((s) => s.status === 'active').map((s) => ({ cardType: 'sentence' as const, id: s.id }))]))
            }
            title="Luyện ngay từ này và câu của nó — không đổi bậc, không đổi lịch ôn"
          >
            <Dumbbell className="size-4" /> Ôn ngay
          </Button>
          <Button
            variant="ghost"
            className={cx('px-3 py-1.5 text-sm', word.starred && 'text-amber-600 dark:text-amber-400')}
            onClick={() => db.words.update(word.id, { starred: !word.starred })}
            aria-pressed={!!word.starred}
            title="Ghim để ôn riêng (Học → Ôn từ đã ghim)"
          >
            <Star className={cx('size-4', word.starred && 'fill-current')} /> {word.starred ? 'Đã ghim' : 'Ghim'}
          </Button>
          <Button variant={editing ? 'secondary' : 'ghost'} className="px-3 py-1.5 text-sm" onClick={() => setEditing((e) => !e)} aria-expanded={editing}>
            <Pencil className="size-4" /> {editing ? 'Đóng' : 'Sửa thẻ'}
          </Button>
        </div>
      </div>

      <Card className="mb-5">
        <div className="flex items-start gap-4">
          {settings.showEmoji && word.emoji && (
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-brand-50 text-3xl sm:size-16 sm:text-4xl dark:bg-brand-500/10">{word.emoji}</span>
          )}
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-end gap-x-3 gap-y-1">
              <h1 className={cx(zh ? 'font-zh-display text-5xl leading-snug font-semibold' : 'text-5xl font-medium')}>
                {zh ? <ChineseText text={word.word} /> : <CopybookWord>{word.word}</CopybookWord>}
              </h1>
              {!zh && word.ipa && <span className="text-lg text-ink-500">{word.ipa}</span>}
              {zh && !settings.showPinyin && word.pinyin && <span className="text-xl text-ink-500">{word.pinyin}</span>}
              {zh && <ViReading pinyin={word.pinyin} className="text-xl" />}
              <button onClick={() => say(word.word, word.language)} className="mb-1 rounded-full bg-brand-50 p-2 text-brand-600 dark:bg-brand-500/15" aria-label="Nghe phát âm">
                <Volume2 className="size-5" />
              </button>
            </div>
            {zh && <HanVietLine word={word.word} hanViet={word.hanViet} radicals={word.radicals} className="mt-1 !justify-start" />}
            <div className="mt-2 flex flex-wrap gap-1.5">
              <Badge>{word.level}</Badge>
              {word.oldHskLevel && <Badge tone="slate">HSK 2.0: cấp {word.oldHskLevel}</Badge>}
              {word.pos.length > 0 && <Badge tone="slate">{posLabel(word.pos, word.language)}</Badge>}
              <Badge tone="emerald">{STATUS_LABEL[wordStatus(word)]}</Badge>
              {word.flagged && (
                <Badge tone="rose">
                  <Flag className="mr-1 size-3" /> Cần xem lại
                </Badge>
              )}
            </div>
          </div>
        </div>

        {(word.suspended || word.knownAt) && (
          <div className="mt-3 flex flex-wrap gap-2">
            {word.suspended && <Badge tone="amber">Đang tạm dừng học</Badge>}
            {word.knownAt && <Badge tone="emerald">Đã đánh dấu “đã biết”</Badge>}
          </div>
        )}
        {word.flagged && word.flags.length > 0 && (
          <p className="mt-2 rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-800 dark:bg-rose-500/10 dark:text-rose-200">
            Kiểm tra tự động nghi ngờ: {word.flags.join(', ')}. Bấm “Sửa thẻ” để chỉnh hoặc đánh dấu đã kiểm tra.
          </p>
        )}

        {word.image && !word.isAbstract && (
          <div className="mt-4">
            <StoredImage image={word.image} className="max-h-56" />
          </div>
        )}

        {!word.enriched && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {ai ? (
              <Button
                variant="secondary"
                disabled={enriching}
                onClick={async () => {
                  setEnriching(true)
                  setEnrichError(null)
                  try {
                    await enrichWordWithAi(word, ai.key, ai.model)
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
              <p className="text-sm text-ink-500">
                Muốn có nghĩa tiếng Việt, ghi chú và câu ví dụ đầy đủ?{' '}
                <Link to="/settings/api-keys" className="text-brand-600 hover:underline">
                  Thêm API key AI (Claude, OpenAI hoặc Gemini)
                </Link>{' '}
                rồi bấm “Làm giàu từ này”.
              </p>
            )}
            {enrichError && <p className="text-sm text-rose-600">{enrichError}</p>}
          </div>
        )}

        <div className="mt-5 space-y-2">
          {word.senseNote && <p className="text-sm text-ink-500">Nghĩa đang học: {word.senseNote}</p>}
          {word.meaningVi ? (
            <p className="text-lg">{word.meaningVi}</p>
          ) : (
            <p className="text-ink-500">
              <span className="text-sm">Nghĩa tiếng Anh: </span>
              {word.meaningEn.length ? word.meaningEn.slice(0, 6).join('; ') : 'chưa có — cần làm giàu bằng AI'}
            </p>
          )}
          {word.usageNote && <p className="rounded-2xl bg-amber-50 px-4 py-3 text-sm dark:bg-amber-500/10">💡 {word.usageNote}</p>}
          {word.mnemonic && <p className="rounded-2xl bg-brand-50 px-4 py-3 text-sm dark:bg-brand-500/10">🧠 Mẹo nhớ: {word.mnemonic}</p>}
          {word.meaningVi && word.meaningViSource === 'cvdict' && <p className="text-xs text-ink-400">Nghĩa tiếng Việt từ từ điển CVDICT</p>}
          {word.meaningVi && word.meaningViSource === 'ai' && <p className="text-xs text-ink-400">Nghĩa tiếng Việt do AI gợi ý — sửa lại nếu chưa đúng</p>}
          {zh && <RadicalChips radicals={word.radicals} />}
          {word.altReadings && word.altReadings.length > 0 && (
            <p className="text-sm text-ink-500">
              Âm đọc khác: {word.altReadings.map((r) => `${r.pinyin} (${r.meaningEn.slice(0, 2).join('; ')})`).join(' · ')}
            </p>
          )}
          {!!word.collocations?.length && (
            <div className="pt-1">
              <CollocationList items={word.collocations} language={word.language} onSay={(t) => say(t, word.language)} title="Cụm từ hay gặp" />
            </div>
          )}
          {word.wordFamily && word.wordFamily.length > 0 && (
            <p className="text-sm">
              <span className="text-ink-500">Họ từ: </span>
              {word.wordFamily.join(', ')}
            </p>
          )}
        </div>
      </Card>

      {editing && <WordEditor card={word} onClose={() => setEditing(false)} />}

      {zh && (
        <Card className="mb-5">
          <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold">
            <PenLine className="size-5 text-brand-500" /> Thứ tự nét và luyện viết
          </h2>
          {practice === 'idle' ? (
            <>
              <StrokeOrder word={word.word} />
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <Button variant="secondary" onClick={() => (setPractice('guide'), setPracticeResult(null))}>
                  Tập tô theo chữ mờ
                </Button>
                <Button onClick={() => (setPractice('memory'), setPracticeResult(null))}>Viết từ trí nhớ</Button>
              </div>
              {practiceResult && <p className="mt-3 text-center text-sm text-emerald-700 dark:text-emerald-300">{practiceResult}</p>}
            </>
          ) : (
            <>
              <WritingQuiz
                word={word.word}
                guide={practice === 'guide'}
                onDone={(r) => {
                  setPractice('idle')
                  setPracticeResult(r.mistakes === 0 ? 'Tuyệt vời — viết đúng hết các nét! 🎉' : `Xong! Sai ${r.mistakes} nét — viết lại vài lần nữa cho quen tay nhé.`)
                }}
              />
              <div className="mt-2 text-center">
                <Button variant="ghost" onClick={() => setPractice('idle')}>
                  Thoát luyện viết
                </Button>
              </div>
            </>
          )}
        </Card>
      )}

      <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold">
        <Quote className="size-5 text-brand-500" /> Câu ví dụ
      </h2>
      <ul className="mb-6 space-y-2">
        {word.examples.length === 0 && <li className="text-ink-500">Chưa có câu ví dụ.</li>}
        {word.examples.map((ex) => (
          <li key={ex.text} className="rounded-2xl bg-white p-4 ring-1 ring-ink-200/80 dark:bg-ink-900 dark:ring-ink-800">
            <p className="text-lg leading-loose">
              <InteractiveText text={ex.text} language={word.language} />
              <button onClick={() => say(ex.text, word.language)} className="ml-2 align-middle text-brand-500" aria-label="Nghe câu">
                <Volume2 className="inline size-4" />
              </button>
            </p>
            {ex.pinyin && !settings.showPinyin && <p className="text-sm text-ink-500">{ex.pinyin}</p>}
            {word.language === 'zh' && <ViReading pinyin={ex.pinyin} className="block text-sm" />}
            <p className="mt-1 text-ink-600 dark:text-ink-300">{ex.vi || <span className="text-ink-400">{ex.en}</span>}</p>
            <p className="mt-1 text-xs text-ink-400">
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
        <MessagesSquare className="size-5 text-brand-500" /> Câu trong kho chứa từ này
      </h2>
      {sentences && sentences.length === 0 && <p className="text-ink-500">Chưa có câu nào trong kho chứa từ này.</p>}
      <ul className="space-y-2">{sentences?.map((s) => <SentenceItem key={s.id} s={s} />)}</ul>
    </>
  )
}
