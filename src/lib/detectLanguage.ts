export type DetectedLanguage = 'en' | 'zh' | 'unknown'

const HAN = /\p{Script=Han}/u
const LATIN = /\p{Script=Latin}/u

/**
 * Nhận diện ô nhập là tiếng Anh hay tiếng Trung.
 * Có chữ Hán → 'zh' (kể cả lẫn chữ Latin, vd "打 call"); chỉ chữ Latin → 'en'.
 */
export function detectLanguage(text: string): DetectedLanguage {
  const trimmed = text.trim()
  if (!trimmed) return 'unknown'
  if (HAN.test(trimmed)) return 'zh'
  if (LATIN.test(trimmed)) return 'en'
  return 'unknown'
}
