/** Rút gọn nghĩa CVDICT để hiển thị trên thẻ và làm đáp án. Hàm thuần. */

const SKIP_PHRASE = /^(viết tắt của|xem |biến thể|dạng cổ của|dạng khác của|cũng viết là|cũng đọc là|như |tên riêng|\(cổ\))/i
/** "họ Lý", "họ [Ye3]" — phân biệt hoa/thường để không bỏ nhầm "họ và tên" */
const SURNAME = /^[Hh]ọ \[?[A-ZĐ]/
const SKIP = { test: (s: string) => SKIP_PHRASE.test(s) || SURNAME.test(s) }
/** Tham chiếu chữ Hán kèm pinyin trong CC-CEDICT: 你|你[ni3], 的士[di1 shi4] */
const REF = /[\p{Script=Han}|·]+(\[[^\]]*\])?/gu
const MAX_LEN = 60
const MAX_PARTS = 4

/** Làm sạch một nghĩa con. strict = bỏ hẳn nghĩa có tham chiếu chữ Hán. */
function clean(part: string, strict: boolean): string | null {
  let d = part.trim()
  if (!d || SKIP.test(d)) return null
  if (/\p{Script=Han}/u.test(d)) {
    if (strict) return null
    // Bỏ tham chiếu chữ Hán; nếu nằm trong ghi chú ngắn thì bỏ cả ghi chú
    const withoutNotes = d.replace(/\([^)]*\p{Script=Han}[^)]*\)/gu, '').replace(REF, '')
    d = /\p{L}{2,}/u.test(withoutNotes) ? withoutNotes : d.replace(REF, '')
  }
  // Bỏ ghi chú trong ngoặc nếu phần còn lại vẫn là một nghĩa ("tồn tại (ở đâu đó)" → "tồn tại")
  const stripped = d.replace(/\([^)]*\)/g, ' ')
  if (/[\p{L}]{2,}/u.test(stripped.replace(/[~…]/g, ''))) d = stripped
  d = d
    .replace(/[~]/g, '')
    .replace(/\[[^\]]*\]/g, '')
    .replace(/\(\s*\)/g, '')
    .replace(/\s+([,.;:)])/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .replace(/^[\s,;:]+|[\s,;:]+$/g, '')
  return /\p{L}/u.test(d) ? d : null
}

export function shortViMeaning(defs: readonly string[]): string | undefined {
  const parts = defs.flatMap((d) => (SKIP.test(d.trim()) ? [] : d.split(/;\s*/)))
  for (const strict of [true, false]) {
    const out: string[] = []
    let len = 0
    for (const p of parts) {
      const d = clean(p, strict)
      if (!d || out.includes(d)) continue
      if (out.length && len + d.length > MAX_LEN) break
      out.push(d)
      len += d.length + 2
      if (out.length >= MAX_PARTS) break
    }
    if (out.length) return out.join('; ')
  }
  return undefined
}
