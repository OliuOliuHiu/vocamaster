/** Ngôn ngữ người dùng vừa thao tác (bật bộ, thêm từ, chọn ở Kho) — để các trang mở đúng ngôn ngữ đó. */
import type { Language } from '@/db/types'

const KEY = 'vocamaster:last-language'

export function readLastLanguage(): Language | undefined {
  try {
    const v = localStorage.getItem(KEY)
    return v === 'en' || v === 'zh' ? v : undefined
  } catch {
    return undefined
  }
}

export function rememberLanguage(l: Language) {
  try {
    localStorage.setItem(KEY, l)
  } catch {
    /* không lưu được (SSR/test) thì thôi */
  }
}
