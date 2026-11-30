/**
 * Câu "đọc hiểu được" với vốn từ hiện có (nguyên tắc i+1): ngoài từ đang học,
 * mọi từ khác trong câu người học đều đã học hoặc đã biết. Hàm thuần.
 *
 * Chỉ áp dụng cho tiếng Trung: người mới bắt đầu không đoán được chữ lạ,
 * còn tiếng Anh A2+ thì người học đã biết đủ từ cơ bản.
 */
import type { Language } from '@/db/types'
import { segmentChinese } from '@/lib/chinese'

const HAN = /\p{Script=Han}/u

/**
 * Tách một token thành các từ đã biết theo kiểu khớp dài nhất (Intl.Segmenter hay gộp
 * 我的, 中国人…). Trả về true nếu tách hết được bằng từ đã biết.
 */
function coveredByKnown(token: string, known: ReadonlySet<string>): boolean {
  const chars = [...token]
  let i = 0
  outer: while (i < chars.length) {
    if (!HAN.test(chars[i])) {
      i++
      continue
    }
    for (let len = Math.min(4, chars.length - i); len >= 1; len--) {
      if (known.has(chars.slice(i, i + len).join(''))) {
        i += len
        continue outer
      }
    }
    return false
  }
  return true
}

/** Các từ trong câu người học chưa biết (bỏ qua từ đang học `target`). */
export function unknownWords(text: string, language: Language, known: ReadonlySet<string>, target?: string): string[] {
  if (language !== 'zh') return []
  const withTarget = target ? new Set([...known, target]) : known
  return segmentChinese(text).filter((t) => HAN.test(t) && !coveredByKnown(t, withTarget))
}

/** Đọc hiểu được: tối đa `allowed` từ lạ ngoài từ đang học (mặc định 0 = chỉ từ đang học là mới). */
export function isComprehensible(text: string, language: Language, known: ReadonlySet<string>, target?: string, allowed = 0): boolean {
  return unknownWords(text, language, known, target).length <= allowed
}

/** Chọn câu dễ nhất trong các lựa chọn: ít từ lạ nhất, rồi ngắn nhất. */
export function easiest<T extends { text: string }>(options: readonly T[], language: Language, known: ReadonlySet<string>, target?: string): T | undefined {
  let best: T | undefined
  let bestScore = Infinity
  for (const o of options) {
    const score = unknownWords(o.text, language, known, target).length * 1000 + [...o.text].length
    if (score < bestScore) {
      best = o
      bestScore = score
    }
  }
  return best
}
