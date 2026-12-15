/**
 * Kiểm tra tự động mọi bài chép chính tả trong public/data/dictation (chạy cùng `make test`).
 *  - đúng schema, id không trùng, id khớp ngôn ngữ + cấp
 *  - phần bị che (blank) nằm trong câu
 *  - tiếng Trung: mỗi chữ Hán đúng một âm tiết pinyin, và âm tiết đó là một cách đọc của chữ (bỏ thanh)
 *  - độ phủ từ vựng: ≥ 90% chữ/từ không vượt cấp của bài (bỏ qua tên riêng)
 *    Tiếng Trung: tách tham lam theo danh sách HSK đến cấp bài. Tiếng Anh: từ thuộc danh sách cấp cao hơn là vượt cấp.
 *    Chỉ cảnh báo với tiếng Anh và cấp chưa đủ danh sách (HSK5–6). Xem cảnh báo khi viết bài mới.
 */
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { pinyin } from 'pinyin-pro'
import { isHan, pinyinToneless } from '@/lib/chinese'
import { englishWordForms, tokenizeEnglish } from '@/lib/english'
import { normalizeEnglishWords } from '@/features/study/answers'
import { DictationFileSchema, levelsOf, type DictationLesson } from './types'

const DATA = join(__dirname, '../../../public/data')
const readJson = (p: string) => JSON.parse(readFileSync(join(DATA, p), 'utf8'))
const MIN_COVERAGE = 0.9

const files = {
  zh: DictationFileSchema.parse(readJson('dictation/zh.json')),
  en: DictationFileSchema.parse(readJson('dictation/en.json')),
}
const all = [...files.zh.lessons, ...files.en.lessons]

interface ListWord {
  word: string
  level: string
  pos?: string[]
}

const zhWords: ListWord[] = [...['hsk1', 'hsk2', 'hsk3', 'hsk4'].flatMap((f) => readJson(`zh/${f}.json`)), ...readJson('zh/hsk-extra.json')]
const enWords: ListWord[] = ['A2', 'B1', 'B2', 'C1'].flatMap((f) => readJson(`en/${f}.json`))

const levelIndex = (lesson: DictationLesson) => levelsOf(lesson.language).indexOf(lesson.level)
const LIGHT = new Set(['HSK5', 'HSK6'])

function knownZh(level: string): Set<string> {
  const upTo = Number(level.replace('HSK', ''))
  return new Set(zhWords.filter((w) => Number(w.level.replace('HSK', '')) <= upTo || (upTo >= 6 && /HSK7/.test(w.level))).map((w) => w.word))
}

/**
 * Dạng từ theo cấp thấp nhất xuất hiện. Danh sách tiếng Anh của app bắt đầu từ A2 (từ A1 được
 * bỏ vì coi là đã biết), nên từ không có trong danh sách nào được tính là cơ bản (A1).
 */
const EN_ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']
const enLowest = new Map<string, number>()
for (const w of enWords) {
  const rank = EN_ORDER.indexOf(w.level)
  for (const t of tokenizeEnglish(w.word))
    for (const f of englishWordForms(t, t === w.word.toLowerCase() ? (w.pos ?? []) : [])) enLowest.set(f, Math.min(enLowest.get(f) ?? 99, rank))
}

/** Tỉ lệ chữ Hán nằm trong một từ đã biết (tách tham lam từ dài nhất). */
function zhCoverage(lesson: DictationLesson): { ratio: number; unknown: string[] } {
  const known = knownZh(lesson.level)
  for (const n of lesson.names) known.add(n)
  let total = 0
  let ok = 0
  const unknown: string[] = []
  for (const line of lesson.lines) {
    const chars = [...line.text]
    for (let i = 0; i < chars.length; ) {
      if (!isHan(chars[i])) {
        i++
        continue
      }
      let len = 0
      for (let n = Math.min(6, chars.length - i); n >= 1; n--) {
        if (known.has(chars.slice(i, i + n).join(''))) {
          len = n
          break
        }
      }
      if (len) {
        total += len
        ok += len
        i += len
      } else {
        total++
        unknown.push(chars[i])
        i++
      }
    }
  }
  return { ratio: total ? ok / total : 1, unknown }
}

function enCoverage(lesson: DictationLesson): { ratio: number; unknown: string[] } {
  const max = EN_ORDER.indexOf(lesson.level)
  const names = new Set(lesson.names.flatMap((n) => normalizeEnglishWords(n)))
  let total = 0
  let ok = 0
  const unknown: string[] = []
  for (const line of lesson.lines) {
    for (const t of normalizeEnglishWords(line.text)) {
      if (names.has(t) || /^\d+$/.test(t)) continue
      total++
      if ((enLowest.get(t) ?? 0) <= max) ok++
      else unknown.push(`${t} (${EN_ORDER[enLowest.get(t)!]})`)
    }
  }
  return { ratio: total ? ok / total : 1, unknown }
}

describe('dữ liệu chép chính tả', () => {
  it('id không trùng, đúng ngôn ngữ và cấp', () => {
    expect(new Set(all.map((l) => l.id)).size).toBe(all.length)
    for (const [lang, file] of Object.entries(files)) {
      expect(file.language).toBe(lang)
      for (const l of file.lessons) {
        expect(l.language, l.id).toBe(lang)
        expect(levelIndex(l), l.id).toBeGreaterThanOrEqual(0)
        expect(l.id.startsWith(`${lang}-${l.level.toLowerCase()}-`), `${l.id} phải bắt đầu bằng ${lang}-${l.level.toLowerCase()}-`).toBe(true)
      }
    }
  })

  it.each(all.map((l) => [l.id, l] as const))('%s: câu hợp lệ', (_id, lesson) => {
    const hasB = lesson.lines.some((l) => l.speaker === 'B')
    if (lesson.kind === 'dialogue') expect(hasB, 'hội thoại cần cả người nói A và B').toBe(true)
    for (const line of lesson.lines) {
      expect(line.text.trim(), 'câu rỗng').not.toBe('')
      expect(line.vi.trim(), `thiếu nghĩa: ${line.text}`).not.toBe('')
      if (line.blank) expect(line.text.includes(line.blank), `blank “${line.blank}” không có trong “${line.text}”`).toBe(true)
      if (lesson.language === 'zh') {
        const han = [...line.text].filter(isHan)
        const syl = (line.pinyin ?? '').split(/\s+/).filter(Boolean)
        expect(syl.length, `số âm tiết ≠ số chữ Hán: ${line.text}`).toBe(han.length)
        // Mỗi âm tiết phải là một cách đọc của đúng chữ đó (chữ đa âm: 地 de/dì, 得 de/dé/děi…)
        const wrong = han
          .map((c, i) => [c, syl[i]] as const)
          .filter(([c, s]) => !pinyin(c, { multiple: true, type: 'array', toneType: 'none' }).map(pinyinToneless).includes(pinyinToneless(s ?? '')))
        expect(wrong, `pinyin không phải cách đọc của chữ ở “${line.text}”`).toEqual([])
      } else {
        expect(line.pinyin, 'tiếng Anh không có pinyin').toBeUndefined()
      }
    }
  })

  it.each(all.map((l) => [l.id, l] as const))('%s: từ vựng vừa cấp', (_id, lesson) => {
    const { ratio, unknown } = lesson.language === 'zh' ? zhCoverage(lesson) : enCoverage(lesson)
    const note = `${lesson.id} (${lesson.level}) phủ ${(ratio * 100).toFixed(0)}%, ngoài danh sách: ${[...new Set(unknown)].join(', ')}`
    if (ratio < 0.95) console.warn(note)
    // Tiếng Anh chỉ cảnh báo: danh sách thiếu A1 và ghi nghĩa hiếm ở cấp cao (very B2, good B2)
    if (lesson.language === 'zh' && !LIGHT.has(lesson.level)) expect(ratio, note).toBeGreaterThanOrEqual(MIN_COVERAGE)
  })
})
