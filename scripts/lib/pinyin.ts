import { pinyin } from 'pinyin-pro'
import { normalizePinyin, pinyinToneless } from '../../src/lib/chinese'

/**
 * Từ nhi hóa (这儿, 一点儿…): pinyin-pro đọc 儿 thành âm riêng "ér". Với các từ trong danh sách này,
 * âm của chữ 儿 cuối từ được thay bằng "r" (như pinyin nguồn "zhè r"); 女儿, 儿子… không bị đụng tới.
 */
export function erhuaWords(entries: { word: string; pinyin?: string }[]): Set<string> {
  const last = (p?: string) => p?.trim().split(/\s+/).pop() ?? ''
  // Âm tiết cuối đúng là "r" ("zhè r") hoặc dạng gộp "yǒujìnr5"; "nǚ ér" (女儿) không phải nhi hóa
  return new Set(entries.filter((e) => [...e.word].length > 1 && e.word.endsWith('儿') && (last(e.pinyin) === 'r' || /r5$/.test(last(e.pinyin)))).map((e) => e.word))
}

function patchErhua(text: string, py: string[], erhua: ReadonlySet<string>) {
  for (const w of erhua) {
    for (let i = text.indexOf(w); i !== -1; i = text.indexOf(w, i + 1)) py[[...text.slice(0, i)].length + [...w].length - 1] = 'r'
  }
}

/** Âm đọc (từng âm tiết) của `word` tại mọi vị trí trong câu, theo pinyin-pro (không biến điệu). */
export function syllablesInSentence(sentence: string, word: string, erhua: ReadonlySet<string> = new Set()): string[][] {
  const chars = pinyin(sentence, { type: 'all', toneSandhi: false })
  const py = chars.map((c) => c.pinyin)
  patchErhua(chars.map((c) => c.origin).join(''), py, erhua)
  chars.forEach((c, i) => (c.pinyin = py[i]))
  const text = chars.map((c) => c.origin).join('')
  const len = [...word].length
  const found: string[][] = []
  for (let i = text.indexOf(word); i !== -1; i = text.indexOf(word, i + 1)) {
    const start = [...text.slice(0, i)].length
    found.push(chars.slice(start, start + len).map((c) => normalizePinyin(c.pinyin)))
  }
  return found
}

/** Như syllablesInSentence nhưng nối thành chuỗi: "jīngyàn". */
export function readingsInSentence(sentence: string, word: string): string[] {
  return syllablesInSentence(sentence, word).map((s) => s.join(''))
}

/**
 * Âm đọc trong câu có khớp pinyin nguồn không. Âm tiết thanh nhẹ ở nguồn ("ài ren")
 * khớp với mọi thanh vì pinyin-pro hay đọc thành thanh gốc (àirén).
 */
export function matchesSourcePinyin(source: string, syllables: string[]): boolean {
  const src = source.trim().split(/\s+/).map(normalizePinyin)
  if (src.length !== syllables.length) {
    // Nguồn viết gộp kiểu "yǒujìnr5"/"xiàohuar5" (số 5 = âm cuối thanh nhẹ): so bỏ số 5; có thanh nhẹ thì so không dấu
    const joined = normalizePinyin(source).replace(/5$/, '')
    return joined === syllables.join('') || (/5$/.test(source.trim()) && pinyinToneless(joined) === pinyinToneless(syllables.join('')))
  }
  return src.every((s, i) => s === syllables[i] || (pinyinToneless(s) === s && pinyinToneless(syllables[i]) === s))
}

/** Pinyin có dấu để hiển thị cho cả câu (có biến điệu 一/不 như khi nói). */
export function sentencePinyin(text: string, erhua: ReadonlySet<string> = new Set()): string {
  let out = pinyin(text, { nonZh: 'consecutive' })
  if ([...erhua].some((w) => text.includes(w))) {
    // Tách theo từng chữ (giữ biến điệu), sửa âm 儿, rồi ghép lại như pinyin-pro: chữ Hán cách nhau, chữ khác viết liền
    const chars = pinyin(text, { type: 'all' })
    const py = chars.map((c) => c.pinyin)
    patchErhua(chars.map((c) => c.origin).join(''), py, erhua)
    const tokens: string[] = []
    chars.forEach((c, i) => {
      if (c.isZh || !tokens.length || chars[i - 1].isZh) tokens.push(c.isZh ? py[i] : c.origin)
      else tokens[tokens.length - 1] += c.origin
    })
    out = tokens.join(' ')
  }
  // Bỏ khoảng trắng trước dấu câu: "lái de ?" → "lái de?"
  return out.replace(/\s+([，。？！、；：,.?!;:…])/g, '$1')
}
