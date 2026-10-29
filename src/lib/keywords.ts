/** Tìm vị trí từ khóa trong câu (để tô màu, liên kết từ ↔ câu). Hàm thuần. */
import type { Language } from './data-schema'
import { englishMatchPatterns } from './english'

export interface Span {
  start: number
  end: number
}

/**
 * Vị trí đầu tiên của `keyword` trong `text`.
 * - Khớp nguyên văn (không phân biệt hoa thường) trước;
 * - tiếng Anh: thử thêm dạng biến đổi (afford → afforded), chỉ khớp trọn từ.
 */
export function findKeywordSpan(text: string, keyword: string, language: Language): Span | null {
  const kw = keyword.trim()
  if (!kw) return null
  if (language === 'zh') {
    const i = text.indexOf(kw)
    return i === -1 ? null : { start: i, end: i + kw.length }
  }
  const lower = text.toLowerCase().replace(/[’‘]/g, "'")
  const candidates = [kw.toLowerCase(), ...englishMatchPatterns(kw).map((p) => p.join(' '))]
  for (const c of candidates) {
    const re = new RegExp(`(?<![\\p{L}\\p{N}'])${escapeRegExp(c)}(?![\\p{L}\\p{N}])`, 'u')
    const m = re.exec(lower)
    if (m) return { start: m.index, end: m.index + c.length }
  }
  return null
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/** Chia câu thành đoạn thường / đoạn từ khóa để hiển thị. Các span chồng nhau bị bỏ. */
export function splitBySpans<T extends Span>(text: string, spans: readonly T[]): { text: string; span?: T }[] {
  const sorted = [...spans].sort((a, b) => a.start - b.start)
  const parts: { text: string; span?: T }[] = []
  let pos = 0
  for (const s of sorted) {
    if (s.start < pos || s.end > text.length) continue
    if (s.start > pos) parts.push({ text: text.slice(pos, s.start) })
    parts.push({ text: text.slice(s.start, s.end), span: s })
    pos = s.end
  }
  if (pos < text.length) parts.push({ text: text.slice(pos) })
  return parts
}
