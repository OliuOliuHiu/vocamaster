/**
 * Kiểm tra trình độ đầu vào: chọn câu hỏi rải đều theo tần suất, rồi suy ra các từ "đã biết".
 * Hàm thuần.
 */

export interface PlacementWord {
  id: string
  frequencyRank?: number
}

/** Chia từ (đã xếp theo tần suất) thành `bands` nhóm, lấy `perBand` từ ngẫu nhiên mỗi nhóm. */
export function pickPlacementQuestions<T extends PlacementWord>(words: readonly T[], bands = 6, perBand = 5, rng: () => number = Math.random): { band: number; word: T }[] {
  const sorted = [...words].sort((a, b) => (a.frequencyRank ?? 1e9) - (b.frequencyRank ?? 1e9))
  const size = Math.ceil(sorted.length / bands)
  const out: { band: number; word: T }[] = []
  for (let b = 0; b < bands; b++) {
    const group = sorted.slice(b * size, (b + 1) * size)
    const pool = [...group]
    for (let i = 0; i < perBand && pool.length; i++) out.push({ band: b, word: pool.splice(Math.floor(rng() * pool.length), 1)[0] })
  }
  return out
}

/**
 * Nhóm tần suất cao nhất (dễ nhất) liên tiếp mà người học đạt ngưỡng → mọi từ trong các nhóm đó
 * được đánh dấu "đã biết". Dừng ở nhóm đầu tiên không đạt (từ khó hơn để học dần).
 *
 * Điểm có trừ đoán mò (4 lựa chọn): mỗi câu chọn sai trừ 1/3 câu đúng; bấm "Không biết" thì không trừ.
 * Vd. 5 câu: 5 đúng = 1; 4 đúng + 1 "Không biết" = 0,8; 4 đúng + 1 sai ≈ 0,73; 3 đúng + 2 sai ≈ 0,47.
 */
export function knownBands(
  answers: readonly { band: number; correct: boolean; skipped?: boolean }[],
  bands = 6,
  threshold = 0.7,
  options = 4,
): number {
  let passed = 0
  for (let b = 0; b < bands; b++) {
    const inBand = answers.filter((a) => a.band === b)
    if (!inBand.length) break
    const right = inBand.filter((a) => a.correct).length
    const wrong = inBand.filter((a) => !a.correct && !a.skipped).length
    const score = (right - wrong / (options - 1)) / inBand.length
    if (score < threshold) break
    passed = b + 1
  }
  return passed
}

/** Các từ thuộc `passedBands` nhóm đầu (cùng cách chia như pickPlacementQuestions). */
export function wordsInBands<T extends PlacementWord>(words: readonly T[], passedBands: number, bands = 6): T[] {
  const sorted = [...words].sort((a, b) => (a.frequencyRank ?? 1e9) - (b.frequencyRank ?? 1e9))
  return sorted.slice(0, Math.ceil(sorted.length / bands) * passedBands)
}
