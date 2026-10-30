/**
 * Chấm bài nói: so câu máy nghe được với câu đúng. Hàm thuần.
 * Lưu ý: chỉ kiểm tra NÓI ĐÚNG TỪ, chưa chấm chuẩn phát âm và thanh điệu.
 */
import type { Language } from '@/lib/data-schema'
import { pinyinToneless } from '@/lib/chinese'
import { alignTokens, alignmentScore, isNearMiss, normalizeChineseChars, normalizeEnglishWords, type AlignOp } from '../study/answers'
import type { Rating } from '../study/ladder'

// ───────────── Số: máy nhận dạng hay trả về chữ số ("10 minutes", "十分钟" → "10分钟") ─────────────

const EN_ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve',
  'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen']
const EN_TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety']

export function englishNumberWords(n: number): string[] {
  if (n < 20) return [EN_ONES[n]]
  if (n < 100) return n % 10 ? [EN_TENS[Math.floor(n / 10)], EN_ONES[n % 10]] : [EN_TENS[n / 10]]
  if (n < 1000) {
    const rest = n % 100
    return [EN_ONES[Math.floor(n / 100)], 'hundred', ...(rest ? englishNumberWords(rest) : [])]
  }
  return [String(n)]
}

const ZH_DIGITS = '零一二三四五六七八九'

export function chineseNumber(n: number): string {
  if (n < 10) return ZH_DIGITS[n]
  if (n < 20) return '十' + (n % 10 ? ZH_DIGITS[n % 10] : '')
  if (n < 100) return ZH_DIGITS[Math.floor(n / 10)] + '十' + (n % 10 ? ZH_DIGITS[n % 10] : '')
  if (n < 1000) {
    const rest = n % 100
    return ZH_DIGITS[Math.floor(n / 100)] + '百' + (rest === 0 ? '' : rest < 10 ? '零' + ZH_DIGITS[rest] : chineseNumber(rest).replace(/^十/, '一十'))
  }
  return String(n)
}

/**
 * Máy nhận dạng hay bỏ dấu nháy ("lets", "im", "dont"). Áp dụng cho CẢ câu đúng lẫn câu nghe được,
 * nên kể cả từ trùng chữ (lets, ill, well…) cũng được chuẩn hóa giống nhau ở hai bên.
 */
const NO_APOSTROPHE: Record<string, string> = {
  im: 'i am', ive: 'i have', ill: 'i will', id: 'i would', youre: 'you are', youve: 'you have', youll: 'you will',
  theyre: 'they are', weve: 'we have', thats: 'that is', whats: 'what is', wheres: 'where is', lets: 'let us',
  dont: 'do not', doesnt: 'does not', didnt: 'did not', cant: 'can not', isnt: 'is not', arent: 'are not',
  wasnt: 'was not', werent: 'were not', havent: 'have not', hasnt: 'has not', couldnt: 'could not',
  wouldnt: 'would not', shouldnt: 'should not', wont: 'will not', hes: 'he is', shes: 'she is',
}

export function normalizeSpokenEnglish(text: string): string[] {
  return normalizeEnglishWords(text.replace(/(\d+)%/g, '$1 percent')).flatMap((t) => {
    if (/^\d+$/.test(t) && Number(t) < 1000) return englishNumberWords(Number(t))
    return (NO_APOSTROPHE[t] ?? t).split(' ')
  })
}

export function normalizeSpokenChinese(text: string): string[] {
  return normalizeChineseChars(text.replace(/\d+/g, (d) => (Number(d) < 1000 ? chineseNumber(Number(d)) : d)))
}

// ───────────── Chấm ─────────────

/** Chữ Hán kèm pinyin (theo ngữ cảnh câu) — do pinyin-pro cung cấp ở phía app. */
export type CharPinyin = (text: string) => { ch: string; py: string }[]

export interface SpeechScore {
  /** 0..1 */
  score: number
  ops: AlignOp[]
  /** Chữ nói đúng âm nhưng máy ghi thành chữ khác (đồng âm) — vẫn tính đúng */
  homophones: { expected: string; actual: string }[]
}

export function scoreSpeech(language: Language, expected: string, transcript: string, charPinyin?: CharPinyin): SpeechScore {
  if (language === 'en') {
    const ops = alignTokens(normalizeSpokenEnglish(expected), normalizeSpokenEnglish(transcript), (e, a) =>
      e === a ? 'exact' : isNearMiss(e, a) ? 'near' : false,
    )
    return { score: alignmentScore(ops), ops, homophones: [] }
  }
  // Tiếng Trung: token = "chữ|pinyin không dấu"; cùng chữ → đúng, khác chữ cùng âm → đồng âm (đúng)
  const tokens = (text: string) => {
    const chars = normalizeSpokenChinese(text)
    if (!charPinyin) return chars.map((c) => `${c}|`)
    const py = charPinyin(chars.join(''))
    return chars.map((c, i) => `${c}|${pinyinToneless(py[i]?.py ?? '')}`)
  }
  const split = (t: string) => t.split('|') as [string, string]
  const raw = alignTokens(tokens(expected), tokens(transcript), (e, a) => {
    const [ec, ep] = split(e)
    const [ac, ap] = split(a)
    if (ec === ac) return 'exact'
    return ep && ep === ap ? 'near' : false
  })
  const homophones: SpeechScore['homophones'] = []
  const ops = raw.map((o): AlignOp => {
    if (o.type === 'match') {
      const op = { ...o, expected: split(o.expected)[0], actual: split(o.actual)[0] }
      if (o.near) homophones.push({ expected: op.expected, actual: op.actual })
      return op
    }
    if (o.type === 'sub') return { ...o, expected: split(o.expected)[0], actual: split(o.actual)[0] }
    if (o.type === 'missing') return { ...o, expected: split(o.expected)[0] }
    return { ...o, actual: split(o.actual)[0] }
  })
  return { score: alignmentScore(ops), ops, homophones }
}

/** Máy nhận dạng trả nhiều phương án — lấy phương án khớp nhất. */
export function bestOfAlternatives(language: Language, expected: string, alternatives: readonly string[], charPinyin?: CharPinyin) {
  let best: (SpeechScore & { transcript: string }) | null = null
  for (const alt of alternatives) {
    const r = scoreSpeech(language, expected, alt, charPinyin)
    if (!best || r.score > best.score) best = { ...r, transcript: alt }
  }
  return best ?? { ...scoreSpeech(language, expected, '', charPinyin), transcript: '' }
}

/** Dùng gợi ý thì giảm điểm tối đa: mức 1 → 90%, mức 2 → 80%, mức 3 → 70%. */
export function applyHintCap(score: number, hintLevel: number): number {
  const cap = [1, 0.9, 0.8, 0.7][Math.min(3, Math.max(0, hintLevel))]
  return Math.min(score, cap)
}

/** <50% Quên · 50–79% Khó · 80–94% Được · ≥95% không gợi ý → Dễ. */
export function ratingFromSpeech(score: number, hintUsed: boolean): Rating {
  if (score < 0.5) return 1
  if (score < 0.8) return 2
  if (score < 0.95 || hintUsed) return 3
  return 4
}

/**
 * Gợi ý theo cấp: 1 → số từ/chữ, 2 → chữ cái đầu mỗi từ (zh: 2 chữ đầu), 3 → nửa câu đầu.
 */
export function speechHint(language: Language, text: string, level: number): string | null {
  if (level <= 0) return null
  const body = text.replace(/[.!?…。！？~～]+$/u, '')
  if (language === 'en') {
    const words = body.split(/\s+/).filter(Boolean)
    if (level === 1) return `${words.length} từ`
    if (level === 2) return words.map((w) => w.replace(/^([^A-Za-z]*[A-Za-z]).*$/, '$1…')).join(' ')
    return words.slice(0, Math.ceil(words.length / 2)).join(' ') + ' …'
  }
  const chars = [...body].filter((c) => /\p{Script=Han}/u.test(c))
  if (level === 1) return `${chars.length} chữ`
  if (level === 2) return chars.slice(0, 2).join('') + '…'
  return chars.slice(0, Math.ceil(chars.length / 2)).join('') + '…'
}
