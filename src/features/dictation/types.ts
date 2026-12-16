/**
 * Bài chép chính tả theo cấp: một đoạn nghe 1–3 phút, chia thành từng câu.
 * Dữ liệu nằm ở public/data/dictation/{en,zh}.json; script data:dictation kiểm tra trước khi đưa vào app.
 */
import { z } from 'zod'
import { THEME_IDS, type ThemeId } from '@/features/topics/themes'
import type { Language } from '@/lib/data-schema'

export const DICTATION_LEVELS = {
  zh: ['HSK1', 'HSK2', 'HSK3', 'HSK4', 'HSK5', 'HSK6'],
  en: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
} as const satisfies Record<Language, readonly string[]>

export type DictationLevel = (typeof DICTATION_LEVELS)[Language][number]

const ALL_LEVELS = [...DICTATION_LEVELS.zh, ...DICTATION_LEVELS.en] as [DictationLevel, ...DictationLevel[]]

export const LESSON_KINDS = ['dialogue', 'story', 'announcement', 'voicemail', 'talk'] as const
export type LessonKind = (typeof LESSON_KINDS)[number]

export const KIND_LABEL: Record<LessonKind, string> = {
  dialogue: 'Hội thoại',
  story: 'Đoạn kể',
  announcement: 'Thông báo',
  voicemail: 'Tin nhắn thoại',
  talk: 'Bài nói',
}

/** Chữ viết tắt hiện trong ô nhỏ của danh sách bài */
export const KIND_SHORT: Record<LessonKind, string> = {
  dialogue: 'HT',
  story: 'Kể',
  announcement: 'TB',
  voicemail: 'TN',
  talk: 'Nói',
}

export const DictationLineSchema = z.object({
  /** Người nói trong hội thoại (A: giọng chính, B: giọng thứ hai). Bỏ trống = một người kể. */
  speaker: z.enum(['A', 'B']).optional(),
  text: z.string().min(1),
  /** Tiếng Trung: pinyin có dấu, mỗi chữ Hán một âm tiết, cách nhau bằng dấu cách */
  pinyin: z.string().optional(),
  /** Nghĩa tiếng Việt (bài tự dán lời không có AI thì để trống) */
  vi: z.string(),
  /** Từ bị che ở chế độ điền từ (phải nằm trong text) */
  blank: z.string().optional(),
  /** Bài từ video: mốc thời gian của câu trong video (giây) */
  start: z.number().optional(),
  end: z.number().optional(),
})
export type DictationLine = z.infer<typeof DictationLineSchema>

export const DictationLessonSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  language: z.enum(['en', 'zh']),
  level: z.enum(ALL_LEVELS),
  theme: z.enum(THEME_IDS as [ThemeId, ...ThemeId[]]),
  kind: z.enum(LESSON_KINDS),
  title: z.string().min(1),
  titleVi: z.string().min(1),
  /** Từ đáng chú ý trong bài, hiện trước khi nghe */
  vocab: z.array(z.object({ word: z.string(), reading: z.string().optional(), vi: z.string() })).default([]),
  /** Tên riêng (người, nơi chốn): không tính khi kiểm tra vốn từ theo cấp */
  names: z.array(z.string()).default([]),
  lines: z.array(DictationLineSchema).min(1),
  /** Bài tạo từ video YouTube: nghe bằng chính video thay cho giọng đọc của máy */
  video: z.object({ id: z.string(), start: z.number(), end: z.number(), createdAt: z.string() }).optional(),
  /** Bài tạo trong app: cách tạo và đoạn đã chọn, kèm lời gốc đã dán, để sửa lại (đổi giờ bắt đầu, độ dài) */
  source: z
    .object({
      mode: z.enum(['ai', 'paste']),
      start: z.number(),
      /** Giây; 0 = toàn bộ lời đã dán */
      length: z.number(),
      text: z.string().optional(),
    })
    .optional(),
})
export type DictationLesson = z.infer<typeof DictationLessonSchema>

export const DictationFileSchema = z.object({
  language: z.enum(['en', 'zh']),
  lessons: z.array(DictationLessonSchema),
})
export type DictationFile = z.infer<typeof DictationFileSchema>

/** "HSK1" → "HSK 1"; cấp tiếng Anh giữ nguyên */
export const levelLabel = (level: string) => (level.startsWith('HSK') ? `HSK ${level.slice(3)}` : level)

export const levelsOf = (language: Language): readonly DictationLevel[] => DICTATION_LEVELS[language]
