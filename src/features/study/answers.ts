/**
 * Chấm câu trả lời gõ (và sau này là câu nói — giai đoạn 5). Hàm thuần.
 */
import type { Language } from '@/lib/data-schema'
import { isHan, normalizePinyin, pinyinToneless } from '@/lib/chinese'

const CONTRACTIONS: Record<string, string> = {
  "i'm": 'i am', "you're": 'you are', "we're": 'we are', "they're": 'they are', "he's": 'he is',
  "she's": 'she is', "it's": 'it is', "that's": 'that is', "there's": 'there is', "what's": 'what is',
  "where's": 'where is', "who's": 'who is', "how's": 'how is', "here's": 'here is', "let's": 'let us',
  "i've": 'i have', "you've": 'you have', "we've": 'we have', "they've": 'they have',
  "i'll": 'i will', "you'll": 'you will', "he'll": 'he will', "she'll": 'she will', "we'll": 'we will',
  "they'll": 'they will', "it'll": 'it will', "i'd": 'i would', "you'd": 'you would', "he'd": 'he would',
  "she'd": 'she would', "we'd": 'we would', "they'd": 'they would',
  "don't": 'do not', "doesn't": 'does not', "didn't": 'did not', "can't": 'can not', cannot: 'can not',
  "won't": 'will not', "wouldn't": 'would not', "shouldn't": 'should not', "couldn't": 'could not',
  "isn't": 'is not', "aren't": 'are not', "wasn't": 'was not', "weren't": 'were not',
  "haven't": 'have not', "hasn't": 'has not', "hadn't": 'had not', "mustn't": 'must not',
  wanna: 'want to', gonna: 'going to', gotta: 'got to', "y'all": 'you all', "'cause": 'because',
}

/** Chuẩn hóa tiếng Anh thành danh sách từ: chữ thường, bỏ dấu câu, mở rộng viết tắt. */
export function normalizeEnglishWords(text: string): string[] {
  const tokens = text
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/[^a-z0-9'\s-]/g, ' ')
    .replace(/-/g, ' ')
    .split(/\s+/)
    .map((t) => t.replace(/^'+|'+$/g, ''))
    .filter(Boolean)
  return tokens.flatMap((t) => (CONTRACTIONS[t] ?? t).split(' '))
}

/** Chuẩn hóa tiếng Trung thành từng chữ (bỏ dấu câu, khoảng trắng). */
export function normalizeChineseChars(text: string): string[] {
  return [...text].filter((c) => isHan(c) || /[0-9a-z]/i.test(c)).map((c) => c.toLowerCase())
}

/** Khoảng cách Levenshtein theo ký tự. */
export function levenshtein(a: string, b: string): number {
  if (a === b) return 0
  const prev = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    let diag = prev[0]
    prev[0] = i
    for (let j = 1; j <= b.length; j++) {
      const tmp = prev[j]
      prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, diag + (a[i - 1] === b[j - 1] ? 0 : 1))
      diag = tmp
    }
  }
  return prev[b.length]
}

/** Lỗi rất nhỏ chấp nhận được: từ ≥ 5 chữ cái sai 1 ký tự. */
export function isNearMiss(expected: string, given: string): boolean {
  return expected.length >= 5 && levenshtein(expected, given) === 1
}

export type AlignOp =
  | { type: 'match'; expected: string; actual: string; near?: boolean }
  | { type: 'sub'; expected: string; actual: string }
  | { type: 'missing'; expected: string }
  | { type: 'extra'; actual: string }

/** Căn chỉnh hai dãy token (Levenshtein theo token), trả về chuỗi thao tác theo thứ tự câu đúng. */
export function alignTokens(
  expected: readonly string[],
  actual: readonly string[],
  equals: (e: string, a: string) => 'exact' | 'near' | false = (e, a) => (e === a ? 'exact' : false),
): AlignOp[] {
  const n = expected.length
  const m = actual.length
  // Chi phí: thiếu/thừa = 2, thay = 3 → khi hòa, ưu tiên cách căn có nhiều từ khớp hơn
  const GAP = 2
  const SUB = 3
  const dp = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0))
  for (let i = 0; i <= n; i++) dp[i][0] = i * GAP
  for (let j = 0; j <= m; j++) dp[0][j] = j * GAP
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      const cost = equals(expected[i - 1], actual[j - 1]) ? 0 : SUB
      dp[i][j] = Math.min(dp[i - 1][j] + GAP, dp[i][j - 1] + GAP, dp[i - 1][j - 1] + cost)
    }
  }
  const ops: AlignOp[] = []
  let i = n
  let j = m
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0) {
      const eq = equals(expected[i - 1], actual[j - 1])
      if (dp[i][j] === dp[i - 1][j - 1] + (eq ? 0 : SUB)) {
        ops.push(
          eq
            ? { type: 'match', expected: expected[i - 1], actual: actual[j - 1], ...(eq === 'near' ? { near: true } : {}) }
            : { type: 'sub', expected: expected[i - 1], actual: actual[j - 1] },
        )
        i--
        j--
        continue
      }
    }
    if (i > 0 && dp[i][j] === dp[i - 1][j] + GAP) {
      ops.push({ type: 'missing', expected: expected[--i] })
    } else {
      ops.push({ type: 'extra', actual: actual[--j] })
    }
  }
  return ops.reverse()
}

/** Điểm 0..1 = số khớp / (số token đúng + số token thừa). */
export function alignmentScore(ops: readonly AlignOp[]): number {
  const expected = ops.filter((o) => o.type !== 'extra').length
  const extra = ops.filter((o) => o.type === 'extra').length
  const matches = ops.filter((o) => o.type === 'match').length
  const total = expected + extra
  return total === 0 ? 1 : matches / total
}

/**
 * Người học hay gõ pinyin liền nhau ("zhoumo", "nizhege"). Tách mỗi cụm thành các âm tiết
 * theo đúng âm tiết của câu đúng khi cụm bắt đầu bằng chúng; phần không khớp giữ nguyên.
 */
export function splitJoinedPinyin(chunks: readonly string[], expected: readonly string[]): string[] {
  const out: string[] = []
  let k = 0
  for (const chunk of chunks) {
    // Tìm âm tiết đúng gần nhất mà cụm này bắt đầu bằng (cho phép lệch vài âm do gõ thiếu/thừa)
    let rest = chunk
    while (rest) {
      let at = -1
      for (let j = k; j < Math.min(expected.length, k + 3); j++) {
        if (expected[j] && rest.startsWith(expected[j])) {
          at = j
          break
        }
      }
      if (at < 0) {
        out.push(rest)
        k++
        break
      }
      out.push(expected[at])
      rest = rest.slice(expected[at].length)
      k = at + 1
    }
  }
  return out
}

export interface SentenceCheck {
  score: number
  ops: AlignOp[]
}

/** So một câu gõ với câu đúng. Tiếng Trung: so theo chữ, chấp nhận gõ pinyin không dấu cả câu. */
export function checkSentence(
  language: Language,
  expected: string,
  given: string,
  toPinyinToneless?: (text: string) => string,
): SentenceCheck {
  if (language === 'en') {
    const ops = alignTokens(normalizeEnglishWords(expected), normalizeEnglishWords(given), (e, a) =>
      e === a ? 'exact' : isNearMiss(e, a) ? 'near' : false,
    )
    return { score: alignmentScore(ops), ops }
  }
  // Người dùng gõ pinyin (không có chữ Hán) → so pinyin không dấu toàn câu
  if (toPinyinToneless && !/\p{Script=Han}/u.test(given) && /[a-z]/i.test(given)) {
    const exp = toPinyinToneless(expected).split(/\s+/).map(pinyinToneless).filter(Boolean)
    const got = splitJoinedPinyin(given.split(/\s+/).map(pinyinToneless).filter(Boolean), exp)
    const joinedEqual = exp.join('') === got.join('')
    if (joinedEqual) return { score: 1, ops: exp.map((e) => ({ type: 'match' as const, expected: e, actual: e })) }
    const ops = alignTokens(exp, got)
    return { score: alignmentScore(ops), ops }
  }
  const ops = alignTokens(normalizeChineseChars(expected), normalizeChineseChars(given))
  return { score: alignmentScore(ops), ops }
}

export interface WordTarget {
  word: string
  pinyin?: string
  variants?: string[]
}

/**
 * Chấm gõ một từ. Tiếng Trung chấp nhận chữ Hán, pinyin có dấu, hoặc pinyin không dấu.
 * near = đúng nhưng sai một lỗi chính tả nhỏ (gợi ý chấm "Khó").
 */
export function checkWord(language: Language, target: WordTarget, given: string): { correct: boolean; near: boolean } {
  const g = given.trim().toLowerCase().replace(/[.!?。！？]$/, '')
  if (!g) return { correct: false, near: false }
  if (language === 'zh') {
    if (g === target.word) return { correct: true, near: false }
    if (target.pinyin) {
      if (normalizePinyin(g) === normalizePinyin(target.pinyin)) return { correct: true, near: false }
      if (pinyinToneless(g) === pinyinToneless(target.pinyin)) return { correct: true, near: false }
    }
    return { correct: false, near: false }
  }
  const accepted = [target.word, ...(target.variants ?? [])].map((w) => w.toLowerCase())
  if (accepted.includes(g)) return { correct: true, near: false }
  if (accepted.some((w) => isNearMiss(w, g))) return { correct: true, near: true }
  return { correct: false, near: false }
}
