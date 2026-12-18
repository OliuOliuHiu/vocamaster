/** Tính thống kê học tập. Hàm thuần — nhận dữ liệu thô, trả số liệu để hiển thị. */
import type { LadderLevel, ReviewLog, StudyState, WordCard } from '@/db/types'

/** Khóa ngày theo giờ địa phương: "2026-11-02". */
export function dayKey(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function addDays(d: Date, n: number): Date {
  const x = new Date(d)
  x.setDate(x.getDate() + n)
  return x
}

/** Số lượt ôn mỗi ngày (bỏ lượt ghi thêm cho từ khóa khi ôn câu). */
export function reviewsPerDay(logs: readonly ReviewLog[]): Map<string, number> {
  const map = new Map<string, number>()
  for (const l of logs) {
    if (l.viaSentenceId) continue
    const k = dayKey(l.at)
    map.set(k, (map.get(k) ?? 0) + 1)
  }
  return map
}

/**
 * Chuỗi ngày học liên tiếp. Hôm nay chưa học vẫn giữ chuỗi tính tới hôm qua
 * (chỉ đứt khi bỏ trọn một ngày).
 */
export function streaks(days: ReadonlySet<string>, today: Date): { current: number; longest: number } {
  let current = 0
  let cursor = days.has(dayKey(today)) ? today : addDays(today, -1)
  while (days.has(dayKey(cursor))) {
    current++
    cursor = addDays(cursor, -1)
  }
  const sorted = [...days].sort()
  let longest = 0
  let run = 0
  let prev: string | null = null
  for (const d of sorted) {
    run = prev && dayKey(addDays(new Date(`${prev}T12:00:00`), 1)) === d ? run + 1 : 1
    longest = Math.max(longest, run)
    prev = d
  }
  return { current, longest }
}

export interface HeatCell {
  date: string
  count: number
  /** 0–4: mức đậm */
  level: number
}

/** Lưới kiểu GitHub: `weeks` tuần, mỗi cột là một tuần (Thứ Hai → Chủ Nhật). */
export function heatmap(perDay: ReadonlyMap<string, number>, today: Date, weeks = 20): HeatCell[][] {
  const dow = (today.getDay() + 6) % 7 // Thứ Hai = 0
  const start = addDays(today, -dow - (weeks - 1) * 7)
  const max = Math.max(1, ...perDay.values())
  const cols: HeatCell[][] = []
  for (let w = 0; w < weeks; w++) {
    const col: HeatCell[] = []
    for (let d = 0; d < 7; d++) {
      const date = addDays(start, w * 7 + d)
      if (date > today) break
      const key = dayKey(date)
      const count = perDay.get(key) ?? 0
      col.push({ date: key, count, level: count === 0 ? 0 : Math.min(4, Math.ceil((count / max) * 4)) })
    }
    cols.push(col)
  }
  return cols
}

/** Số thẻ đến hạn trong 7 ngày tới (thẻ quá hạn tính vào hôm nay). */
export function forecast(dues: readonly Date[], today: Date, days = 7): { date: string; label: string; count: number }[] {
  const out = Array.from({ length: days }, (_, i) => {
    const d = addDays(today, i)
    return { date: dayKey(d), label: i === 0 ? 'Hôm nay' : i === 1 ? 'Mai' : `${d.getDate()}/${d.getMonth() + 1}`, count: 0 }
  })
  const end = dayKey(addDays(today, days - 1))
  for (const due of dues) {
    const k = dayKey(due)
    if (k > end) continue
    const slot = k <= out[0].date ? out[0] : out.find((o) => o.date === k)
    if (slot) slot.count++
  }
  return out
}

/** Tỉ lệ nhớ đúng (không chọn "Quên") trên các lượt có chấm điểm. */
export function retentionRate(logs: readonly ReviewLog[]): number | null {
  const rated = logs.filter((l) => l.rating !== null && !l.viaSentenceId && l.exercise !== 'intro')
  if (!rated.length) return null
  return rated.filter((l) => (l.rating ?? 0) > 1).length / rated.length
}

/** Lượt ôn cách lượt trước của cùng thẻ ít nhất chừng này mới tính là "ôn khi đến hạn" (không tính hỏi lại trong buổi). */
export const DUE_RECALL_GAP_MS = 4 * 3600_000

/**
 * Tỉ lệ nhớ khi đến hạn ôn: chỉ các lượt có chấm điểm, cách lượt trước của cùng thẻ ≥ 4 giờ
 * (lần hỏi lại ngay trong buổi rất dễ đúng nên không tính). `history` gồm cả lượt cũ hơn `since`
 * để biết lượt trước; chỉ đếm các lượt từ `since`.
 */
export function dueRecall(history: readonly ReviewLog[], since: Date): { rate: number | null; count: number } {
  const last = new Map<string, number>()
  let n = 0
  let ok = 0
  for (const l of [...history].filter((x) => !x.viaSentenceId).sort((a, b) => a.at.getTime() - b.at.getTime())) {
    const key = `${l.cardType}:${l.cardId}`
    const prev = last.get(key)
    const t = l.at.getTime()
    if (l.at >= since && l.exercise !== 'intro' && l.rating !== null && prev !== undefined && t - prev >= DUE_RECALL_GAP_MS) {
      n++
      if ((l.rating ?? 0) > 1) ok++
    }
    last.set(key, t)
  }
  return { rate: n ? ok / n : null, count: n }
}

/** Điểm nói trung bình theo tuần (lượt có speechScore). */
export function speakingTrend(logs: readonly ReviewLog[]): { week: string; score: number; count: number }[] {
  const byWeek = new Map<string, { sum: number; n: number }>()
  for (const l of logs) {
    if (l.speechScore === undefined) continue
    const monday = addDays(l.at, -((l.at.getDay() + 6) % 7))
    const k = dayKey(monday)
    const v = byWeek.get(k) ?? { sum: 0, n: 0 }
    v.sum += l.speechScore
    v.n++
    byWeek.set(k, v)
  }
  return [...byWeek.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([week, v]) => ({ week: `${week.slice(8, 10)}/${week.slice(5, 7)}`, score: Math.round((v.sum / v.n) * 100), count: v.n }))
}

/** Số thẻ đang học ở mỗi bậc thang (chỉ thẻ đã vào lịch ôn). */
export function ladderDistribution(cards: readonly StudyState[]): Record<LadderLevel, number> {
  const out: Record<LadderLevel, number> = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0 }
  for (const c of cards) if (c.srs) out[c.ladderLevel]++
  return out
}

/** "Đã biết": đánh dấu đã biết, đủ 3 kỹ năng, hoặc đã lên tới bậc Tái tạo. */
export function isKnownWord(w: Pick<WordCard, 'knownAt' | 'mastery' | 'ladderLevel' | 'srs'>): boolean {
  if (w.knownAt) return true
  if (w.mastery.meaning && w.mastery.typed && w.mastery.spoken) return true
  return !!w.srs && w.ladderLevel >= 3
}

/** Tiến độ theo cấp: số từ đã biết / tổng số từ của cấp. */
export function levelProgress(words: readonly Pick<WordCard, 'level' | 'knownAt' | 'mastery' | 'ladderLevel' | 'srs' | 'origin'>[]) {
  const map = new Map<string, { known: number; total: number }>()
  for (const w of words) {
    if (w.origin !== 'builtin') continue
    const v = map.get(w.level) ?? { known: 0, total: 0 }
    v.total++
    if (isKnownWord(w)) v.known++
    map.set(w.level, v)
  }
  return map
}
