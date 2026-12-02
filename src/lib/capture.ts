/** Xử lý văn bản người dùng "bắt" được (dán, OCR, chia sẻ). Hàm thuần. */
import type { Language } from './data-schema'
import { detectLanguage } from './detectLanguage'

/** Dọn văn bản: bỏ khoảng trắng thừa, ký tự vô hình, dấu ngoặc kép bao ngoài. */
export function cleanCaptured(text: string): string {
  return text
    .replace(/[\u200B-\u200F\uFEFF]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^["“”'「『]+|["“”'」』]+$/g, '')
    .trim()
}

/**
 * Tách đoạn văn thành câu. Tiếng Trung tách theo 。！？; tiếng Anh theo . ! ? (giữ Mr. / e.g.).
 * Dòng mới cũng là ranh giới câu (OCR, phụ đề).
 */
export function splitSentences(text: string, language: Language): string[] {
  const lines = text.replace(/\r/g, '').split(/\n+/)
  const out: string[] = []
  for (const line of lines) {
    const parts =
      language === 'zh'
        ? line.match(/[^。！？!?]+[。！？!?…]*/g) ?? []
        : line.replace(/\b(Mr|Mrs|Ms|Dr|St|e\.g|i\.e|vs)\./gi, '$1\u0000').match(/[^.!?]+[.!?…]*["”']?/g) ?? []
    for (const p of parts) {
      const s = cleanCaptured(p.replace(/\u0000/g, '.'))
      if (s && /\p{L}/u.test(s)) out.push(s)
    }
  }
  return out
}

/** Ngôn ngữ của câu bắt được; mặc định tiếng Anh nếu không rõ. */
export function captureLanguage(text: string, fallback: Language = 'en'): Language {
  const d = detectLanguage(text)
  return d === 'unknown' ? fallback : d
}

/** Mã bookmarklet: mở trang /chia-se với đoạn bôi đen + URL nguồn. */
export function bookmarkletCode(origin: string): string {
  const js = `(()=>{const t=String(getSelection()||'').trim();if(!t){alert('VocaMaster: hãy bôi đen một câu trước');return}window.open('${origin}/share?text='+encodeURIComponent(t)+'&url='+encodeURIComponent(location.href)+'&title='+encodeURIComponent(document.title),'vocamaster','width=480,height=640')})()`
  return `javascript:${js}`
}

/**
 * Đoạn bắt được chỉ là một từ (không phải câu)?
 * zh: toàn chữ Hán, ≤ 4 chữ, bộ tách từ cho đúng 1 từ (要, 招呼; không phải 我爱你).
 * en: một từ đơn (kể cả don't, well-known).
 */
export function isSingleWord(text: string, language: Language): boolean {
  const t = text.trim()
  if (language === 'zh') {
    if (!/^\p{Script=Han}{1,4}$/u.test(t)) return false
    return [...new Intl.Segmenter('zh', { granularity: 'word' }).segment(t)].length === 1
  }
  return /^\p{L}+(?:['’-]\p{L}+)*$/u.test(t)
}
