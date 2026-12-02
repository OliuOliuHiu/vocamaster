/**
 * Nháp của form "Thêm từ": giữ nguyên từ đang tra khi chuyển sang trang khác rồi quay lại
 * (vd. sang Cài đặt → API key), tải lại trang, hoặc điện thoại tạm tắt app.
 *
 *  - Trong bộ nhớ (biến của module): giữ tất cả, kể cả ảnh vừa chọn chưa lưu — đủ cho chuyển trang trong app.
 *  - sessionStorage: giữ phần ghi được ra chữ (không có ảnh chưa lưu) — cho trường hợp tải lại trang.
 *    sessionStorage tự xóa khi đóng tab, nên nháp không nằm lại lâu.
 */
import type { ChineseLookup } from '@/lib/dictionary'
import type { ExampleOption } from './examples'
import type { ImageChoice } from './ImagePicker'
import type { WordDraft } from './store'

export interface ComposerDraft {
  input: string
  /** Có `draft` = đang ở bước sửa thông tin từ; không có = mới gõ ở ô tra */
  draft?: WordDraft
  readings: ChineseLookup[]
  examples: ExampleOption[]
  selected: string[]
  image: ImageChoice
}

const KEY = 'vocamaster-word-draft'
let memory: ComposerDraft | undefined

export function saveComposerDraft(d: ComposerDraft) {
  memory = d
  try {
    const { pending: _pending, ...image } = d.image
    sessionStorage.setItem(KEY, JSON.stringify({ ...d, image }))
  } catch {
    /* hết chỗ hoặc bị chặn: vẫn còn bản trong bộ nhớ */
  }
}

export function loadComposerDraft(): ComposerDraft | undefined {
  if (memory) return memory
  try {
    const raw = sessionStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as ComposerDraft) : undefined
  } catch {
    return undefined
  }
}

export function clearComposerDraft() {
  memory = undefined
  try {
    sessionStorage.removeItem(KEY)
  } catch {
    /* bỏ qua */
  }
}
