/**
 * Dựng đề bài cho từng dạng bài từ thẻ + kho từ/câu (để lấy đáp án nhiễu). Hàm thuần.
 */
import type { Language } from '@/lib/data-schema'
import type { ImageRef, SentenceCard, WordCard } from '@/db/types'
import { findKeywordSpan } from '@/lib/keywords'
import { segmentChinese, toneVariants } from '@/lib/chinese'
import { chooseDistractors, shuffle } from './distractors'
import type { CardCapabilities, ExerciseKind } from './ladder'
import type { WordTarget } from './answers'

export interface Prompt {
  /** Nội dung chính (từ, câu, nghĩa…) */
  main?: string
  /** Ngôn ngữ của `main` (để chọn font, phát âm) — undefined = tiếng Việt */
  mainLang?: Language
  sub?: string
  emoji?: string
  /** Ảnh người học tự chọn cho từ (lưu offline) — ưu tiên hơn emoji */
  image?: ImageRef
  /** Câu có chỗ trống */
  cloze?: { before: string; after: string }
  note?: string
  /** Ẩn `main` cho tới khi trả lời (bài nghe) */
  hidden?: boolean
}

export interface ChoiceOption {
  label: string
  sub?: string
  lang?: Language
}

export interface ChoiceSpec {
  kind: Extract<
    ExerciseKind,
    'choose-meaning' | 'listen-choose-meaning' | 'image-choose-word' | 'choose-word' | 'cloze' | 'tone' | 'choose-translation' | 'listen-choose-translation'
  >
  prompt: Prompt
  options: ChoiceOption[]
  answer: number
  audio?: string
  autoplay: boolean
  /** Hiện sau khi trả lời */
  reveal?: string
}

export interface ReorderSpec {
  kind: 'reorder'
  prompt: Prompt
  tokens: string[]
  answer: string[]
  joiner: string
  tail: string
  audio: string
}

export interface TypeSpec {
  kind: 'type-word' | 'dictation' | 'type-sentence'
  prompt: Prompt
  expected: string
  target?: WordTarget
  audio?: string
  autoplay: boolean
  reveal?: string
}

export interface SpeakSelfSpec {
  kind: 'speak-self'
  prompt: Prompt
  answer: string
  answerPinyin?: string
  audio: string
}

export interface WriteSpec {
  kind: 'write-hanzi'
  prompt: Prompt
  word: string
  audio: string
}

export interface IntroSpec {
  kind: 'intro'
  quiz: ChoiceSpec | null
  /** Từ tiếng Trung có âm Hán Việt trùng nghĩa tiếng Việt: cho đoán nghĩa trước khi xem thẻ */
  guess: ChoiceSpec | null
}

/**
 * Âm Hán Việt tự nói lên nghĩa: là một từ nằm nguyên trong nghĩa tiếng Việt
 * (经济 kinh tế → "kinh tế"). Âm một tiếng phải đứng đầu nghĩa (减 giảm → "giảm; bớt"),
 * để không bắt đoán những chữ chỉ trùng tình cờ (散 tán → "… giải tán").
 */
export function hanVietGuessable(w: WordCard): boolean {
  const hv = w.hanViet?.trim().toLowerCase()
  const m = w.meaningVi?.toLowerCase()
  if (w.language !== 'zh' || !hv || !m) return false
  if (!hv.includes(' ')) return new RegExp(`^${escapeRe(hv)}(?![\\p{L}])`, 'u').test(m)
  return new RegExp(`(?<![\\p{L}])${escapeRe(hv)}(?![\\p{L}])`, 'u').test(m)
}

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

export type ExerciseSpec = IntroSpec | ChoiceSpec | ReorderSpec | TypeSpec | SpeakSelfSpec | WriteSpec

export interface ExampleRef {
  text: string
  vi: string
  pinyin?: string
}

export interface SpecContext {
  rng: () => number
  /** Thẻ từ cùng ngôn ngữ (đáp án nhiễu) */
  wordPool: readonly WordCard[]
  /** Thẻ câu cùng ngôn ngữ (đáp án nhiễu cho nghĩa của câu) */
  sentencePool: readonly SentenceCard[]
  /** Câu ví dụ dùng để luyện một từ */
  exampleFor: (word: WordCard) => ExampleRef | undefined
  /** Máy có giọng đọc ngôn ngữ của thẻ (false → không ra bài chỉ nghe) */
  canListen?: boolean
  /** Người học bật emoji minh họa (tắt → emoji không dùng làm đề bài) */
  showEmoji?: boolean
  /** Luyện viết tay cho từ này: tắt, tùy chọn, hay bắt buộc (còn chữ chưa tự viết lần nào) */
  writing?: (w: WordCard) => 'off' | 'optional' | 'required'
  /** Người học bật hiện Hán Việt → từ mới đoán được nghĩa qua Hán Việt thì cho đoán trước */
  hanViet?: boolean
}

export type StudyCard = { cardType: 'word'; card: WordCard } | { cardType: 'sentence'; card: SentenceCard }

export function meaningOf(w: Pick<WordCard, 'meaningVi' | 'meaningEn'>): string | undefined {
  if (w.meaningVi?.trim()) return w.meaningVi
  return w.meaningEn.length ? w.meaningEn.slice(0, 2).join('; ') : undefined
}

/** Nghĩa của x chỉ dùng làm đáp án nhiễu khi cùng ngôn ngữ (Việt/Anh) với nghĩa của w. */
const sameLangMeaning = (w: WordCard) => (x: WordCard) => (!!x.meaningVi?.trim() === !!w.meaningVi?.trim() ? meaningOf(x) : undefined)

const isEnglishTranslation = (t: string) => t.startsWith('🇬🇧')

function wordSub(w: WordCard): string | undefined {
  return w.language === 'zh' ? w.pinyin : w.ipa
}

/** Tách câu thành mảnh để sắp xếp. tail = dấu câu cuối (hiển thị cố định). */
export function reorderTokens(language: Language, text: string): { tokens: string[]; tail: string; joiner: string } {
  const tail = text.match(/[.!?…。！？~～]+$/u)?.[0] ?? ''
  const body = text.slice(0, text.length - tail.length).trim()
  if (language === 'en') return { tokens: body.split(/\s+/).filter(Boolean), tail, joiner: ' ' }
  let tokens = segmentChinese(body)
  if (tokens.length < 3) tokens = [...body].filter((c) => /\p{Script=Han}/u.test(c))
  return { tokens, tail, joiner: '' }
}

function exampleSpan(w: WordCard, ex: ExampleRef) {
  for (const form of [w.word, ...(w.variants ?? [])]) {
    const span = findKeywordSpan(ex.text, form, w.language)
    if (span) return span
  }
  return null
}

export function capabilities(sc: StudyCard, ctx: SpecContext): CardCapabilities {
  if (sc.cardType === 'word') {
    const w = sc.card
    const ex = ctx.exampleFor(w)
    return {
      cardType: 'word',
      zh: w.language === 'zh' && !!w.pinyin,
      hasMeaning: !!meaningOf(w),
      hasExample: !!ex && !!exampleSpan(w, ex) && reorderTokens(w.language, ex.text).tokens.length >= 3,
      // Emoji tự gán đôi khi lạc nghĩa: chỉ dùng làm đề khi người học bật emoji
      hasImage: !!(w.image || (w.emoji && ctx.showEmoji !== false)) && !w.isAbstract,
      hasKeyword: false,
      hasTranslation: !!ex?.vi,
      canWrite: w.language === 'zh' && [...w.word].filter((c) => /\p{Script=Han}/u.test(c)).length <= 4 && ctx.writing?.(w) !== 'off',
      mustWrite: ctx.writing?.(w) === 'required',
      canListen: ctx.canListen,
    }
  }
  const s = sc.card
  return {
    cardType: 'sentence',
    zh: s.language === 'zh',
    hasMeaning: true,
    hasExample: reorderTokens(s.language, s.text).tokens.length >= 3,
    hasImage: false,
    hasKeyword: s.keywords.length > 0,
    hasTranslation: !!s.translationVi.trim(),
    canListen: ctx.canListen,
  }
}

function choice(
  kind: ChoiceSpec['kind'],
  prompt: Prompt,
  correct: ChoiceOption,
  wrong: ChoiceOption[],
  rng: () => number,
  extra: Partial<ChoiceSpec> = {},
): ChoiceSpec {
  const options = shuffle([correct, ...wrong], rng)
  return { kind, prompt, options, answer: options.indexOf(correct), autoplay: false, ...extra }
}

function wordDistractors(w: WordCard, ctx: SpecContext, key: (x: WordCard) => string | undefined) {
  return chooseDistractors(w, ctx.wordPool, 3, key, ctx.rng)
}

/** Hình gợi nhớ kèm nghĩa (bài đọc nghĩa → chọn/gõ từ): ảnh đã chọn, không có thì emoji. */
function visual(w: WordCard): Pick<Prompt, 'image' | 'emoji'> {
  if (w.isAbstract) return {}
  return w.image ? { image: w.image } : { emoji: w.emoji }
}

function buildWordSpec(w: WordCard, kind: ExerciseKind, ctx: SpecContext): ExerciseSpec {
  const lang = w.language
  const meaning = meaningOf(w)
  const ex = ctx.exampleFor(w)
  const wordOpt = (x: WordCard): ChoiceOption => ({ label: x.word, sub: x.language === 'zh' ? x.pinyin : undefined, lang })

  switch (kind) {
    case 'intro': {
      const caps = capabilities({ cardType: 'word', card: w }, ctx)
      if (ctx.hanViet && caps.hasMeaning && hanVietGuessable(w)) {
        const g = buildWordSpec(w, 'choose-meaning', ctx) as ChoiceSpec
        // Bỏ phần nghĩa lặp lại nguyên âm Hán Việt (quốc gia → "đất nước; nhà nước") để phải suy ra, không chỉ dò chữ
        const hv = w.hanViet!.trim().toLowerCase()
        const rest = g.options[g.answer].label.split(/;\s*/).filter((m) => !m.toLowerCase().includes(hv))
        const options = rest.length ? g.options.map((o, i) => (i === g.answer ? { ...o, label: rest.join('; ') } : o)) : g.options
        // Đã tự đoán ra nghĩa thì không hỏi lại ngay sau khi xem thẻ
        return { kind: 'intro', quiz: null, guess: { ...g, options, autoplay: false, prompt: { ...g.prompt, note: `Hán Việt: ${w.hanViet} — đoán thử nghĩa?` } } }
      }
      const quizKind = caps.hasMeaning ? 'choose-meaning' : caps.hasExample ? 'cloze' : null
      return { kind: 'intro', quiz: quizKind ? (buildWordSpec(w, quizKind, ctx) as ChoiceSpec) : null, guess: null }
    }
    case 'choose-meaning':
    case 'listen-choose-meaning': {
      const listen = kind === 'listen-choose-meaning'
      return choice(
        kind,
        { main: w.word, mainLang: lang, sub: wordSub(w), hidden: listen },
        { label: meaning! },
        wordDistractors(w, ctx, sameLangMeaning(w)).map((d) => ({ label: meaningOf(d)! })),
        ctx.rng,
        { audio: w.word, autoplay: true },
      )
    }
    case 'image-choose-word':
      return choice(
        kind,
        { image: w.image, emoji: w.image ? undefined : w.emoji, sub: 'Từ nào khớp với hình này?' },
        wordOpt(w),
        wordDistractors(w, ctx, (x) => x.word).map(wordOpt),
        ctx.rng,
        { audio: w.word, reveal: meaning },
      )
    case 'choose-word':
      return choice(
        kind,
        { main: meaning, ...visual(w) },
        wordOpt(w),
        wordDistractors(w, ctx, (x) => x.word).map(wordOpt),
        ctx.rng,
        { audio: w.word },
      )
    case 'cloze': {
      const span = exampleSpan(w, ex!)!
      const form = ex!.text.slice(span.start, span.end)
      return choice(
        kind,
        { cloze: { before: ex!.text.slice(0, span.start), after: ex!.text.slice(span.end) }, mainLang: lang, sub: ex!.vi },
        { label: form, lang },
        wordDistractors(w, ctx, (x) => x.word).map((d) => ({ label: lang === 'en' && /^[A-Z]/.test(form) ? cap(d.word) : d.word, lang })),
        ctx.rng,
        { audio: ex!.text },
      )
    }
    case 'tone': {
      const variants = toneVariants(w.pinyin!, 3, ctx.rng)
      return choice(kind, { main: w.word, mainLang: 'zh', sub: meaning }, { label: w.pinyin! }, variants.map((v) => ({ label: v })), ctx.rng, {
        audio: w.word,
      })
    }
    case 'reorder': {
      const { tokens, tail, joiner } = reorderTokens(lang, ex!.text)
      return { kind, prompt: { sub: ex!.vi }, tokens: shuffleDifferent(tokens, ctx.rng), answer: tokens, tail, joiner, audio: ex!.text }
    }
    case 'type-word':
      return {
        kind,
        prompt: { main: meaning, ...visual(w), note: lang === 'zh' ? 'Gõ chữ Hán hoặc pinyin (không cần dấu)' : undefined },
        expected: w.word,
        target: { word: w.word, pinyin: w.pinyin, variants: w.variants },
        audio: w.word,
        autoplay: false,
        reveal: wordSub(w),
      }
    case 'dictation':
      return { kind, prompt: { sub: 'Nghe và gõ lại cả câu' }, expected: ex!.text, audio: ex!.text, autoplay: true, reveal: ex!.vi }
    case 'write-hanzi':
      return { kind, prompt: { main: meaning, sub: w.pinyin, ...visual(w) }, word: w.word, audio: w.word }
    case 'speak-self':
      return {
        kind,
        prompt: { main: ex!.vi, sub: `Nói câu này bằng ${lang === 'en' ? 'tiếng Anh' : 'tiếng Trung'}, có dùng từ “${w.word}”` },
        answer: ex!.text,
        answerPinyin: ex!.pinyin,
        audio: ex!.text,
      }
    default:
      throw new Error(`Dạng bài ${kind} không dùng cho thẻ từ`)
  }
}

function buildSentenceSpec(s: SentenceCard, kind: ExerciseKind, ctx: SpecContext): ExerciseSpec {
  const lang = s.language
  switch (kind) {
    case 'intro':
      return { kind: 'intro', quiz: buildSentenceSpec(s, 'choose-translation', ctx) as ChoiceSpec, guess: null }
    case 'choose-translation':
    case 'listen-choose-translation': {
      const listen = kind === 'listen-choose-translation'
      const pool = ctx.sentencePool.map((x) => ({ ...x, pos: [] as string[], topic: x.situation }))
      const en = isEnglishTranslation(s.translationVi)
      const wrong = chooseDistractors(
        { ...s, pos: [], topic: s.situation },
        pool,
        3,
        (x) => (isEnglishTranslation(x.translationVi) === en ? x.translationVi : undefined),
        ctx.rng,
      )
      return choice(
        kind,
        { main: s.text, mainLang: lang, sub: s.pinyin, hidden: listen },
        { label: s.translationVi },
        wrong.map((x) => ({ label: x.translationVi })),
        ctx.rng,
        { audio: s.text, autoplay: true },
      )
    }
    case 'cloze': {
      const kw = s.keywords[Math.floor(ctx.rng() * s.keywords.length)]
      const linked = ctx.wordPool.find((w) => w.id === kw.wordId)
      const target = { id: kw.wordId ?? `kw:${kw.text}`, level: linked?.level ?? s.level, pos: linked?.pos ?? [], word: kw.text }
      const pool = ctx.wordPool.map((w) => ({ id: w.id, level: w.level, pos: w.pos, word: w.word }))
      const wrong = chooseDistractors(target, pool, 3, (x) => x.word, ctx.rng)
      return choice(
        kind,
        { cloze: { before: s.text.slice(0, kw.start), after: s.text.slice(kw.end) }, mainLang: lang, sub: s.translationVi },
        { label: kw.text, lang },
        wrong.map((x) => ({ label: x.word, lang })),
        ctx.rng,
        { audio: s.text },
      )
    }
    case 'reorder': {
      const { tokens, tail, joiner } = reorderTokens(lang, s.text)
      return { kind, prompt: { sub: s.translationVi }, tokens: shuffleDifferent(tokens, ctx.rng), answer: tokens, tail, joiner, audio: s.text }
    }
    case 'dictation':
      return { kind, prompt: { sub: 'Nghe và gõ lại cả câu' }, expected: s.text, audio: s.text, autoplay: true, reveal: s.translationVi }
    case 'type-sentence':
      return {
        kind,
        prompt: { main: s.translationVi, note: s.usageNote ?? (lang === 'zh' ? 'Gõ chữ Hán hoặc pinyin không dấu' : undefined) },
        expected: s.text,
        audio: s.text,
        autoplay: false,
        reveal: s.pinyin,
      }
    case 'speak-self':
      return {
        kind,
        prompt: { main: s.translationVi, sub: `Nói câu này bằng ${lang === 'en' ? 'tiếng Anh' : 'tiếng Trung'}`, note: s.usageNote },
        answer: s.text,
        answerPinyin: s.pinyin,
        audio: s.text,
      }
    default:
      throw new Error(`Dạng bài ${kind} không dùng cho thẻ câu`)
  }
}

export function buildSpec(sc: StudyCard, kind: ExerciseKind, ctx: SpecContext): ExerciseSpec {
  return sc.cardType === 'word' ? buildWordSpec(sc.card, kind, ctx) : buildSentenceSpec(sc.card, kind, ctx)
}

function cap(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1)
}

/** Xáo trộn, đảm bảo khác thứ tự gốc (nếu có thể). */
function shuffleDifferent<T>(items: readonly T[], rng: () => number): T[] {
  for (let i = 0; i < 5; i++) {
    const s = shuffle(items, rng)
    if (s.some((x, j) => x !== items[j])) return s
  }
  return [...items].reverse()
}
