/**
 * Schema dữ liệu từ vựng dùng chung cho pipeline (scripts/) và app (src/).
 * Trạng thái học (FSRS, bậc thang) KHÔNG nằm ở đây mà ở IndexedDB (giai đoạn 3).
 */
import { z } from 'zod'

export const EN_LEVELS = ['A2', 'B1', 'B2', 'C1'] as const
export const ZH_LEVELS = ['HSK1', 'HSK2', 'HSK3', 'HSK4'] as const
/** Cấp HSK 3.0 cao hơn — chỉ dùng cho từ thuộc HSK 2.0 cấp 1–4 nhưng nằm ngoài HSK 3.0 cấp 1–4. */
export const ZH_EXTRA_LEVELS = ['HSK5', 'HSK6', 'HSK7-9'] as const

export const LanguageSchema = z.enum(['en', 'zh'])
export const LevelSchema = z.enum([...EN_LEVELS, ...ZH_LEVELS, ...ZH_EXTRA_LEVELS])
export type Language = z.infer<typeof LanguageSchema>
export type Level = z.infer<typeof LevelSchema>

/** Thứ tự số để so sánh độ khó: en A1=1 … C2=6; zh HSK1=1 … HSK7-9=7. */
const LEVEL_RANK: Record<string, number> = {
  A1: 1, A2: 2, B1: 3, B2: 4, C1: 5, C2: 6,
  HSK1: 1, HSK2: 2, HSK3: 3, HSK4: 4, HSK5: 5, HSK6: 6, 'HSK7-9': 7,
}
export function levelRank(level: string): number {
  return LEVEL_RANK[level] ?? 99
}

/**
 * Cấp hiển thị trong app. App chỉ dạy HSK 1–4: từ thuộc HSK 2.0 cấp 1–4 mà HSK 3.0 xếp lên 5, 6, 7–9
 * (vd. 钥匙: 2.0 cấp 4, 3.0 cấp 7–9) được gắn theo cấp cũ, để người học không thấy nhãn HSK 5–9.
 */
export function appLevel(e: { level: string; oldHskLevel?: number }): Level {
  const extra = (ZH_EXTRA_LEVELS as readonly string[]).includes(e.level)
  return (extra && e.oldHskLevel && e.oldHskLevel <= 4 ? `HSK${e.oldHskLevel}` : e.level) as Level
}

export const TOPICS = [
  'greetings', 'people', 'family', 'body-health', 'food-drink', 'home', 'shopping-money',
  'work', 'education', 'travel-transport', 'places', 'nature-weather', 'time', 'emotions',
  'communication', 'technology', 'society', 'arts-media', 'sports-hobbies', 'science',
  'abstract', 'function-words',
] as const
export const TopicSchema = z.enum(TOPICS)

export const ExampleSchema = z.object({
  text: z.string().min(1),
  /** Pinyin có dấu (zh) — sinh bằng pinyin-pro, không do AI viết. */
  pinyin: z.string().optional(),
  vi: z.string(),
  en: z.string().optional(),
  source: z.enum(['user', 'tatoeba', 'ai']),
  tatoebaId: z.number().int().optional(),
  /** Nguồn bản dịch tiếng Việt (câu Tatoeba có thể chỉ có bản dịch tiếng Anh). */
  viSource: z.enum(['tatoeba', 'ai', 'user']).optional(),
})
export type Example = z.infer<typeof ExampleSchema>

export const ReadingSchema = z.object({ pinyin: z.string(), meaningEn: z.array(z.string()), meaningVi: z.string().optional() })

/** Mục đã chuẩn hóa từ nguồn gốc (chưa làm giàu). */
export const RawEntrySchema = z.object({
  id: z.string(),
  language: LanguageSchema,
  word: z.string().min(1),
  /** Cách viết khác (adviser/advisor) */
  variants: z.array(z.string()).optional(),
  level: LevelSchema,
  /** Cấp HSK 2.0 (1–6) nếu có */
  oldHskLevel: z.number().int().min(1).max(6).optional(),
  pos: z.array(z.string()),
  /** Ghi chú nghĩa khi một từ có nhiều mục (vd: cast — "hire actors") */
  senseNote: z.string().optional(),
  pinyin: z.string().optional(),
  pinyinNumeric: z.string().optional(),
  traditional: z.string().optional(),
  /** Các âm đọc khác của cùng chữ (zh), giữ nguyên từ nguồn */
  altReadings: z.array(ReadingSchema).optional(),
  meaningEn: z.array(z.string()),
  /** Nghĩa tiếng Việt từ từ điển (CVDICT) khi chưa làm giàu bằng AI */
  meaningVi: z.string().optional(),
  meaningViSource: z.enum(['cvdict', 'manual', 'ai', 'user']).optional(),
  radical: z.string().optional(),
  /** Hạng tần suất, 1 = phổ biến nhất (trong cùng ngôn ngữ) */
  frequencyRank: z.number().int().positive().optional(),
})
export type RawEntry = z.infer<typeof RawEntrySchema>

export const CollocationSchema = z.object({ text: z.string(), vi: z.string() })
export const RadicalBreakdownSchema = z.object({
  char: z.string(),
  hanViet: z.string(),
  meaningVi: z.string(),
  parts: z.array(z.object({ part: z.string(), meaningVi: z.string() })),
})
export type RadicalBreakdown = z.infer<typeof RadicalBreakdownSchema>
export const RelatedWordSchema = z.object({ word: z.string(), meaningVi: z.string(), pinyin: z.string().optional() })

/** Mục hoàn chỉnh đóng gói cho app. Các trường làm giàu là tùy chọn khi enriched=false. */
export const WordEntrySchema = RawEntrySchema.extend({
  ipa: z.string().optional(),
  usageNote: z.string().optional(),
  emoji: z.string().optional(),
  isAbstract: z.boolean().optional(),
  topic: TopicSchema.optional(),
  collocations: z.array(CollocationSchema).optional(),
  wordFamily: z.array(z.string()).optional(),
  synonyms: z.array(z.string()).optional(),
  antonyms: z.array(z.string()).optional(),
  hanViet: z.string().optional(),
  radicals: z.array(RadicalBreakdownSchema).optional(),
  relatedWords: z.array(RelatedWordSchema).optional(),
  examples: z.array(ExampleSchema),
  enriched: z.boolean(),
  flagged: z.boolean(),
  flags: z.array(z.string()),
})
export type WordEntry = z.infer<typeof WordEntrySchema>

/** Câu Tatoeba đóng gói cho app (tìm câu ví dụ offline). */
export const TatoebaSentenceSchema = z.object({
  id: z.number().int(),
  text: z.string(),
  vi: z.string().optional(),
  en: z.string().optional(),
})
export type TatoebaSentence = z.infer<typeof TatoebaSentenceSchema>
