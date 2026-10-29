import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Check, Eye, Lightbulb, Mic, Volume2, X } from 'lucide-react'
import type { Language } from '@/lib/data-schema'
import type { SentenceCard, WordCard } from '@/db/types'
import { Badge, Button, cx, inputClass } from '@/components/ui'
import { FlipCard } from '@/components/FlipCard'
import { Highlighted } from '@/components/Highlighted'
import { checkSentence, checkWord, type AlignOp } from './answers'
import { meaningOf, type ChoiceSpec, type ExampleRef, type IntroSpec, type Prompt, type ReorderSpec, type SpeakSelfSpec, type TypeSpec } from './spec'
import type { StudyCard } from './spec'

export interface ExerciseResult {
  correct: boolean
  near?: boolean
  hintUsed?: boolean
  selfRated?: boolean
}

interface BaseProps {
  language: Language
  answered: boolean
  onAnswer: (r: ExerciseResult) => void
  say: (text: string, rate?: number) => void
  autoPlay: boolean
}

export const zhFont = (lang?: Language) => (lang === 'zh' ? 'font-zh' : '')

function isTyping(e: KeyboardEvent) {
  const t = e.target as HTMLElement | null
  return !!t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)
}

/** Lắng nghe phím tắt khi `active`, bỏ qua khi đang gõ trong ô nhập. */
export function useKeys(active: boolean, handler: (e: KeyboardEvent) => void) {
  const ref = useRef(handler)
  ref.current = handler
  useEffect(() => {
    if (!active) return
    const on = (e: KeyboardEvent) => {
      if (isTyping(e) || e.ctrlKey || e.metaKey || e.altKey) return
      ref.current(e)
    }
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  }, [active])
}

export function AudioButton({ onClick, label = 'Nghe', size = 'md' }: { onClick: () => void; label?: string; size?: 'md' | 'lg' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cx(
        'inline-grid place-items-center rounded-full bg-indigo-50 text-indigo-600 transition hover:bg-indigo-100 dark:bg-indigo-500/15 dark:text-indigo-300',
        size === 'lg' ? 'size-16' : 'size-10',
      )}
      aria-label={label}
      title={`${label} (R)`}
    >
      <Volume2 className={size === 'lg' ? 'size-8' : 'size-5'} />
    </button>
  )
}

function PromptView({ prompt, answered, filled, say }: { prompt: Prompt; answered: boolean; filled?: string; say?: () => void }) {
  const lang = prompt.mainLang
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      {prompt.emoji && <span className="text-7xl leading-none">{prompt.emoji}</span>}
      {prompt.main !== undefined &&
        (prompt.hidden && !answered ? (
          say && <AudioButton onClick={say} size="lg" label="Nghe lại" />
        ) : (
          <p className={cx('font-semibold', zhFont(lang), prompt.main.length > 30 ? 'text-2xl' : 'text-4xl')}>{prompt.main}</p>
        ))}
      {prompt.cloze && (
        <p className={cx('text-2xl leading-relaxed', zhFont(lang))}>
          {prompt.cloze.before}
          <span
            className={cx(
              'mx-1 inline-block min-w-16 rounded-lg border-b-4 px-2',
              filled ? 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300' : 'border-indigo-400',
            )}
          >
            {filled ?? ' '}
          </span>
          {prompt.cloze.after}
        </p>
      )}
      {prompt.sub && (!prompt.hidden || answered) && <p className="text-lg text-slate-500 dark:text-slate-400">{prompt.sub}</p>}
      {prompt.note && <p className="text-sm text-slate-500">💡 {prompt.note}</p>}
    </div>
  )
}

// ───────────────────────────── Trắc nghiệm ─────────────────────────────

export function ChoiceExercise({ spec, answered, onAnswer, say, autoPlay }: BaseProps & { spec: ChoiceSpec }) {
  const [picked, setPicked] = useState<number | null>(null)
  const start = useRef(Date.now())
  const play = () => spec.audio && say(spec.audio)

  useEffect(() => {
    setPicked(null)
    start.current = Date.now()
    if (spec.autoplay && autoPlay && spec.audio) say(spec.audio)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [spec])

  const choose = (i: number) => {
    if (answered || i >= spec.options.length) return
    setPicked(i)
    onAnswer({ correct: i === spec.answer })
  }
  useKeys(!answered, (e) => {
    const n = Number(e.key)
    if (n >= 1 && n <= spec.options.length) choose(n - 1)
    if (e.key.toLowerCase() === 'r') play()
  })

  return (
    <div className="flex flex-col gap-6">
      <PromptView prompt={spec.prompt} answered={answered} filled={answered ? spec.options[spec.answer].label : undefined} say={play} />
      {!spec.prompt.hidden && spec.audio && !spec.prompt.cloze && (
        <div className="flex justify-center">
          <AudioButton onClick={play} />
        </div>
      )}
      <div className="grid gap-2 sm:grid-cols-2">
        {spec.options.map((o, i) => {
          const isAnswer = i === spec.answer
          const state = !answered ? 'idle' : isAnswer ? 'right' : i === picked ? 'wrong' : 'dim'
          return (
            <button
              key={i}
              onClick={() => choose(i)}
              disabled={answered}
              className={cx(
                'flex items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left transition',
                state === 'idle' && 'border-slate-200 bg-white hover:border-indigo-400 hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-indigo-500/10',
                state === 'right' && 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10',
                state === 'wrong' && 'border-rose-500 bg-rose-50 dark:bg-rose-500/10',
                state === 'dim' && 'border-slate-200 opacity-50 dark:border-slate-800',
              )}
            >
              <kbd className="hidden size-6 shrink-0 place-items-center rounded-md bg-slate-100 text-xs text-slate-500 sm:grid dark:bg-slate-800">{i + 1}</kbd>
              <span className="flex-1">
                <span className={cx('block text-lg', zhFont(o.lang))}>{o.label}</span>
                {o.sub && <span className="block text-sm text-slate-500">{o.sub}</span>}
              </span>
              {state === 'right' && <Check className="size-5 text-emerald-600" />}
              {state === 'wrong' && <X className="size-5 text-rose-600" />}
            </button>
          )
        })}
      </div>
    </div>
  )
}

// ───────────────────────────── Sắp xếp câu ─────────────────────────────

export function ReorderExercise({ spec, language, answered, onAnswer, say }: BaseProps & { spec: ReorderSpec }) {
  const [placed, setPlaced] = useState<number[]>([])
  useEffect(() => setPlaced([]), [spec])
  const bank = spec.tokens.map((t, i) => ({ t, i })).filter(({ i }) => !placed.includes(i))
  const built = placed.map((i) => spec.tokens[i])
  const correct = built.join('\u0001') === spec.answer.join('\u0001')
  const check = () => placed.length === spec.tokens.length && !answered && onAnswer({ correct })
  useKeys(!answered, (e) => {
    if (e.key === 'Enter') check()
    if (e.key === 'Backspace') setPlaced((p) => p.slice(0, -1))
    if (e.key.toLowerCase() === 'r') say(spec.audio)
  })

  return (
    <div className="flex flex-col gap-5">
      <PromptView prompt={spec.prompt} answered={answered} />
      <div
        className={cx(
          'flex min-h-16 flex-wrap items-center gap-2 rounded-2xl border-2 border-dashed p-3',
          !answered ? 'border-slate-300 dark:border-slate-700' : correct ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10' : 'border-rose-500 bg-rose-50 dark:bg-rose-500/10',
        )}
        aria-label="Câu bạn đã xếp"
      >
        {built.length === 0 && <span className="text-slate-400">Bấm vào các mảnh bên dưới theo đúng thứ tự…</span>}
        {placed.map((i) => (
          <button
            key={i}
            disabled={answered}
            onClick={() => setPlaced((p) => p.filter((x) => x !== i))}
            className={cx('rounded-xl bg-white px-3 py-1.5 text-lg shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700', zhFont(language))}
          >
            {spec.tokens[i]}
          </button>
        ))}
        {built.length === spec.tokens.length && <span className="text-lg">{spec.tail}</span>}
      </div>
      {!answered && (
        <div className="flex flex-wrap justify-center gap-2">
          {bank.map(({ t, i }) => (
            <button
              key={i}
              onClick={() => setPlaced((p) => [...p, i])}
              className={cx('rounded-xl bg-indigo-50 px-3 py-1.5 text-lg text-indigo-800 transition hover:bg-indigo-100 dark:bg-indigo-500/15 dark:text-indigo-200', zhFont(language))}
            >
              {t}
            </button>
          ))}
        </div>
      )}
      {answered && !correct && (
        <p className={cx('text-center text-lg', zhFont(language))}>
          Đúng là: <strong>{spec.answer.join(spec.joiner) + spec.tail}</strong>
        </p>
      )}
      {!answered && (
        <Button onClick={check} disabled={placed.length !== spec.tokens.length} className="self-center px-8">
          Kiểm tra
        </Button>
      )}
    </div>
  )
}

// ───────────────────────────── Gõ từ / câu ─────────────────────────────

export function DiffView({ ops, language }: { ops: AlignOp[]; language: Language }) {
  const sep = language === 'en' ? ' ' : ''
  return (
    <p className={cx('flex flex-wrap justify-center gap-x-1 text-xl leading-loose', zhFont(language))} aria-label="So sánh với câu đúng">
      {ops.map((o, i) => {
        if (o.type === 'match')
          return (
            <span key={i} className={cx('text-emerald-600 dark:text-emerald-400', o.near && 'underline decoration-wavy decoration-amber-500')}>
              {o.expected}
              {sep}
            </span>
          )
        if (o.type === 'sub')
          return (
            <span key={i} className="text-rose-600 dark:text-rose-400" title={`Bạn gõ: ${o.actual}`}>
              {o.expected}
              <sup className="text-xs line-through opacity-70">{o.actual}</sup>
              {sep}
            </span>
          )
        if (o.type === 'missing')
          return (
            <span key={i} className="text-slate-500 underline decoration-rose-500 decoration-2 underline-offset-4" title="Bạn bỏ sót">
              {o.expected}
              {sep}
            </span>
          )
        return (
          <span key={i} className="text-slate-400 line-through" title="Từ thừa">
            {o.actual}
            {sep}
          </span>
        )
      })}
    </p>
  )
}

export function TypeExercise({ spec, language, answered, onAnswer, say, autoPlay }: BaseProps & { spec: TypeSpec }) {
  const [value, setValue] = useState('')
  const [hint, setHint] = useState(0)
  const [ops, setOps] = useState<AlignOp[] | null>(null)
  const [toPinyin, setToPinyin] = useState<((t: string) => string) | undefined>()
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setValue('')
    setHint(0)
    setOps(null)
    inputRef.current?.focus()
    if (spec.autoplay && autoPlay && spec.audio) say(spec.audio)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [spec])
  useEffect(() => {
    if (language === 'zh' && spec.kind !== 'type-word')
      import('pinyin-pro').then((m) => setToPinyin(() => (t: string) => m.pinyin(t, { toneType: 'none' })))
  }, [language, spec.kind])

  const submit = (giveUp = false) => {
    if (answered) return
    if (spec.kind === 'type-word') {
      const r = giveUp ? { correct: false, near: false } : checkWord(language, spec.target!, value)
      onAnswer({ ...r, hintUsed: hint > 0 })
      return
    }
    const r = checkSentence(language, spec.expected, giveUp ? '' : value, toPinyin)
    setOps(r.ops)
    const nearOps = r.ops.some((o) => o.type === 'match' && o.near)
    onAnswer({ correct: r.score >= 0.9, near: r.score < 1 || nearOps, hintUsed: hint > 0 })
  }

  // Gợi ý: số từ → chữ cái đầu mỗi từ → nửa câu đầu (từ: chữ cái đầu)
  const hintText = useMemo(() => {
    if (!hint) return null
    const exp = spec.expected
    if (spec.kind === 'type-word') return `${[...exp].slice(0, hint).join('')}…`
    const words = language === 'en' ? exp.split(/\s+/) : [...exp]
    if (hint === 1) return language === 'en' ? `${words.length} từ` : `${words.filter((c) => /\p{Script=Han}/u.test(c)).length} chữ`
    if (hint === 2) return language === 'en' ? words.map((w) => w[0] + '…').join(' ') : words.slice(0, 2).join('') + '…'
    return words.slice(0, Math.ceil(words.length / 2)).join(language === 'en' ? ' ' : '') + '…'
  }, [hint, spec, language])

  useKeys(!answered, (e) => {
    if (e.key.toLowerCase() === 'r' && spec.audio) say(spec.audio)
  })

  return (
    <div className="flex flex-col gap-5">
      <PromptView prompt={spec.prompt} answered={answered} />
      {spec.kind === 'dictation' && spec.audio && (
        <div className="flex justify-center gap-3">
          <AudioButton onClick={() => say(spec.audio!)} size="lg" label="Nghe lại" />
          <button onClick={() => say(spec.audio!, 0.6)} className="self-end text-sm text-indigo-600 hover:underline">
            🐢 Nghe chậm
          </button>
        </div>
      )}
      <form
        onSubmit={(e) => {
          e.preventDefault()
          submit()
        }}
        className="flex flex-col gap-3"
      >
        <input
          ref={inputRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          disabled={answered}
          autoFocus
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          lang={language === 'zh' ? 'zh-CN' : 'en'}
          placeholder={spec.kind === 'type-word' ? (language === 'zh' ? 'Chữ Hán hoặc pinyin…' : 'Gõ từ…') : 'Gõ cả câu…'}
          className={cx(inputClass, 'py-3 text-center text-xl', zhFont(language))}
          aria-label="Câu trả lời"
        />
        {hintText && <p className="text-center text-slate-500">💡 {hintText}</p>}
        {!answered && (
          <div className="flex flex-wrap justify-center gap-2">
            <Button type="submit" disabled={!value.trim()} className="px-8">
              Kiểm tra
            </Button>
            <Button type="button" variant="ghost" onClick={() => setHint((h) => Math.min(3, h + 1))} disabled={hint >= 3}>
              <Lightbulb className="size-4" /> Gợi ý
            </Button>
            <Button type="button" variant="ghost" onClick={() => submit(true)}>
              Không nhớ
            </Button>
          </div>
        )}
      </form>
      {answered && ops && <DiffView ops={ops} language={language} />}
      {answered && spec.kind === 'type-word' && (
        <p className={cx('text-center text-3xl font-semibold', zhFont(language))}>{spec.expected}</p>
      )}
    </div>
  )
}

// ───────────────────────────── Nói (tự chấm) ─────────────────────────────

export function SpeakSelfExercise({ spec, language, answered, onAnswer, say }: BaseProps & { spec: SpeakSelfSpec }) {
  const reveal = () => {
    if (answered) return
    say(spec.audio)
    onAnswer({ correct: true, selfRated: true })
  }
  useKeys(!answered, (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault()
      reveal()
    }
  })
  const face = 'flex min-h-56 flex-col items-center justify-center gap-3 rounded-3xl p-6 text-center shadow-sm ring-1'
  return (
    <div className="flex flex-col gap-4">
      <FlipCard
        flipped={answered}
        front={
          <div className={cx(face, 'bg-white ring-slate-200 dark:bg-slate-900 dark:ring-slate-800')}>
            <Mic className="size-8 text-indigo-400" />
            <p className="text-2xl font-semibold">{spec.prompt.main}</p>
            <p className="text-slate-500">{spec.prompt.sub}</p>
            {spec.prompt.note && <p className="text-sm text-slate-500">💡 {spec.prompt.note}</p>}
          </div>
        }
        back={
          <div className={cx(face, 'bg-indigo-50 ring-indigo-200 dark:bg-indigo-500/10 dark:ring-indigo-500/30')}>
            <p className={cx('text-2xl font-semibold', zhFont(language))}>{spec.answer}</p>
            {spec.answerPinyin && <p className="text-slate-500">{spec.answerPinyin}</p>}
            <p className="text-slate-500">{spec.prompt.main}</p>
            <AudioButton onClick={() => say(spec.audio)} />
          </div>
        }
      />
      {!answered && (
        <>
          <p className="text-center text-sm text-slate-500">Nói to câu trả lời, rồi lật thẻ để so sánh và tự chấm.</p>
          <Button onClick={reveal} className="self-center px-8">
            <Eye className="size-4" /> Lật thẻ (Space)
          </Button>
          <p className="text-center text-xs text-slate-400">Chấm nói tự động bằng micro sẽ có ở giai đoạn 5.</p>
        </>
      )}
    </div>
  )
}

// ───────────────────────────── Làm quen ─────────────────────────────

export function WordFace({ word, example, onSay }: { word: WordCard; example?: ExampleRef; onSay: (t: string) => void }) {
  const zh = word.language === 'zh'
  const meaning = meaningOf(word)
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      {word.emoji && <span className="text-6xl leading-none">{word.emoji}</span>}
      <div className="flex items-center gap-3">
        <p className={cx('text-5xl font-bold', zhFont(word.language))}>{word.word}</p>
        <AudioButton onClick={() => onSay(word.word)} />
      </div>
      <p className="text-lg text-slate-500">
        {zh ? word.pinyin : word.ipa}
        {word.pos.length > 0 && <span className="ml-2 text-sm">({word.pos.join(', ')})</span>}
      </p>
      {word.hanViet && <p className="font-medium tracking-wide text-amber-700 uppercase dark:text-amber-400">{word.hanViet}</p>}
      <p className="text-2xl">{meaning ?? <span className="text-slate-400">(chưa có nghĩa — xem câu ví dụ)</span>}</p>
      {!word.meaningVi && meaning && <Badge tone="slate">Nghĩa tiếng Anh</Badge>}
      {word.usageNote && <p className="max-w-lg rounded-2xl bg-amber-50 px-4 py-2 text-sm dark:bg-amber-500/10">💡 {word.usageNote}</p>}
      {example && (
        <button
          onClick={() => onSay(example.text)}
          className="mt-2 w-full max-w-lg rounded-2xl bg-slate-50 px-4 py-3 text-left transition hover:bg-slate-100 dark:bg-slate-800/60 dark:hover:bg-slate-800"
        >
          <p className={cx('text-lg', zhFont(word.language))}>
            <Volume2 className="mr-2 inline size-4 text-indigo-500" />
            {example.text}
          </p>
          {example.pinyin && <p className="text-sm text-slate-500">{example.pinyin}</p>}
          <p className="text-slate-600 dark:text-slate-300">{example.vi}</p>
        </button>
      )}
    </div>
  )
}

const REGISTER = { casual: 'Thân mật', neutral: 'Trung tính', formal: 'Trang trọng' } as const

export function SentenceFace({ sentence, onSay }: { sentence: SentenceCard; onSay: (t: string) => void }) {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <div className="flex items-center gap-3">
        <p className={cx('text-3xl leading-snug font-semibold', zhFont(sentence.language))}>
          <Highlighted text={sentence.text} keywords={sentence.keywords} />
        </p>
        <AudioButton onClick={() => onSay(sentence.text)} />
      </div>
      {sentence.pinyin && <p className="text-lg text-slate-500">{sentence.pinyin}</p>}
      <p className="text-xl">{sentence.translationVi}</p>
      {sentence.usageNote && <p className="max-w-lg rounded-2xl bg-amber-50 px-4 py-2 text-sm dark:bg-amber-500/10">💡 {sentence.usageNote}</p>}
      <div className="flex flex-wrap justify-center gap-1.5">
        {sentence.register && <Badge tone="slate">{REGISTER[sentence.register]}</Badge>}
        {sentence.source?.title && <Badge tone="indigo">📍 {sentence.source.title}{sentence.source.timestamp ? ` · ${sentence.source.timestamp}` : ''}</Badge>}
      </div>
    </div>
  )
}

export function IntroExercise({
  spec,
  card,
  example,
  answered,
  onAnswer,
  say,
  autoPlay,
  language,
}: BaseProps & { spec: IntroSpec; card: StudyCard; example?: ExampleRef }) {
  const [step, setStep] = useState<'study' | 'quiz'>('study')
  const audio = card.cardType === 'word' ? card.card.word : card.card.text
  useEffect(() => {
    setStep('study')
    if (autoPlay) say(audio)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [card.card.id])
  const next = () => (spec.quiz ? setStep('quiz') : onAnswer({ correct: true }))
  useKeys(step === 'study' && !answered, (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault()
      next()
    }
    if (e.key.toLowerCase() === 'r') say(audio)
  })

  if (step === 'quiz' && spec.quiz) {
    return (
      <div className="flex flex-col gap-3">
        <p className="text-center text-sm font-medium text-indigo-600 dark:text-indigo-400">Kiểm tra nhanh</p>
        <ChoiceExercise spec={spec.quiz} language={language} answered={answered} onAnswer={onAnswer} say={say} autoPlay={false} />
      </div>
    )
  }
  return (
    <div className="flex flex-col gap-6">
      {card.cardType === 'word' ? <WordFace word={card.card} example={example} onSay={say} /> : <SentenceFace sentence={card.card} onSay={say} />}
      <div className="flex flex-col items-center gap-2">
        <p className="text-sm text-slate-500">Nghe và nói theo to một lần 🗣️</p>
        <Button onClick={next} className="px-8">
          <Check className="size-4" /> Tôi đã nói theo (Space)
        </Button>
      </div>
    </div>
  )
}

export function Kbd({ children }: { children: ReactNode }) {
  return <kbd className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs dark:bg-slate-800">{children}</kbd>
}
