import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router'
import { useLiveQuery } from 'dexie-react-hooks'
import { ArrowLeft, KeyRound, Loader2, Mic, RefreshCw, Shuffle, Sparkles, Square, Volume2 } from 'lucide-react'
import { db } from '@/db/db'
import type { Language, WordCard } from '@/db/types'
import { useSettings } from '@/lib/settings'
import { aiSpeakingFeedback, type AiSpeakingFeedback } from '@/lib/ai'
import { meaningOf } from '@/features/study/spec'
import { useSpeak } from '@/hooks/useSpeak'
import { recognitionSupported, useSpeechCapture } from '@/hooks/useSpeechCapture'
import { CopybookWord, HanziGrid } from '@/components/Notebook'
import { zhFont } from '@/components/DiffView'
import { Badge, Button, Card, EmptyState, PageHeader, cx, inputClass, selectClass } from '@/components/ui'
import { useDefaultLanguage } from '@/hooks/useDefaultLanguage'

/** Từ để luyện: ưu tiên từ vừa ôn gần đây (nhớ còn mới), rồi tới từ đang học khác. */
async function candidateWords(language: Language): Promise<WordCard[]> {
  const enabled = new Set((await db.decks.toArray()).filter((d) => d.enabled).map((d) => d.id))
  const words = await db.words
    .where('language')
    .equals(language)
    .filter((w) => enabled.has(w.deckId) && !!w.srs && !!meaningOf(w))
    .toArray()
  const last = (w: WordCard) => (w.srs?.last_review ? new Date(w.srs.last_review).getTime() : 0)
  return words.sort((a, b) => last(b) - last(a)).slice(0, 40)
}

export default function FreeSpeakingPage() {
  const settings = useSettings()
  const fallbackLang = useDefaultLanguage()
  const [pickedLang, setLanguage] = useState<Language | null>(null)
  const language = pickedLang ?? fallbackLang
  const pool = useLiveQuery(() => candidateWords(language), [language])
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [spoken, setSpoken] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<AiSpeakingFeedback | null>(null)
  const { say } = useSpeak()
  const cap = useSpeechCapture(language)
  const word = pool?.length ? pool[index % pool.length] : undefined
  const meaning = useMemo(() => (word ? meaningOf(word) : undefined), [word])

  // Nhận dạng xong → đưa câu vào ô, người học vẫn sửa được trước khi gửi
  useEffect(() => {
    if (cap.status === 'done' && cap.alternatives.length) {
      setText(cap.alternatives[0])
      setSpoken(true)
    }
  }, [cap.status, cap.alternatives])

  const nextWord = (random = false) => {
    setIndex((i) => (random && pool?.length ? Math.floor(Math.random() * pool.length) : i + 1))
    setText('')
    setSpoken(false)
    setFeedback(null)
    setError(null)
    cap.reset()
  }

  async function check() {
    if (!word || !text.trim() || !settings.apiKeys.claude) return
    setBusy(true)
    setError(null)
    try {
      const fb = await aiSpeakingFeedback(settings.apiKeys.claude, settings.aiModel, { language, word: word.word, meaningVi: meaning, sentence: text.trim(), spoken })
      setFeedback(fb)
      // Nói được một câu đúng có chứa từ → tính kỹ năng "nói" cho từ này
      if (spoken && fb.usesWord && fb.isCorrect && !word.mastery.spoken) await db.words.update(word.id, { mastery: { ...word.mastery, spoken: true } })
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setBusy(false)
    }
  }

  const header = (
    <>
      <Link to="/learn" className="mb-4 inline-flex items-center gap-1 text-sm text-ink-500 hover:text-brand-600">
        <ArrowLeft className="size-4" /> Học
      </Link>
      <PageHeader title="Nói tự do với AI" subtitle="Tự đặt một câu của riêng bạn với từ vừa học. AI chỉ ra lỗi ngữ pháp, cách dùng từ và gợi ý cách nói tự nhiên hơn." />
    </>
  )

  if (!settings.apiKeys.claude)
    return (
      <>
        {header}
        <EmptyState icon={<KeyRound className="size-10" />} title="Cần Claude API key">
          Tính năng này gửi câu của bạn tới Claude để chấm.{' '}
          <Link to="/settings/api-keys" className="font-medium text-brand-600 hover:underline">
            Thêm API key
          </Link>{' '}
          rồi quay lại nhé.
        </EmptyState>
      </>
    )

  const listening = cap.status === 'listening' || cap.status === 'starting'
  const canMic = recognitionSupported()

  return (
    <>
      {header}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <select
          className={selectClass}
          value={language}
          onChange={(e) => {
            setLanguage(e.target.value as Language)
            nextWord()
          }}
          aria-label="Ngôn ngữ"
        >
          <option value="en">Tiếng Anh</option>
          <option value="zh">Tiếng Trung</option>
        </select>
        {pool && pool.length > 1 && (
          <Button variant="ghost" className="px-3 py-1.5 text-sm" onClick={() => nextWord(true)}>
            <Shuffle className="size-4" /> Đổi từ
          </Button>
        )}
      </div>

      {pool && pool.length === 0 && (
        <EmptyState icon={<Sparkles className="size-10" />} title="Chưa có từ đang học">
          Học vài phiên trước, rồi quay lại đây để tự đặt câu với những từ vừa học.
        </EmptyState>
      )}

      {word && (
        <div className="space-y-4">
          <Card className="flex flex-col items-center gap-2 text-center">
            <p className="text-xs font-semibold tracking-[0.14em] text-ink-400 uppercase">Đặt câu với</p>
            <div className="flex items-center gap-3">
              {language === 'zh' ? <HanziGrid text={word.word} className="text-5xl" /> : <CopybookWord className="text-5xl">{word.word}</CopybookWord>}
              <button onClick={() => say(word.word, language)} className="rounded-full bg-brand-50 p-2 text-brand-600 dark:bg-brand-500/15" aria-label="Nghe phát âm">
                <Volume2 className="size-5" />
              </button>
            </div>
            <p className="text-lg">{meaning}</p>
            {word.usageNote && <p className="max-w-lg text-sm text-ink-500">💡 {word.usageNote}</p>}
          </Card>

          <Card className="space-y-3">
            <label htmlFor="free-sentence" className="block font-medium">
              {canMic ? 'Bấm micro rồi nói câu của bạn, hoặc gõ vào đây' : 'Gõ câu của bạn'}
            </label>
            <textarea
              id="free-sentence"
              rows={2}
              className={cx(inputClass, 'resize-none text-lg', zhFont(language))}
              placeholder={language === 'zh' ? '例如：我今天…' : `Ví dụ: I ... ${word.word} ...`}
              value={listening && cap.interim ? cap.interim : text}
              onChange={(e) => {
                setText(e.target.value)
                setSpoken(false)
              }}
              disabled={listening || busy}
            />
            {cap.error && <p className="text-sm text-amber-700 dark:text-amber-300">{cap.error}</p>}
            <div className="flex flex-wrap gap-2">
              {canMic && (
                <Button variant={listening ? 'danger' : 'secondary'} onClick={() => (listening ? cap.stop() : (cap.reset(), cap.start()))} disabled={busy}>
                  {listening ? <Square className="size-4" /> : <Mic className="size-4" />} {listening ? 'Dừng' : 'Nói'}
                </Button>
              )}
              <Button onClick={check} disabled={!text.trim() || busy || listening}>
                {busy ? <Loader2 className="size-4 animate-spin" /> : <Sparkles className="size-4" />} Nhờ AI chấm
              </Button>
            </div>
            {error && <p className="text-sm text-rose-600">{error}</p>}
          </Card>

          {feedback && <FeedbackCard fb={feedback} language={language} onSay={(t) => say(t, language)} onNext={() => nextWord()} onRetry={() => (setFeedback(null), setText(''), cap.reset())} />}
        </div>
      )}
    </>
  )
}

function FeedbackCard({ fb, language, onSay, onNext, onRetry }: { fb: AiSpeakingFeedback; language: Language; onSay: (t: string) => void; onNext: () => void; onRetry: () => void }) {
  const score = Math.max(0, Math.min(100, Math.round(fb.score)))
  const tone = score >= 85 ? 'emerald' : score >= 60 ? 'amber' : 'rose'
  return (
    <Card className="animate-[rise_.35s_var(--ease-out-soft)] space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <span
          className={cx(
            'font-display text-4xl leading-none font-medium tabular-nums',
            tone === 'emerald' && 'text-emerald-600 dark:text-emerald-400',
            tone === 'amber' && 'text-amber-600 dark:text-amber-400',
            tone === 'rose' && 'text-rose-600 dark:text-rose-400',
          )}
        >
          {score}
          <span className="text-xl text-ink-400">/100</span>
        </span>
        {!fb.usesWord && <Badge tone="rose">Chưa dùng từ đích</Badge>}
        {fb.usesWord && fb.isCorrect && <Badge tone="emerald">Câu đúng</Badge>}
        {fb.usesWord && !fb.isCorrect && <Badge tone="amber">Cần sửa</Badge>}
      </div>
      <p className="text-pretty">{fb.feedbackVi}</p>
      <dl className="space-y-3">
        {!fb.isCorrect && (
          <div>
            <dt className="text-xs font-semibold tracking-wide text-ink-500 uppercase">Sửa lại</dt>
            <dd className={cx('text-lg', zhFont(language))}>{fb.corrected}</dd>
          </div>
        )}
        <div>
          <dt className="text-xs font-semibold tracking-wide text-ink-500 uppercase">Người bản xứ hay nói</dt>
          <dd className="flex items-start gap-2">
            <span className={cx('text-lg font-medium', zhFont(language))}>{fb.natural}</span>
            <button onClick={() => onSay(fb.natural)} className="mt-0.5 shrink-0 rounded-full p-1.5 text-brand-600 hover:bg-brand-50 dark:hover:bg-brand-500/15" aria-label="Nghe câu này">
              <Volume2 className="size-4" />
            </button>
          </dd>
          <dd className="text-sm text-ink-500">{fb.meaningVi}</dd>
        </div>
      </dl>
      <div className="flex flex-wrap gap-2 border-t border-ink-100 pt-4 dark:border-ink-800">
        <Button variant="secondary" onClick={onRetry}>
          <RefreshCw className="size-4" /> Nói câu khác
        </Button>
        <Button onClick={onNext}>Từ tiếp theo</Button>
      </div>
    </Card>
  )
}
