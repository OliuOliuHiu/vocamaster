/** Xử lý tiếng Trung: tách từ, đếm chữ Hán, so pinyin. */

const HAN = /\p{Script=Han}/u
const HAN_GLOBAL = /\p{Script=Han}/gu

let segmenter: Intl.Segmenter | undefined

/** Tách từ bằng Intl.Segmenter (chỉ giữ token là từ). */
export function segmentChinese(text: string): string[] {
  segmenter ??= new Intl.Segmenter('zh', { granularity: 'word' })
  const out: string[] = []
  for (const s of segmenter.segment(text)) if (s.isWordLike) out.push(s.segment)
  return out
}

export function countHanzi(text: string): number {
  return text.match(HAN_GLOBAL)?.length ?? 0
}

export function isHan(char: string): boolean {
  return HAN.test(char)
}

/**
 * Câu có chứa từ không. Từ nhiều chữ chỉ cần xuất hiện liên tục.
 * Từ 1 chữ phải là token riêng (tránh 的 khớp vào 目的), trừ khi token chứa nó
 * không phải từ có nghĩa trong từ điển — Intl.Segmenter hay gộp kiểu 我的, 你的.
 */
export function containsChineseWord(
  sentence: string,
  word: string,
  isDictionaryWord: (token: string) => boolean = () => true,
): boolean {
  if (!sentence.includes(word)) return false
  if ([...word].length > 1) return true
  return segmentChinese(sentence).some((t) => t === word || (t.includes(word) && !isDictionaryWord(t)))
}

/** Bỏ dấu thanh, khoảng trắng, chữ thường: "Nǐ hǎo" → "nihao". ü giữ thành "v". */
export function pinyinToneless(pinyin: string): string {
  return pinyin
    .normalize('NFD')
    .replace(/ü/g, 'v')
    .replace(/[̀-ͯ]/g, '')
    .replace(/ü/g, 'v')
    .replace(/[^a-z0-9v]/gi, '')
    .toLowerCase()
}

/** Chuẩn hóa pinyin có dấu để so sánh: bỏ khoảng trắng, dấu nháy, chữ thường. */
export function normalizePinyin(pinyin: string): string {
  return pinyin.normalize('NFC').toLowerCase().replace(/[\s'’·-]/g, '')
}
