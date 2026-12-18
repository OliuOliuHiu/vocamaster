/**
 * Đọc số nguyên người dùng đang gõ trong ô số. Trả null khi chưa hợp lệ (ô trống, ngoài khoảng,
 * có phần lẻ): khi đó giữ nguyên chữ đang gõ và chưa lưu gì, để xoá trắng rồi gõ số mới được.
 */
export function parseBoundedInt(text: string, min: number, max: number): number | null {
  const t = text.trim()
  if (!/^\d+$/.test(t)) return null
  const n = Number(t)
  return n >= min && n <= max ? n : null
}
