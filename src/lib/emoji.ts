/** Gợi ý emoji theo từ khóa tiếng Anh (emojilib). */

export type EmojiData = Record<string, string[]>

let data: Promise<EmojiData> | null = null
export function loadEmojiData(): Promise<EmojiData> {
  data ??= import('emojilib').then((m) => (m.default ?? m) as unknown as EmojiData)
  return data
}

const STOP = new Set(['a', 'an', 'the', 'to', 'of', 'and', 'or', 'in', 'on', 'for', 'with', 'be', 'sth', 'sb', 'something', 'someone', 'etc'])

/** Từ khóa tiếng Anh từ một từ / định nghĩa ("to afford (sth)" → ["afford"]). */
export function emojiKeywords(...texts: (string | undefined)[]): string[] {
  const out: string[] = []
  for (const t of texts) {
    for (const w of (t ?? '').toLowerCase().replace(/\([^)]*\)/g, ' ').split(/[^a-z]+/)) {
      if (w.length > 1 && !STOP.has(w) && !out.includes(w)) out.push(w)
    }
  }
  return out
}

/** Xếp hạng emoji: khớp tên chính > khớp từ khóa; khớp từ khóa đầu tiên được ưu tiên. Hàm thuần. */
export function suggestEmojis(keywords: readonly string[], emojis: EmojiData, limit = 8): string[] {
  if (!keywords.length) return []
  const scored: [string, number][] = []
  for (const [emoji, words] of Object.entries(emojis)) {
    let score = 0
    keywords.forEach((k, i) => {
      const weight = 1 / (i + 1)
      const singular = k.endsWith('s') ? k.slice(0, -1) : k
      if (words[0] === k || words[0] === singular || words[0]?.split('_').includes(k)) score += 3 * weight
      else if (words.includes(k) || words.includes(singular)) score += 2 * weight
      else if (words.some((w) => w.split('_').includes(k))) score += 1 * weight
    })
    if (score > 0) scored.push([emoji, score])
  }
  return scored.sort((a, b) => b[1] - a[1]).slice(0, limit).map(([e]) => e)
}
