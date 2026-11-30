/**
 * Cấp bậc khoa cử: mỗi lượt ôn cho điểm kinh nghiệm, điểm cộng dồn thành cấp,
 * cấp gom thành danh hiệu (Học trò → Trạng nguyên). Chỉ tính từ nhật ký ôn sẵn có,
 * không lưu thêm gì: xóa nhật ký thì cấp cũng về đầu.
 */

/** Điểm cho một lượt ôn: nhớ được thì 10, quên thì 4 (vẫn có công ngồi học). */
export const XP_CORRECT = 10
export const XP_WRONG = 4

export interface XpLog {
  rating: 1 | 2 | 3 | 4 | null
  correct: boolean
  viaSentenceId?: string
}

export function xpOf(log: XpLog): number {
  // Lượt ghi nhận kèm (từ khóa trong câu) không phải một lần trả lời
  if (log.viaSentenceId || log.rating === null) return 0
  return log.rating > 1 ? XP_CORRECT : XP_WRONG
}

export function totalXp(logs: readonly XpLog[]): number {
  let xp = 0
  for (const l of logs) xp += xpOf(l)
  return xp
}

/** Tổng điểm cần để ĐẠT cấp `level` (cấp 1 = 0 điểm). Mỗi cấp sau dài hơn cấp trước 100 điểm. */
export function xpForLevel(level: number): number {
  const n = Math.max(1, Math.floor(level)) - 1
  return 50 * n * (n + 1)
}

export const RANKS = [
  { from: 1, title: 'Học trò', mark: '學' },
  { from: 3, title: 'Thư sinh', mark: '書' },
  { from: 6, title: 'Tú tài', mark: '秀' },
  { from: 10, title: 'Cử nhân', mark: '舉' },
  { from: 15, title: 'Tiến sĩ', mark: '進' },
  { from: 21, title: 'Thám hoa', mark: '探' },
  { from: 28, title: 'Bảng nhãn', mark: '榜' },
  { from: 36, title: 'Trạng nguyên', mark: '狀' },
] as const

export interface LevelInfo {
  level: number
  xp: number
  /** Điểm đã có trong cấp hiện tại */
  into: number
  /** Độ dài của cấp hiện tại */
  span: number
  /** Còn thiếu bao nhiêu điểm để lên cấp */
  toNext: number
  /** 0–1 */
  progress: number
  title: string
  mark: string
  /** Danh hiệu kế tiếp và cấp đạt được nó; null khi đã là Trạng nguyên */
  nextRank: { title: string; from: number } | null
}

export function levelInfo(xp: number): LevelInfo {
  const safe = Math.max(0, Math.floor(xp))
  // Nghịch đảo của xpForLevel: 50·n·(n+1) ≤ xp
  let level = Math.floor((1 + Math.sqrt(1 + (4 * safe) / 50)) / 2)
  while (xpForLevel(level + 1) <= safe) level++
  while (level > 1 && xpForLevel(level) > safe) level--
  const base = xpForLevel(level)
  const span = xpForLevel(level + 1) - base
  const into = safe - base
  const idx = RANKS.findLastIndex((r) => level >= r.from)
  const rank = RANKS[idx]
  const next = RANKS[idx + 1]
  return {
    level,
    xp: safe,
    into,
    span,
    toNext: span - into,
    progress: into / span,
    title: rank.title,
    mark: rank.mark,
    nextRank: next ? { title: next.title, from: next.from } : null,
  }
}
