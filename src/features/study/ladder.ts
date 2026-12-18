/**
 * Thang độ khó, gợi ý điểm FSRS và chọn dạng bài. Hàm thuần.
 *
 * Bậc 0 Làm quen → 1 Nhận diện → 2 Nhớ một phần → 3 Tái tạo → 4 Nói.
 * Bậc 0–2 đúng 1 lần là lên (để sớm tới bài tự gõ/tự viết, khi lịch ôn còn dày);
 * bậc 3 trở lên cần đúng 2 lần liên tiếp. "Quên" thì xuống 1 bậc.
 */
import type { CardType, LadderLevel, StudyState } from '@/db/types'

export type Rating = 1 | 2 | 3 | 4
export const RATING_LABEL: Record<Rating, string> = { 1: 'Quên', 2: 'Khó', 3: 'Được', 4: 'Dễ' }

export const LADDER_LABEL: Record<LadderLevel, string> = {
  0: 'Làm quen',
  1: 'Nhận diện',
  2: 'Nhớ một phần',
  3: 'Tái tạo',
  4: 'Nói',
}

export interface LadderResult {
  ladderLevel: LadderLevel
  correctStreak: number
  change: 'up' | 'down' | 'same'
}

/** Số lần đúng liên tiếp cần để lên bậc từ `level`. */
export function streakToLevelUp(level: LadderLevel): number {
  return level <= 2 ? 1 : 2
}

export function applyLadder(state: Pick<StudyState, 'ladderLevel' | 'correctStreak'>, rating: Rating): LadderResult {
  const level = state.ladderLevel
  if (rating === 1) {
    const next = Math.max(0, level - 1) as LadderLevel
    return { ladderLevel: next, correctStreak: 0, change: next < level ? 'down' : 'same' }
  }
  const streak = state.correctStreak + 1
  if (streak >= streakToLevelUp(level) && level < 4) return { ladderLevel: (level + 1) as LadderLevel, correctStreak: 0, change: 'up' }
  return { ladderLevel: level, correctStreak: streak, change: 'same' }
}

export type ExerciseKind =
  | 'intro'
  | 'choose-meaning'
  | 'listen-choose-meaning'
  | 'image-choose-word'
  | 'choose-word'
  | 'cloze'
  | 'reorder'
  | 'tone'
  | 'type-word'
  | 'dictation'
  | 'choose-translation'
  | 'listen-choose-translation'
  | 'type-sentence'
  | 'speak-self'
  | 'write-hanzi'

export const EXERCISE_LABEL: Record<ExerciseKind, string> = {
  intro: 'Làm quen',
  'choose-meaning': 'Chọn nghĩa',
  'listen-choose-meaning': 'Nghe và chọn nghĩa',
  'image-choose-word': 'Nhìn hình chọn từ',
  'choose-word': 'Chọn từ đúng',
  cloze: 'Điền vào chỗ trống',
  reorder: 'Sắp xếp câu',
  tone: 'Chọn đúng thanh điệu',
  'type-word': 'Gõ từ',
  dictation: 'Nghe và chép lại',
  'choose-translation': 'Chọn nghĩa của câu',
  'listen-choose-translation': 'Nghe và chọn nghĩa',
  'type-sentence': 'Gõ cả câu',
  'speak-self': 'Nói cả câu',
  'write-hanzi': 'Viết chữ Hán',
}

/** Những gì một thẻ có, quyết định dạng bài nào làm được. */
export interface CardCapabilities {
  cardType: CardType
  zh: boolean
  hasMeaning: boolean
  /** Có câu ví dụ chứa từ (thẻ từ) / câu đủ dài để sắp xếp */
  hasExample: boolean
  /** Có hình/emoji và không phải từ trừu tượng */
  hasImage: boolean
  /** Thẻ câu có từ khóa để làm cloze */
  hasKeyword: boolean
  /** Câu có bản dịch tiếng Việt */
  hasTranslation: boolean
  /** Từ tiếng Trung đủ ngắn để luyện viết (≤ 4 chữ Hán) */
  canWrite?: boolean
  /** Từ có chữ chưa từng tự viết → ở bậc tái tạo bắt buộc viết chữ Hán */
  mustWrite?: boolean
  /** Máy có giọng đọc ngôn ngữ này (false → bỏ các dạng bài chỉ nghe) */
  canListen?: boolean
}

/** Mặc định coi như nghe được; chỉ chặn khi biết chắc máy không có giọng. */
const listen = (c: CardCapabilities) => c.canListen !== false

const WORD_KINDS: Record<LadderLevel, [ExerciseKind, (c: CardCapabilities) => boolean][]> = {
  0: [['intro', () => true]],
  1: [
    ['choose-meaning', (c) => c.hasMeaning],
    ['listen-choose-meaning', (c) => c.hasMeaning && listen(c)],
    ['image-choose-word', (c) => c.hasImage],
  ],
  2: [
    ['cloze', (c) => c.hasExample],
    ['reorder', (c) => c.hasExample],
    ['tone', (c) => c.zh],
    ['choose-word', (c) => c.hasMeaning],
  ],
  3: [
    ['type-word', (c) => c.hasMeaning],
    ['dictation', (c) => c.hasExample && listen(c)],
    ['write-hanzi', (c) => !!c.canWrite && c.hasMeaning],
  ],
  4: [['speak-self', (c) => c.hasExample && c.hasTranslation]],
}

const SENTENCE_KINDS: Record<LadderLevel, [ExerciseKind, (c: CardCapabilities) => boolean][]> = {
  0: [['intro', () => true]],
  1: [
    ['choose-translation', (c) => c.hasTranslation],
    ['listen-choose-translation', (c) => c.hasTranslation && listen(c)],
  ],
  2: [
    ['reorder', (c) => c.hasExample],
    ['cloze', (c) => c.hasKeyword],
  ],
  3: [
    ['dictation', (c) => listen(c)],
    ['type-sentence', (c) => c.hasTranslation],
  ],
  4: [['speak-self', (c) => c.hasTranslation]],
}

/**
 * Dạng bài làm được ở bậc của thẻ. Nếu bậc hiện tại không có dạng nào phù hợp
 * (vd. từ chưa làm giàu, không có nghĩa), lùi dần xuống bậc thấp hơn rồi tiến lên bậc cao hơn.
 */
export function availableExercises(level: LadderLevel, caps: CardCapabilities): ExerciseKind[] {
  const table = caps.cardType === 'word' ? WORD_KINDS : SENTENCE_KINDS
  const order = [level, ...[3, 2, 1, 4].filter((l) => l !== level && l !== 0)] as LadderLevel[]
  for (const l of order) {
    const kinds = table[l].filter(([, ok]) => ok(caps)).map(([k]) => k)
    // Chữ mới chưa tự viết lần nào: bậc tái tạo luôn là bài viết, để chắc chắn mỗi chữ được viết ít nhất một lần
    if (l === 3 && caps.mustWrite && kinds.includes('write-hanzi')) return ['write-hanzi']
    if (kinds.length) return kinds
  }
  return ['intro']
}

/**
 * Ôn ngay (luyện tự do): mọi dạng bài làm được ở các bậc 1–4, không phụ thuộc bậc hiện tại —
 * vd. từ mới vẫn được gõ từ. Không có dạng nào thì làm quen.
 */
export function practiceExercises(caps: CardCapabilities): ExerciseKind[] {
  const table = caps.cardType === 'word' ? WORD_KINDS : SENTENCE_KINDS
  const kinds = ([1, 2, 3, 4] as LadderLevel[]).flatMap((l) => table[l].filter(([, ok]) => ok(caps)).map(([k]) => k))
  return kinds.length ? [...new Set(kinds)] : ['intro']
}

/**
 * Chọn dạng bài, tránh lặp một dạng quá 3 lần liên tiếp và ưu tiên dạng khác lần trước.
 * `recent` là các dạng bài vừa làm, mới nhất ở cuối.
 */
export function pickExercise(options: readonly ExerciseKind[], recent: readonly ExerciseKind[], rng: () => number = Math.random): ExerciseKind {
  const last3 = recent.slice(-3)
  const blocked = last3.length === 3 && last3.every((k) => k === last3[0]) ? last3[0] : undefined
  let pool = options.filter((k) => k !== blocked)
  if (pool.length === 0) pool = [...options]
  const fresh = pool.filter((k) => k !== recent[recent.length - 1])
  const from = fresh.length ? fresh : pool
  return from[Math.floor(rng() * from.length)]
}

export interface AnswerSignal {
  correct: boolean
  /** Đúng nhưng có lỗi nhỏ hoặc dùng gợi ý */
  near?: boolean
  hintUsed?: boolean
  ms: number
  kind: ExerciseKind
}

const FAST_MS: Partial<Record<ExerciseKind, number>> = {
  'choose-meaning': 2500,
  'listen-choose-meaning': 3000,
  'image-choose-word': 2500,
  'choose-word': 3000,
  'choose-translation': 3500,
  'listen-choose-translation': 4000,
  cloze: 4000,
  tone: 3000,
  'type-word': 5000,
}

/** Gợi ý mức FSRS từ kết quả bài làm (người dùng đổi được). */
export function suggestRating(s: AnswerSignal): Rating {
  if (!s.correct) return 1
  if (s.near || s.hintUsed) return 2
  const fast = FAST_MS[s.kind]
  return fast !== undefined && s.ms < fast ? 4 : 3
}
