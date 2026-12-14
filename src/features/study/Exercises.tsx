import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useKeys } from '@/hooks/useKeys'
import { DiffView, zhFont } from '@/components/DiffView'
import { useSettings } from '@/lib/settings'
import { SpeechPractice } from '@/features/speaking/SpeechPractice'
import { Check, Lightbulb, Volume2, X } from 'lucide-react'
import type { Language } from '@/lib/data-schema'
import type { SentenceCard, WordCard } from '@/db/types'
import { Badge, Button, StickyActions, cx, inputClass } from '@/components/ui'
import { InteractiveText } from '@/components/InteractiveText'
import { ChineseText, HanVietLine, RadicalChips, ViReading } from '@/components/ChineseText'
import { WordGloss } from '@/components/WordGloss'
import { StoredImage } from '@/components/StoredImage'
import { posLabel } from '@/lib/pos'
import { CopybookWord, HanziGrid } from '@/components/Notebook'
import { checkSentence, checkWord, type AlignOp } from './answers'
import type { ExerciseKind, Rating } from './ladder'
import { meaningOf, type ChoiceSpec, type ExampleRef, type IntroSpec, type Prompt, type ReorderSpec, type SpeakSelfSpec, type TypeSpec, type WriteSpec } from './spec'
import { HandwritingPractice, WritingQuiz } from '@/features/chinese/HanziWriterViews'
import type { StudyCard } from './spec'

export interface ExerciseResult {
  correct: boolean
  near?: boolean
  hintUsed?: boolean
  selfRated?: boolean
  /** Bài nói: điểm 0..1 và mức FSRS gợi ý theo điểm */
  speechScore?: number
  suggested?: Rating
  /** Làm dạng bài thay thế (vd. gõ câu khi không tiện nói): ghi theo dạng này, không phải dạng gốc */
  altKind?: ExerciseKind
  /** Bài thay thế: không tính là tiến bộ ở bậc của dạng gốc */
  holdLadder?: boolean
}

export { useKeys, DiffView, zhFont }

interface BaseProps {
  language: Language
  answered: boolean
  onAnswer: (r: ExerciseResult) => void
  say: (text: string, rate?: number) => void
  autoPlay: boolean
}


export function AudioButton({ onClick, label = 'Nghe', size = 'md' }: { onClick: () => void; label?: string; size?: 'md' | 'lg' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cx(
        'pressable inline-grid shrink-0 place-items-center rounded-full bg-sun-300 text-ink-950 [--press:2px] hover:bg-sun-200',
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
  const settings = useSettings()
  // Bài "nhìn hình chọn từ" không có chữ đề bài: emoji chính là đề nên luôn hiện.
  const showEmoji = !!prompt.emoji && (settings.showEmoji || prompt.main === undefined)
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      {/* Ảnh người học tự chọn luôn hiện; là đề chính (nhìn hình chọn từ) thì to hơn */}
      {prompt.image && <StoredImage image={prompt.image} className={prompt.main === undefined ? 'max-h-56 sm:max-h-64' : 'max-h-32 sm:max-h-40'} />}
      {showEmoji && <span className="text-6xl leading-none sm:text-7xl">{prompt.emoji}</span>}
      {prompt.main !== undefined &&
        (prompt.hidden && !answered ? (
          say && <AudioButton onClick={say} size="lg" label="Nghe lại" />
        ) : (
          lang === 'zh' && prompt.main.length <= 4 && !/\s/.test(prompt.main) ? (
            <HanziGrid text={prompt.main} className="text-6xl" plain />
          ) : lang !== 'zh' && prompt.main.length <= 22 && !prompt.main.includes(' ') ? (
            <CopybookWord className="text-5xl">{prompt.main}</CopybookWord>
          ) : (
            <p className={cx('font-medium text-balance', lang === 'zh' ? 'font-zh text-3xl' : prompt.main.length > 30 ? 'text-2xl' : 'font-display text-4xl tracking-tight')}>{prompt.main}</p>
          )
        ))}
      {prompt.cloze && (
        <p className={cx('text-2xl leading-relaxed', zhFont(lang))}>
          {prompt.cloze.before}
          <span
            className={cx(
              'mx-1 inline-block min-w-16 rounded-lg border-b-4 px-2',
              filled ? 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300' : 'border-brand-400',
            )}
          >
            {filled ?? ' '}
          </span>
          {prompt.cloze.after}
        </p>
      )}
      {prompt.sub && (!prompt.hidden || answered) && <p className="text-lg text-ink-500 dark:text-ink-400">{prompt.sub}</p>}
      {prompt.note && <p className="text-sm text-ink-500">💡 {prompt.note}</p>}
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
                'flex items-center gap-3 rounded-2xl border-[1.5px] px-4 py-3.5 text-left font-medium',
                state === 'idle' && 'pressable bg-white hover:bg-sun-100 dark:bg-ink-900 dark:hover:bg-ink-800',
                state === 'right' && 'animate-[pop_.3s_var(--ease-out-soft)] border-edge bg-jade-300 text-ink-950 dark:bg-jade-500/25 dark:text-jade-100',
                state === 'wrong' && 'border-edge bg-seal-200 text-ink-950 dark:bg-seal-500/25 dark:text-seal-100',
                state === 'dim' && 'border-ink-300 opacity-50 dark:border-ink-700',
              )}
            >
              <kbd className="hidden size-6 shrink-0 place-items-center rounded-md border-[1.5px] border-edge bg-ink-50 font-sans text-xs font-bold text-ink-700 sm:grid dark:bg-ink-800 dark:text-ink-200">{i + 1}</kbd>
              <span className="flex-1">
                <span className={cx('block text-lg', zhFont(o.lang))}>{o.label}</span>
                {o.sub && <span className="block text-sm text-ink-500">{o.sub}</span>}
              </span>
              {state === 'right' && <Check className="size-5" strokeWidth={3} />}
              {state === 'wrong' && <X className="size-5" strokeWidth={3} />}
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
          !answered ? 'border-ink-300 dark:border-ink-700' : correct ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10' : 'border-rose-500 bg-rose-50 dark:bg-rose-500/10',
        )}
        aria-label="Câu bạn đã xếp"
      >
        {built.length === 0 && <span className="text-ink-400">Bấm vào các mảnh bên dưới theo đúng thứ tự…</span>}
        {placed.map((i) => (
          <button
            key={i}
            disabled={answered}
            onClick={() => setPlaced((p) => p.filter((x) => x !== i))}
            className={cx('rounded-xl bg-white px-3 py-1.5 text-lg shadow-sm ring-1 ring-ink-200 dark:bg-ink-800 dark:ring-ink-700', zhFont(language))}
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
              className={cx('rounded-xl bg-brand-50 px-3 py-1.5 text-lg text-brand-800 transition hover:bg-brand-100 dark:bg-brand-500/15 dark:text-brand-200', zhFont(language))}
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
          <button onClick={() => say(spec.audio!, 0.6)} className="self-end text-sm text-brand-600 hover:underline">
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
        {hintText && <p className="text-center text-ink-500">💡 {hintText}</p>}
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

// ───────────────────────────── Nói (bậc 4) ─────────────────────────────

export function SpeakExercise(props: BaseProps & { spec: SpeakSelfSpec }) {
  const { spec, language, answered, onAnswer, say } = props
  const settings = useSettings()
  // Không tiện nói: chuyển sang gõ lại câu (vẫn luyện nhớ câu), không tính là đã nói được
  const [typing, setTyping] = useState(false)
  useEffect(() => setTyping(false), [spec])
  if (typing) {
    const typeSpec: TypeSpec = { kind: 'type-sentence', prompt: spec.prompt, expected: spec.answer, audio: spec.audio, autoplay: false }
    return (
      <div className="flex flex-col gap-3">
        <p className="rounded-xl bg-brand-50 px-3 py-2 text-center text-sm text-brand-900 dark:bg-brand-500/10 dark:text-brand-100">
          Gõ lại câu thay cho nói. Lượt này không tính là đã nói được; bài nói sẽ quay lại ở lần ôn sau.
        </p>
        <TypeExercise {...props} spec={typeSpec} onAnswer={(r) => onAnswer({ ...r, altKind: 'type-sentence', holdLadder: true })} />
      </div>
    )
  }
  return (
    <SpeechPractice
      key={spec.answer}
      language={language}
      expected={spec.answer}
      expectedPinyin={spec.answerPinyin}
      prompt={spec.prompt.main}
      sub={spec.prompt.sub}
      note={spec.prompt.note}
      threshold={settings.speakingThreshold}
      forceRetry={settings.forceRetry}
      say={say}
      keyboard={!answered}
      onDone={(r) =>
        r.unavailable
          ? setTyping(true)
          : onAnswer({
          correct: r.passed,
          hintUsed: r.hintUsed,
          selfRated: r.selfRated,
          speechScore: r.score,
          suggested: r.suggested,
        })
      }
    />
  )
}

// ───────────────────────────── Viết chữ Hán (bậc 3) ─────────────────────────────

export function WriteHanziExercise({ spec, answered, onAnswer, say }: BaseProps & { spec: WriteSpec }) {
  const [result, setResult] = useState<{ mistakes: number } | null>(null)
  const [practice, setPractice] = useState(false)
  useKeys(!answered, (e) => {
    if (e.key.toLowerCase() === 'r') say(spec.audio)
  })
  return (
    <div className="flex flex-col items-center gap-4">
      <PromptView prompt={spec.prompt} answered={answered} />
      <AudioButton onClick={() => say(spec.audio)} />
      {!answered ? (
        <WritingQuiz
          word={spec.word}
          onDone={(r) => {
            setResult({ mistakes: r.mistakes })
            // Sai trung bình ≤ 2 nét mỗi chữ vẫn tính là nhớ được
            onAnswer({ correct: r.mistakes <= r.chars * 2, near: r.mistakes > 0, hintUsed: r.hintsUsed })
          }}
        />
      ) : practice ? (
        <HandwritingPractice chars={spec.word} title="Luyện viết thêm" startWithGuide={false} onFinish={() => setPractice(false)} />
      ) : (
        <div className="flex flex-col items-center gap-2 text-center">
          <HanziGrid text={spec.word} className="text-6xl" />
          {result && <span className="block text-sm text-ink-500">Sai {result.mistakes} nét</span>}
          <Button variant="secondary" className="px-3 py-1.5 text-sm" onClick={() => setPractice(true)}>
            Luyện viết thêm
          </Button>
        </div>
      )}
    </div>
  )
}

// ───────────────────────────── Làm quen ─────────────────────────────

export function WordFace({ word, example, onSay }: { word: WordCard; example?: ExampleRef; onSay: (t: string) => void }) {
  const settings = useSettings()
  const zh = word.language === 'zh'
  const meaning = meaningOf(word)
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      {word.image && !word.isAbstract ? (
        <StoredImage image={word.image} className="max-h-48 sm:max-h-56" />
      ) : (
        settings.showEmoji && word.emoji && <span className="text-5xl leading-none sm:text-6xl">{word.emoji}</span>
      )}
      <div className="flex items-center gap-4">
        {zh ? <HanziGrid text={word.word} className="text-6xl" /> : <CopybookWord className="text-6xl">{word.word}</CopybookWord>}
        <AudioButton onClick={() => onSay(word.word)} />
      </div>
      <p className="text-lg text-ink-500">
        {zh ? (settings.showPinyin ? '' : word.pinyin) : word.ipa}
        {zh && <ViReading pinyin={word.pinyin} className="ml-2" />}
        {word.pos.length > 0 && <span className="ml-2 text-sm">({posLabel(word.pos, word.language)})</span>}
      </p>
      {zh && <HanVietLine word={word.word} hanViet={word.hanViet} radicals={word.radicals} />}
      {zh && <RadicalChips radicals={word.radicals} />}
      <p className="text-2xl font-medium text-balance">{meaning ?? <span className="text-ink-400">(chưa có nghĩa — xem câu ví dụ)</span>}</p>
      {!word.meaningVi && meaning && <Badge tone="slate">Nghĩa tiếng Anh</Badge>}
      {word.usageNote && <p className="max-w-lg rounded-2xl bg-sun-100 px-4 py-2 text-sm dark:bg-sun-500/10">💡 {word.usageNote}</p>}
      {/* Tiếng Trung: cụm từ ngắn dùng được ngay (你好, 很好…) — dễ hơn nhiều so với một câu dài */}
      {zh && !!word.collocations?.length && (
        <div className="w-full max-w-lg">
          <p className="mb-1.5 text-xs font-semibold tracking-[0.12em] text-ink-400 uppercase">Cụm từ hay dùng</p>
          <ul className="grid gap-1.5 sm:grid-cols-2">
            {word.collocations.slice(0, 4).map((c) => (
              <li key={c.text}>
                <button
                  type="button"
                  onClick={() => onSay(c.text)}
                  className="flex w-full items-center gap-2 rounded-xl bg-ink-50 px-3 py-1.5 text-left transition hover:bg-ink-100 dark:bg-ink-800/60 dark:hover:bg-ink-800"
                >
                  <Volume2 className="size-3.5 shrink-0 text-brand-500" aria-hidden />
                  <span className="flex flex-col">
                    <ChineseText text={c.text} ruby className="text-lg" />
                    <ViReading text={c.text} className="text-xs" />
                  </span>
                  <span className="min-w-0 flex-1 text-sm text-ink-600 dark:text-ink-300">{c.vi}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      {example && (
        <button
          onClick={() => onSay(example.text)}
          className="mt-2 w-full max-w-lg rounded-2xl border-l-4 border-brand-300 bg-ink-50 px-4 py-3 text-left transition hover:bg-ink-100 dark:border-brand-700 dark:bg-ink-800/60 dark:hover:bg-ink-800"
        >
          <p className="text-lg leading-relaxed">
            <Volume2 className="mr-2 inline size-4 align-[-0.1em] text-brand-500" />
            <InteractiveText text={example.text} language={word.language} tappable={false} />
          </p>
          {example.pinyin && !settings.showPinyin && <p className="text-sm text-ink-500">{example.pinyin}</p>}
          {zh && <ViReading pinyin={example.pinyin} className="block text-sm" />}
          <p className="text-ink-600 dark:text-ink-300">{example.vi}</p>
        </button>
      )}
      {example && zh && <WordGloss text={example.text} highlight={word.word} className="max-w-lg" />}
    </div>
  )
}

const REGISTER = { casual: 'Thân mật', neutral: 'Trung tính', formal: 'Trang trọng' } as const

export function SentenceFace({ sentence, onSay }: { sentence: SentenceCard; onSay: (t: string) => void }) {
  const settings = useSettings()
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <div className="flex items-center gap-3">
        <p className={cx('text-3xl text-balance', sentence.language === 'zh' ? 'font-zh-display leading-loose font-semibold' : 'font-display leading-snug font-medium')}>
          <InteractiveText text={sentence.text} language={sentence.language} keywords={sentence.keywords} tappable={false} />
        </p>
        <AudioButton onClick={() => onSay(sentence.text)} />
      </div>
      {sentence.pinyin && !settings.showPinyin && <p className="text-lg text-ink-500">{sentence.pinyin}</p>}
      {sentence.language === 'zh' && <ViReading pinyin={sentence.pinyin} className="block text-lg" />}
      <p className="text-xl">{sentence.translationVi}</p>
      {sentence.language === 'zh' && <WordGloss text={sentence.text} highlight={sentence.keywords[0]?.text} />}
      {sentence.usageNote && <p className="max-w-lg rounded-2xl bg-sun-100 px-4 py-2 text-sm dark:bg-sun-500/10">💡 {sentence.usageNote}</p>}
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
  canListen = true,
  trace = [],
  onTraced,
  onKnown,
}: BaseProps & {
  spec: IntroSpec
  card: StudyCard
  example?: ExampleRef
  canListen?: boolean
  /** Chữ Hán gặp lần đầu: tập tô trước khi sang phần kiểm tra */
  trace?: string[]
  onTraced?: (chars: string[]) => void
  /** Người học đã biết từ này: đánh dấu "đã biết", bỏ qua không học */
  onKnown?: () => void
}) {
  const [step, setStep] = useState<'guess' | 'study' | 'trace' | 'quiz'>(spec.guess ? 'guess' : 'study')
  /** Kết quả đoán nghĩa qua Hán Việt (null = chưa đoán / không có bước đoán) */
  const [guessed, setGuessed] = useState<boolean | null>(null)
  const audio = card.cardType === 'word' ? card.card.word : card.card.text
  useEffect(() => {
    setStep(spec.guess ? 'guess' : 'study')
    setGuessed(null)
    // Bước đoán: đọc to sẽ lộ âm, nhưng không lộ nghĩa nên vẫn phát được
    if (autoPlay) say(audio)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [card.card.id])
  useKeys(step === 'guess' && guessed !== null, (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault()
      setStep('study')
    }
  })
  const afterTrace = () => (spec.quiz ? setStep('quiz') : onAnswer({ correct: true }))
  const next = () => (step === 'study' && trace.length ? setStep('trace') : afterTrace())
  useKeys(step === 'study' && !answered, (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault()
      next()
    }
    if (e.key.toLowerCase() === 'r') say(audio)
  })

  if (step === 'trace') {
    return (
      <HandwritingPractice
        chars={trace.join('')}
        title={trace.length > 1 ? 'Tập viết chữ mới' : `Tập viết chữ ${trace[0]}`}
        onFinish={(rounds) => {
          if (rounds > 0) onTraced?.(trace)
          afterTrace()
        }}
      />
    )
  }
  if (step === 'quiz' && spec.quiz) {
    return (
      <div className="flex flex-col gap-3">
        <p className="text-center text-xs font-semibold tracking-[0.14em] text-brand-600 uppercase dark:text-brand-400">Kiểm tra nhanh</p>
        <ChoiceExercise spec={spec.quiz} language={language} answered={answered} onAnswer={onAnswer} say={say} autoPlay={false} />
      </div>
    )
  }
  if (step === 'guess' && spec.guess) {
    const hv = card.cardType === 'word' ? card.card.hanViet : undefined
    return (
      <div className="flex flex-col gap-4">
        <p className="text-center text-xs font-semibold tracking-[0.14em] text-amber-700 uppercase dark:text-amber-400">Đoán nghĩa qua Hán Việt</p>
        <ChoiceExercise spec={spec.guess} language={language} answered={guessed !== null} onAnswer={(r) => setGuessed(r.correct)} say={say} autoPlay={false} />
        {guessed !== null && (
          <StickyActions className="flex flex-col items-center gap-2 text-center">
            <p className="text-sm font-medium text-ink-700 dark:text-ink-200">
              {guessed ? `🎯 Đoán đúng! Âm Hán Việt «${hv}» đã gợi ra nghĩa.` : `Chưa đúng, nhưng giờ bạn có mẹo nhớ: «${hv}».`}
            </p>
            <Button onClick={() => setStep('study')} className="w-full px-8 sm:w-auto">
              Xem thẻ từ<span className="hidden sm:inline"> (Space)</span>
            </Button>
          </StickyActions>
        )}
      </div>
    )
  }
  return (
    <div className="flex flex-col gap-6">
      {card.cardType === 'word' ? <WordFace word={card.card} example={example} onSay={say} /> : <SentenceFace sentence={card.card} onSay={say} />}
      <StickyActions className="flex flex-col items-center gap-2">
        <p className="text-sm text-ink-500">{canListen ? 'Nghe và nói theo to một lần 🗣️' : 'Đọc to theo phiên âm một lần 🗣️'}</p>
        <Button onClick={next} className="w-full px-8 sm:w-auto">
          <Check className="size-4" /> {canListen ? 'Tôi đã nói theo' : 'Tôi đã đọc to'}<span className="hidden sm:inline"> (Space)</span>
        </Button>
        {onKnown && !answered && (
          <button type="button" onClick={onKnown} className="text-sm font-semibold text-ink-500 underline-offset-2 hover:text-brand-700 hover:underline dark:hover:text-brand-300">
            Tôi biết từ này rồi, bỏ qua
          </button>
        )}
      </StickyActions>
    </div>
  )
}

export function Kbd({ children }: { children: ReactNode }) {
  return <kbd className="rounded-md border border-ink-200 bg-white px-1.5 py-0.5 font-mono text-xs shadow-[0_1px_0_var(--color-ink-200)] dark:border-ink-700 dark:bg-ink-800 dark:shadow-none">{children}</kbd>
}
