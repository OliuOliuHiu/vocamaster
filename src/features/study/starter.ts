/**
 * Thứ tự học cho người mới bắt đầu tiếng Trung.
 *
 * Xếp theo tần suất thì trợ từ trừu tượng (的, 了, 就…) lên đầu và người học không đặt nổi câu nào.
 * Bộ khởi đầu dưới đây đi từ chào hỏi, đại từ, số đếm, gia đình, ăn uống tới động từ cơ bản,
 * để sau vài chục từ đã ghép được câu đơn giản (我是中国人, 你叫什么名字?). Hàm thuần.
 */
import type { WordCard } from '@/db/types'

export const ZH_STARTER = [
  // Chào hỏi, đại từ
  '你', '好', '我', '是', '不', '他', '她', '们', '我们', '你们', '他们',
  '人', '中国', '叫', '什么', '名字', '吗', '谢谢', '不客气', '再见', '对不起', '没关系',
  // Số đếm, tuổi
  '一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '几', '个', '岁',
  // Gia đình, đồ vật quanh mình
  '爸爸', '妈妈', '家', '有', '没有', '这', '那', '哪儿', '谁', '朋友', '老师', '学生',
  // Ăn uống, tính chất
  '吃', '喝', '水', '茶', '米饭', '大', '小', '很', '太', '多', '少', '喜欢', '想', '爱',
  // Hành động, thời gian
  '去', '来', '看', '听', '说', '学习', '汉语', '今天', '明天', '昨天', '现在', '点', '会', '在', '和', '也', '都',
  // Trợ từ: học sau khi đã có từ để ghép câu
  '呢', '的', '了',
] as const

const RANK = new Map<string, number>(ZH_STARTER.map((w, i) => [w, i]))

/** Hạng trong bộ khởi đầu (từ ngoài bộ xếp sau, giữ nguyên thứ tự tần suất). Tiếng Anh luôn 0. */
export function starterRank(w: Pick<WordCard, 'language' | 'word'>): number {
  if (w.language !== 'zh') return 0
  return RANK.get(w.word) ?? ZH_STARTER.length
}
