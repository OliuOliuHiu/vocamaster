import { pinyin } from 'pinyin-pro'
import { normalizePinyin, pinyinToneless } from '../../src/lib/chinese'

/** Âm đọc (từng âm tiết) của `word` tại mọi vị trí trong câu, theo pinyin-pro (không biến điệu). */
export function syllablesInSentence(sentence: string, word: string): string[][] {
  const chars = pinyin(sentence, { type: 'all', toneSandhi: false })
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
  if (src.length !== syllables.length) return normalizePinyin(source) === syllables.join('')
  return src.every((s, i) => s === syllables[i] || (pinyinToneless(s) === s && pinyinToneless(syllables[i]) === s))
}

/** Pinyin có dấu để hiển thị cho cả câu (có biến điệu 一/不 như khi nói). */
export function sentencePinyin(text: string): string {
  // Bỏ khoảng trắng trước dấu câu: "lái de ?" → "lái de?"
  return pinyin(text, { nonZh: 'consecutive' }).replace(/\s+([，。？！、；：,.?!;:…])/g, '$1')
}
