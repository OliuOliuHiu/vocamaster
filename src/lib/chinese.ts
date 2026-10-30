/** Xử lý tiếng Trung: tách từ, đếm chữ Hán, so pinyin. */

const HAN = /\p{Script=Han}/u
const HAN_GLOBAL = /\p{Script=Han}/gu

let segmenter: Intl.Segmenter | undefined

/** Tách từ bằng Intl.Segmenter (chỉ giữ token là từ). */
export function segmentChinese(text: string): string[] {
  segmenter ??= new Intl.Segmenter('zh', { granularity: 'word' })
  const out: string[] = []
  for (const s of segmenter.segment(text)) if (s.isWordLike) out.push(s.segment)
  return out
}

export function countHanzi(text: string): number {
  return text.match(HAN_GLOBAL)?.length ?? 0
}

export function isHan(char: string): boolean {
  return HAN.test(char)
}

/**
 * Câu có chứa từ không. Từ nhiều chữ chỉ cần xuất hiện liên tục.
 * Từ 1 chữ phải là token riêng (tránh 的 khớp vào 目的), trừ khi token chứa nó
 * không phải từ có nghĩa trong từ điển — Intl.Segmenter hay gộp kiểu 我的, 你的.
 */
export function containsChineseWord(
  sentence: string,
  word: string,
  isDictionaryWord: (token: string) => boolean = () => true,
): boolean {
  if (!sentence.includes(word)) return false
  if ([...word].length > 1) return true
  return segmentChinese(sentence).some((t) => t === word || (t.includes(word) && !isDictionaryWord(t)))
}

/** Bỏ dấu thanh, khoảng trắng, chữ thường: "Nǐ hǎo" → "nihao". ü giữ thành "v". */
export function pinyinToneless(pinyin: string): string {
  return pinyin
    .normalize('NFD')
    .replace(/ü/g, 'v')
    .replace(/[̀-ͯ]/g, '')
    .replace(/ü/g, 'v')
    .replace(/[^a-z0-9v]/gi, '')
    .toLowerCase()
}

/** Chuẩn hóa pinyin có dấu để so sánh: bỏ khoảng trắng, dấu nháy, chữ thường. */
export function normalizePinyin(pinyin: string): string {
  return pinyin.normalize('NFC').toLowerCase().replace(/[\s'’·-]/g, '')
}

// ───────────── Thanh điệu ─────────────

const TONE_MARKS: Record<string, string[]> = {
  a: ['ā', 'á', 'ǎ', 'à'], e: ['ē', 'é', 'ě', 'è'], i: ['ī', 'í', 'ǐ', 'ì'],
  o: ['ō', 'ó', 'ǒ', 'ò'], u: ['ū', 'ú', 'ǔ', 'ù'], ü: ['ǖ', 'ǘ', 'ǚ', 'ǜ'],
}
const MARK_TO_TONE = new Map<string, [string, number]>()
for (const [v, marks] of Object.entries(TONE_MARKS)) marks.forEach((m, i) => MARK_TO_TONE.set(m, [v, i + 1]))

/** "hǎo" → { base: "hao", tone: 3 }; thanh nhẹ → tone 5. */
export function splitTone(syllable: string): { base: string; tone: number } {
  let tone = 5
  let base = ''
  for (const ch of syllable.normalize('NFC')) {
    const hit = MARK_TO_TONE.get(ch.toLowerCase())
    if (hit) {
      tone = hit[1]
      base += ch === ch.toLowerCase() ? hit[0] : hit[0].toUpperCase()
    } else base += ch
  }
  return { base, tone }
}

/** Đặt dấu thanh theo quy tắc: a/e trước, rồi "ou", rồi nguyên âm cuối. */
export function applyTone(base: string, tone: number): string {
  if (tone < 1 || tone > 4) return base
  const lower = base.toLowerCase()
  let idx = lower.search(/[ae]/)
  if (idx === -1) idx = lower.indexOf('ou')
  if (idx === -1) {
    for (let i = lower.length - 1; i >= 0; i--) {
      if ('iouü'.includes(lower[i])) {
        idx = i
        break
      }
    }
  }
  if (idx === -1) return base
  const v = lower[idx]
  const mark = TONE_MARKS[v][tone - 1]
  const out = base[idx] === v ? mark : mark.toUpperCase()
  return base.slice(0, idx) + out + base.slice(idx + 1)
}

/**
 * Các phương án sai thanh điệu cho bài "chọn đúng thanh điệu".
 * Đổi thanh của 1–2 âm tiết; không trả về đáp án đúng, không trùng nhau.
 */
export function toneVariants(pinyin: string, count: number, rng: () => number = Math.random): string[] {
  const syllables = pinyin.trim().split(/\s+/)
  const parts = syllables.map(splitTone)
  const out = new Set<string>()
  for (let attempt = 0; attempt < 60 && out.size < count; attempt++) {
    const changed = parts.map((p) => ({ ...p }))
    const edits = syllables.length > 1 && rng() < 0.5 ? 2 : 1
    for (let e = 0; e < edits; e++) {
      const i = Math.floor(rng() * changed.length)
      let t = 1 + Math.floor(rng() * 4)
      if (t === changed[i].tone) t = (t % 4) + 1
      changed[i].tone = t
    }
    const v = changed.map((p) => applyTone(p.base, p.tone)).join(' ')
    if (v !== syllables.join(' ')) out.add(v)
  }
  return [...out]
}

/** Pinyin số (CC-CEDICT) → có dấu: "jing1 yan4" → "jīng yàn", "lu:4" → "lǜ". */
export function numericToMarks(numeric: string): string {
  return numeric
    .trim()
    .split(/\s+/)
    .map((syl) => {
      const m = /^([a-zü:]+?)([1-5])?$/i.exec(syl.replace(/u:/gi, 'ü').replace(/v/g, 'ü'))
      if (!m) return syl
      return applyTone(m[1], Number(m[2] ?? 5))
    })
    .join(' ')
}
