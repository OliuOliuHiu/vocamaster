/**
 * "Nền tảng đề xuất": từ nền dùng được ở mọi chủ đề (đại từ nghi vấn, phủ định, từ nối, trợ động từ…).
 *
 * Danh sách biên soạn bằng tay theo ID mục từ có sẵn, chọn trong các nhãn function-words / abstract /
 * communication ở cấp nhập môn (HSK 1–2, A2), theo tiêu chí: người học cần nó để hiểu hoặc tự đặt một câu
 * đơn giản về bất kỳ chủ đề nào. Đây là gợi ý, không phải điều kiện bắt buộc của chủ đề nào, và cố ý
 * KHÔNG gồm toàn bộ hư từ/từ trừu tượng. Không tạo thẻ hay chủ đề mới: vẫn là thẻ đó, lịch FSRS đó,
 * nên từ đã học/đã biết ở đâu thì ở đây cũng tính là xong.
 * Test kiểm tra mọi ID có thật trong dữ liệu và chưa thuộc chủ đề nào.
 */
import { levelRank } from '@/lib/data-schema'

const zh = (words: string) => words.split(' ').map((w) => `zh-${w}`)
const en = (ids: string) => ids.split(' ').map((w) => `en-${w}`)

export const FOUNDATION_IDS: readonly string[] = [
  // HSK 1: khẳng định/phủ định, chỉ định, hỏi, trợ từ, nối, mức độ, năng nguyện, động từ giao tiếp cơ bản
  ...zh('是 不 有 没有 这 那 什么 谁 怎么 几 多少 哪 的 了 吗 呢 吧 和 也 都 很 太 非常 真 要 会 能 给 说 看 听 问 知道 还 再 别 跟 一起 对 好'),
  // HSK 2: nối câu (vì/nên/nhưng/nếu), năng nguyện, so sánh
  ...zh('可以 因为 所以 但是 如果 应该 为什么 或者 然后 虽然 一定 让 可能 更 不要 这样'),
  // A2: giới từ, liên từ, trạng từ nối và động từ/danh từ dùng để nêu ý kiến ở mọi chủ đề
  ...en(
    'without-prep while-conj during-prep except-prep though-conj although-conj however-adv instead-adv anyway-adv ' +
      'enough-adv few-det several-det quite-adv nearly-adv exactly-adv probably-adv perhaps-adv actually-adv ' +
      'understand-v explain-v decide-v seem-v allow-v expect-v suggest-v possible-adj necessary-adj ' +
      'mistake-n opinion-n advice-n fact-n part-n chance-n',
  ),
]

const SET = new Set(FOUNDATION_IDS)

export function isFoundation(id: string): boolean {
  return SET.has(id)
}

/** Từ nền hợp với phạm vi đang học: cùng cấp hoặc cấp thấp hơn (không chọn cấp thì mọi cấp). */
export function foundationFits(w: { id: string; level: string }, level?: string): boolean {
  return SET.has(w.id) && (!level || levelRank(w.level) <= levelRank(level))
}

/**
 * Xen từ nền vào danh sách từ mới của chủ đề: 1 từ nền sau mỗi 2 từ chủ đề.
 * Chủ đề hết từ thì từ nền cũng dừng, để phiên chủ đề không biến thành phiên học hư từ.
 */
export function interleaveFoundation<T>(theme: readonly T[], base: readonly T[]): T[] {
  const out: T[] = []
  let b = 0
  theme.forEach((t, i) => {
    out.push(t)
    if (i % 2 === 1 && b < base.length) out.push(base[b++])
  })
  return out
}
