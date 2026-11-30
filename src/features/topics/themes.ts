/**
 * 12 chủ đề lớn cho người học — một lớp phân nhóm đặt LÊN TRÊN nhãn `topic` gốc của dữ liệu
 * (22 nhãn chi tiết, giữ nguyên). Chủ đề tính lúc chạy từ nhãn gốc + override theo ID mục từ,
 * không lưu vào thẻ, không tạo deck hay bản sao: một mục từ ở nhiều chủ đề vẫn là một thẻ,
 * một lịch FSRS.
 *
 * `ThemeId` là khóa ổn định: sau này bài học theo tình huống có thể gắn vào chủ đề bằng khóa này.
 */
import type { Language } from '@/lib/data-schema'
import { THEME_OVERRIDES } from './overrides'

export const THEMES = [
  { id: 'self', title: 'Làm quen & bản thân', description: 'Chào hỏi, giới thiệu, thông tin cá nhân.' },
  { id: 'family', title: 'Gia đình & các mối quan hệ', description: 'Người thân, bạn bè, quan hệ giữa người với người.' },
  { id: 'home', title: 'Nhà ở & sinh hoạt', description: 'Nhà cửa, đồ dùng, việc nhà, thời gian và thói quen.' },
  { id: 'food', title: 'Ăn uống', description: 'Đồ ăn, đồ uống, gọi món, nấu ăn.' },
  { id: 'shopping', title: 'Mua sắm & tiền bạc', description: 'Giá cả, số lượng, thanh toán, đổi trả, chi tiêu.' },
  { id: 'travel', title: 'Đi lại & du lịch', description: 'Địa điểm, hỏi đường, phương tiện, lưu trú, lịch trình.' },
  { id: 'health', title: 'Sức khỏe & cảm xúc', description: 'Cơ thể, triệu chứng, khám bệnh, tâm trạng.' },
  { id: 'study', title: 'Học tập', description: 'Trường lớp, học hành, thi cử, trao đổi kiến thức.' },
  { id: 'work', title: 'Công việc', description: 'Nghề nghiệp, nhiệm vụ, email, họp, phỏng vấn.' },
  { id: 'leisure', title: 'Sở thích & giải trí', description: 'Thể thao, phim, âm nhạc, nghệ thuật.' },
  { id: 'nature', title: 'Thiên nhiên & môi trường', description: 'Thời tiết, động vật, thiên nhiên, môi trường.' },
  { id: 'tech', title: 'Công nghệ & xã hội', description: 'Thiết bị, internet, truyền thông, khoa học, vấn đề xã hội.' },
] as const

export type ThemeId = (typeof THEMES)[number]['id']
export type Theme = (typeof THEMES)[number]

export const THEME_IDS: readonly ThemeId[] = THEMES.map((t) => t.id)

export function isThemeId(x: unknown): x is ThemeId {
  return typeof x === 'string' && (THEME_IDS as readonly string[]).includes(x)
}

export function themeById(id: ThemeId): Theme {
  return THEMES.find((t) => t.id === id)!
}

/**
 * Nhãn gốc → chủ đề. `null`: nhãn quá rộng (giao tiếp chung, từ trừu tượng, hư từ),
 * không gom vào chủ đề nào trừ khi có override theo ID. Mục từ đó vẫn ở Kho và phiên học chung.
 */
export const LABEL_THEME: Record<string, ThemeId | null> = {
  greetings: 'self',
  people: 'self',
  family: 'family',
  home: 'home',
  time: 'home',
  'food-drink': 'food',
  'shopping-money': 'shopping',
  'travel-transport': 'travel',
  places: 'travel',
  'body-health': 'health',
  emotions: 'health',
  education: 'study',
  work: 'work',
  'arts-media': 'leisure',
  'sports-hobbies': 'leisure',
  'nature-weather': 'nature',
  technology: 'tech',
  society: 'tech',
  science: 'tech',
  communication: null,
  abstract: null,
  'function-words': null,
}

/** Chủ đề của một mục từ: override theo ID (thay hẳn nhãn gốc) nếu có, không thì theo nhãn gốc. */
export function themesOf(entry: { id: string; topic?: string }): ThemeId[] {
  const override = THEME_OVERRIDES[entry.id]
  if (override) return [...override]
  const t = entry.topic ? LABEL_THEME[entry.topic] : null
  return t ? [t] : []
}

export function inTheme(entry: { id: string; topic?: string }, theme: ThemeId): boolean {
  return themesOf(entry).includes(theme)
}

/** Lựa chọn gần nhất trên màn hình chủ đề (lưu trong Cài đặt để mở lại đúng chỗ). */
export interface TopicChoice {
  language: Language
  level?: string
  theme?: ThemeId
}
