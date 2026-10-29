/** Chọn đáp án nhiễu: ưu tiên cùng cấp, cùng loại từ, cùng chủ đề. Hàm thuần. */

export interface DistractorCandidate {
  id: string
  level?: string
  pos?: readonly string[]
  topic?: string
}

export function chooseDistractors<T extends DistractorCandidate>(
  target: T,
  pool: readonly T[],
  count: number,
  key: (item: T) => string | undefined,
  rng: () => number = Math.random,
): T[] {
  const targetKey = key(target)?.trim().toLowerCase()
  const scored: { item: T; score: number }[] = []
  for (const item of pool) {
    if (item.id === target.id) continue
    const k = key(item)?.trim().toLowerCase()
    if (!k || k === targetKey) continue
    let score = rng() // phá hòa ngẫu nhiên
    if (target.level && item.level === target.level) score += 2
    if (target.pos?.some((p) => item.pos?.includes(p))) score += 2
    if (target.topic && item.topic === target.topic) score += 1.5
    scored.push({ item, score })
  }
  scored.sort((a, b) => b.score - a.score)
  // Lấy ngẫu nhiên trong nhóm điểm cao để mỗi lần mỗi khác
  const top = scored.slice(0, Math.max(count * 4, 12))
  const out: T[] = []
  const seen = new Set<string>()
  while (out.length < count && top.length) {
    const [{ item }] = top.splice(Math.floor(rng() * top.length), 1)
    const k = key(item)!.trim().toLowerCase()
    if (seen.has(k)) continue
    seen.add(k)
    out.push(item)
  }
  return out
}

export function shuffle<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  const a = [...items]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
