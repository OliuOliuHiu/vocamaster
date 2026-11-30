/** Chọn bộ khởi đầu cho người mới. Hàm thuần. */
import type { Language } from '@/db/types'
import type { ManifestDeck } from '@/db/importer'

const ORDER: Record<Language, string[]> = {
  en: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
  zh: ['HSK1', 'HSK2', 'HSK3', 'HSK4', 'HSK5', 'HSK6'],
}

/** Các bộ từ có sẵn của một ngôn ngữ, từ dễ đến khó (bỏ bộ bổ sung ngoài thang cấp). */
export function levelLadder(decks: readonly ManifestDeck[], language: Language): ManifestDeck[] {
  const order = ORDER[language]
  return decks.filter((d) => d.language === language && order.includes(d.level)).sort((a, b) => order.indexOf(a.level) - order.indexOf(b.level))
}

/** Bộ bắt đầu (dễ nhất) và bộ kế tiếp, để mở khi người học đã nắm hết bộ đầu. */
export function starterPlan(decks: readonly ManifestDeck[], language: Language): { starter?: ManifestDeck; next?: ManifestDeck } {
  const ladder = levelLadder(decks, language)
  return { starter: ladder[0], next: ladder[1] }
}
