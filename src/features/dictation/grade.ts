/**
 * Chấm một câu chép chính tả. Hàm thuần.
 * Khác chấm câu trong phiên học: trả kết quả theo từng chữ/từ của câu gốc để tô màu ngay trên câu,
 * tiếng Trung kèm pinyin từng chữ.
 */
import type { Language } from '@/lib/data-schema'
import { isHan, pinyinToneless } from '@/lib/chinese'
import { alignTokens, isNearMiss, normalizeChineseChars, normalizeEnglishWords, splitJoinedPinyin } from '@/features/study/answers'

export type TokenStatus = 'ok' | 'near' | 'wrong' | 'missing'

export interface GradedToken {
  /** Chữ Hán hoặc từ tiếng Anh như trong câu gốc (giữ dấu câu đi kèm) */
  text: string
  /** Pinyin có dấu của chữ Hán */
  reading?: string
  /** Dấu câu, không chấm */
  punct?: boolean
  status?: TokenStatus
}

export interface LineGrade {
  /** 0..1 */
  score: number
  tokens: GradedToken[]
  /** Những gì người học gõ thừa */
  extra: string[]
  /** Chấm theo gì: để giải thích cho người học */
  mode: 'hanzi' | 'pinyin' | 'words'
}

const NUMBERS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty']

/** Anh-Anh và Anh-Mỹ coi như nhau: colour/color, centre/center, organise/organize. Áp cho cả hai phía. */
function canonicalEnglish(word: string): string {
  const w = /^\d+$/.test(word) && NUMBERS[+word] ? NUMBERS[+word] : word
  // Chỉ từ dài (colour, favour, neighbour…) để "four"/"for", "your" không bị gộp
  if (w.length < 6) return w
  return w
    .replace(/our(s?)$/, 'or$1')
    .replace(/([^aeiou])tre(s?)$/, '$1ter$2')
    .replace(/is(e|es|ed|ing|ation|ations)$/, 'iz$1')
    .replace(/yse(s|d)?$/, 'yze$1')
}

const englishParts = (word: string) => normalizeEnglishWords(word).map(canonicalEnglish)

export function gradeEnglish(expected: string, given: string): LineGrade {
  const words = expected.split(/\s+/).filter(Boolean)
  const owner: number[] = []
  const exp: string[] = []
  words.forEach((w, i) => englishParts(w).forEach((p) => (exp.push(p), owner.push(i))))
  const got = given.split(/\s+/).filter(Boolean).flatMap(englishParts)
  const ops = alignTokens(exp, got, (e, a) => (e === a ? 'exact' : isNearMiss(e, a) ? 'near' : false))

  const status: TokenStatus[] = words.map(() => 'ok')
  const worse = (a: TokenStatus, b: TokenStatus): TokenStatus => {
    const rank: Record<TokenStatus, number> = { ok: 0, near: 1, wrong: 2, missing: 3 }
    return rank[b] > rank[a] ? b : a
  }
  const extra: string[] = []
  let i = 0
  let matched = 0
  for (const op of ops) {
    if (op.type === 'extra') {
      extra.push(op.actual)
      continue
    }
    const s: TokenStatus = op.type === 'match' ? (op.near ? 'near' : 'ok') : op.type === 'sub' ? 'wrong' : 'missing'
    if (op.type === 'match') matched++
    status[owner[i]] = worse(status[owner[i]], s)
    i++
  }
  const total = exp.length + extra.length
  return {
    score: total ? matched / total : 1,
    tokens: words.map((w, k) => (englishParts(w).length ? { text: w, status: status[k] } : { text: w, punct: true })),
    extra,
    mode: 'words',
  }
}

/** Chữ Hán của câu kèm pinyin từng chữ (pinyin viết sẵn trong dữ liệu, mỗi chữ một âm tiết). */
export function hanziWithReadings(text: string, pinyin = ''): GradedToken[] {
  const syl = pinyin.split(/\s+/).filter(Boolean)
  let k = 0
  return [...text].map((c) => (isHan(c) ? { text: c, reading: syl[k++] } : { text: c, punct: true }))
}

export function gradeChinese(expected: string, pinyin: string | undefined, given: string): LineGrade {
  const tokens = hanziWithReadings(expected, pinyin)
  const han = tokens.filter((t) => !t.punct)
  const byPinyin = !/\p{Script=Han}/u.test(given) && /[a-z]/i.test(given) && han.every((t) => t.reading)
  let ops
  if (byPinyin) {
    const exp = han.map((t) => pinyinToneless(t.reading!))
    const got = splitJoinedPinyin(given.split(/\s+/).map(pinyinToneless).filter(Boolean), exp)
    ops = alignTokens(exp, got)
  } else {
    ops = alignTokens(
      han.map((t) => t.text),
      normalizeChineseChars(given).filter(isHan),
    )
  }
  const extra: string[] = []
  let i = 0
  let matched = 0
  for (const op of ops) {
    if (op.type === 'extra') {
      extra.push(op.actual)
      continue
    }
    han[i].status = op.type === 'match' ? 'ok' : op.type === 'sub' ? 'wrong' : 'missing'
    if (op.type === 'match') matched++
    i++
  }
  const total = han.length + extra.length
  return { score: total ? matched / total : 1, tokens, extra, mode: byPinyin ? 'pinyin' : 'hanzi' }
}

export function gradeLine(language: Language, expected: string, pinyin: string | undefined, given: string): LineGrade {
  return language === 'zh' ? gradeChinese(expected, pinyin, given) : gradeEnglish(expected, given)
}

/** Pinyin của riêng phần bị che (để chấm chế độ điền từ bằng pinyin). */
export function blankReading(text: string, pinyin: string | undefined, blank: string): string | undefined {
  if (!pinyin) return undefined
  const start = text.indexOf(blank)
  if (start < 0) return undefined
  const before = [...text.slice(0, start)].filter(isHan).length
  const count = [...blank].filter(isHan).length
  return pinyin.split(/\s+/).slice(before, before + count).join(' ')
}

export const MODE_NOTE: Record<LineGrade['mode'], string> = {
  hanzi: 'Em gõ chữ Hán nên app chấm theo chữ Hán.',
  pinyin: 'Em gõ pinyin nên app chấm theo âm, chưa tính thanh điệu.',
  words: 'Không tính hoa/thường và dấu câu. Viết tắt, số và kiểu Anh-Anh/Anh-Mỹ đều được.',
}
