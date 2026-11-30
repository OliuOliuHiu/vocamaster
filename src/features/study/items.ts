/** Mã hóa danh sách thẻ vào URL phiên học (ôn lại thẻ sai, Ôn ngay). */
import type { CardType } from '@/db/types'

export function encodeItems(items: { cardType: CardType; id: string }[]) {
  return items.map((i) => `${i.cardType === 'word' ? 'w' : 's'}:${encodeURIComponent(i.id)}`).join(',')
}

export function decodeItems(raw: string) {
  return raw
    .split(',')
    .filter(Boolean)
    .map((t) => ({ cardType: (t.startsWith('s:') ? 'sentence' : 'word') as CardType, id: decodeURIComponent(t.slice(2)) }))
}

/** Ôn ngay: luyện tự do một từ cùng các câu của nó — không đổi bậc, không đổi lịch ôn. */
export const practiceHref = (items: { cardType: CardType; id: string }[]) => `/learn/session?mode=practice&cards=${encodeItems(items)}`
