/** Đọc dữ liệu cho màn hình chủ đề: chỉ đọc, không ghi gì vào thẻ. */
import { db } from '@/db/db'
import type { WordCard } from '@/db/types'
import { levelRank, type Language } from '@/lib/data-schema'
import { isNewWord } from '@/features/study/store'
import { wordStatus } from '@/lib/status'
import { THEMES, themesOf, type ThemeId } from './themes'
import { foundationFits } from './foundation'

export interface ThemeStats {
  theme: ThemeId
  total: number
  /** Chưa học, đưa được vào phiên */
  fresh: number
  /** Chưa học nhưng không đưa được vào phiên: đang tạm ngưng, hoặc thiếu nghĩa và câu ví dụ */
  blocked: number
  /** Đang học (đã vào lịch ôn) */
  learning: number
  /** Đã thuộc: nhớ nghĩa, gõ đúng và nói được (trạng thái sẵn có của app) */
  mastered: number
  /** Đánh dấu đã biết (bài kiểm tra trình độ hoặc tự đánh dấu) */
  known: number
  /** Đang học và đã đến hạn ôn */
  due: number
}

export interface TopicOverview {
  /** Ngôn ngữ có từ ở bộ đang bật */
  languages: Language[]
  /** Cấp có từ ở bộ đang bật, của ngôn ngữ đang xem, từ dễ đến khó */
  levels: string[]
  themes: ThemeStats[]
  /** Từ ở cấp đang xem chưa thuộc chủ đề nào (vẫn học trong phiên chung) */
  unclassified: number
  /** Tổng số từ ở cấp đang xem */
  total: number
}

/** Từ thuộc các bộ đang bật (không tính từ đang chờ duyệt). */
export async function enabledWords(language?: Language): Promise<WordCard[]> {
  const enabled = new Set((await db.decks.toArray()).filter((d) => d.enabled).map((d) => d.id))
  const base = language ? db.words.where('language').equals(language) : db.words.toCollection()
  return base.filter((w) => enabled.has(w.deckId) && !w.inbox).toArray()
}

export function statsFor(words: readonly WordCard[], theme: ThemeId, now = new Date()): ThemeStats {
  const s: ThemeStats = { theme, total: 0, fresh: 0, blocked: 0, learning: 0, mastered: 0, known: 0, due: 0 }
  for (const w of words) {
    if (!themesOf(w).includes(theme)) continue
    s.total++
    const st = wordStatus(w)
    if (st === 'learning') s.learning++
    else if (st === 'mastered') s.mastered++
    else if (st === 'known') s.known++
    else if (isNewWord(w)) s.fresh++
    else s.blocked++
    if (w.srs && w.due && w.due <= now && !w.suspended) s.due++
  }
  return s
}

/**
 * Chủ đề đang ở đâu: 'done' = mọi từ đã học hoặc đã biết; 'blocked' = hết từ học được nhưng còn từ
 * chưa học đang tạm ngưng/thiếu điều kiện; 'open' = còn từ mới học được.
 * Không suy ra "đã học hết" chỉ từ fresh === 0.
 */
export function themeState(s: Pick<ThemeStats, 'fresh' | 'blocked'>): 'open' | 'blocked' | 'done' {
  return s.fresh > 0 ? 'open' : s.blocked > 0 ? 'blocked' : 'done'
}

/** Từ nền đề xuất có trong các bộ đang bật, hợp với cấp đang xem; theo lộ trình (tần suất). */
export async function foundationWords(language: Language, level?: string): Promise<WordCard[]> {
  const words = (await enabledWords(language)).filter((w) => foundationFits(w, level))
  return words.sort((a, b) => levelRank(a.level) - levelRank(b.level) || (a.frequencyRank ?? 1e9) - (b.frequencyRank ?? 1e9))
}

export async function topicOverview(language: Language, level?: string, now = new Date()): Promise<TopicOverview> {
  const all = await enabledWords()
  const languages = (['en', 'zh'] as const).filter((l) => all.some((w) => w.language === l))
  const own = all.filter((w) => w.language === language)
  const levels = [...new Set(own.map((w) => w.level))].sort((a, b) => levelRank(a) - levelRank(b) || a.localeCompare(b))
  const words = level ? own.filter((w) => w.level === level) : own
  return {
    languages,
    levels,
    themes: THEMES.map((t) => statsFor(words, t.id, now)),
    unclassified: words.filter((w) => themesOf(w).length === 0).length,
    total: words.length,
  }
}

/** Danh sách từ của một chủ đề ở ngôn ngữ/cấp đang chọn, theo lộ trình (tần suất). */
export async function themeWords(theme: ThemeId, language: Language, level?: string): Promise<WordCard[]> {
  const words = (await enabledWords(language)).filter((w) => (!level || w.level === level) && themesOf(w).includes(theme))
  return words.sort((a, b) => levelRank(a.level) - levelRank(b.level) || (a.frequencyRank ?? 1e9) - (b.frequencyRank ?? 1e9))
}
