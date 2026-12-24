/** Nguồn từ dùng chung cho các game: luôn là từ người chơi đang học, cùng cách chọn ở mọi game. */
import { db } from '@/db/db'
import type { Language } from '@/db/types'
import { isLeech } from '@/lib/status'
import { ROUND_WORDS, gameCandidates, pickBossWords } from './boss'

export const SOURCES = ['learning', 'today', 'leech', 'starred'] as const
export type Source = (typeof SOURCES)[number]
export const SOURCE_LABEL: Record<Source, string> = {
  learning: 'Từ đang học',
  today: 'Từ học hôm nay',
  leech: 'Từ hay quên',
  starred: 'Từ đã ghim',
}

/** picked: từ của nguồn đã chọn · learning: mọi từ đang học · all: cả kho cùng ngôn ngữ (chỉ để lấy đáp án nhiễu) */
export async function loadSource(lang: Language, source: Source) {
  const all = await db.words.where('language').equals(lang).toArray()
  const learning = all.filter((w) => !!w.srs && !w.suspended)
  let picked = learning
  if (source === 'today') {
    const start = new Date()
    start.setHours(0, 0, 0, 0)
    const logs = await db.reviews.where('at').aboveOrEqual(start).toArray()
    const ids = new Set(logs.filter((l) => l.cardType === 'word').map((l) => l.cardId))
    picked = learning.filter((w) => ids.has(w.id))
  } else if (source !== 'learning') picked = learning.filter((w) => (source === 'leech' ? isLeech(w) : !!w.starred))
  return { picked, learning, all }
}

/**
 * Từ cho một ván đánh trùm/phiêu lưu. Nguồn hẹp mà ít hơn 4 từ thì bù bằng từ đang học.
 * candidates: mọi từ của nguồn có thể đưa vào ván (rỗng nếu nguồn chưa đủ 4 từ).
 */
export async function loadGameWords(lang: Language, source: Source, limit = ROUND_WORDS) {
  const { picked, learning, all } = await loadSource(lang, source)
  const pick = (words: typeof all) => pickBossWords(words, Math.random, limit)
  const words = pick(picked)
  if (words.length) return { words, candidates: gameCandidates(picked), pool: all, toppedUp: false }
  const rest = pick(learning.filter((w) => !picked.includes(w)))
  const filled = pick([...picked, ...(rest.length ? rest.slice(0, 6) : learning)])
  return { words: filled, candidates: [], pool: all, toppedUp: filled.length > 0 && source !== 'learning' }
}
