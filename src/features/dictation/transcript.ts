/**
 * Lời video do người học tự dán (không cần API key): bản chép lời copy từ YouTube,
 * file phụ đề .srt/.vtt, hoặc văn bản thường. Hàm thuần.
 */
import type { Language } from '@/lib/data-schema'
import { segmentChinese } from '@/lib/chinese'
import type { DictationLesson, DictationLevel } from './types'

export interface Cue {
  start?: number
  end?: number
  text: string
}

const SRT_TIME = /((?:\d{1,2}:)?\d{1,2}:\d{2}(?:[.,]\d{1,3})?)\s*-->\s*((?:\d{1,2}:)?\d{1,2}:\d{2}(?:[.,]\d{1,3})?)/
const CLOCK_LINE = /^\s*((?:\d{1,2}:)?\d{1,2}:\d{2})\s*$/
const CLOCK_INLINE = /^\s*((?:\d{1,2}:)?\d{1,2}:\d{2})\s+(.+)$/

function seconds(clock: string): number {
  const [hms, frac = '0'] = clock.replace(',', '.').split('.')
  return hms.split(':').reduce((acc, p) => acc * 60 + +p, 0) + +`0.${frac}`
}

/** Bỏ thẻ [Music], (Applause), dấu >>, thẻ HTML/VTT và khoảng trắng thừa */
export function cleanCaption(text: string): string {
  return text
    .replace(/<[^>]+>/g, '')
    .replace(/\[[^\]]*\]|\([^)]*(?:music|applause|laughter|nhạc|vỗ tay|cười|音乐|掌声|笑)[^)]*\)|（[^）]*）|♪+|&gt;&gt;|>>/gi, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim()
}

/** Nhận diện và đọc lời đã dán. `timed` = có mốc thời gian để phát đúng đoạn video. */
export function parseTranscript(raw: string): { cues: Cue[]; timed: boolean } {
  const lines = raw.replace(/\r/g, '').split('\n')
  const cues: Cue[] = []

  if (lines.some((l) => SRT_TIME.test(l))) {
    // SRT / VTT: mốc "a --> b", lời ở các dòng sau đến dòng trống
    let cur: Cue | null = null
    for (const line of lines) {
      const m = line.match(SRT_TIME)
      if (m) {
        if (cur?.text) cues.push(cur)
        cur = { start: seconds(m[1]), end: seconds(m[2]), text: '' }
      } else if (cur && line.trim() && !/^\d+$/.test(line.trim())) {
        cur.text = `${cur.text} ${line}`.trim()
      } else if (!line.trim() && cur) {
        if (cur.text) cues.push(cur)
        cur = null
      }
    }
    if (cur?.text) cues.push(cur)
  } else if (lines.some((l) => CLOCK_LINE.test(l) || CLOCK_INLINE.test(l))) {
    // Bản chép lời copy từ YouTube: "0:05" một dòng rồi lời, hoặc "0:05 lời" cùng dòng
    let cur: Cue | null = null
    for (const line of lines) {
      const only = line.match(CLOCK_LINE)
      const inline = line.match(CLOCK_INLINE)
      if (only || inline) {
        if (cur?.text) cues.push(cur)
        cur = { start: seconds((only ?? inline)![1]), text: inline ? inline[2] : '' }
      } else if (cur && line.trim()) cur.text = `${cur.text} ${line}`.trim()
    }
    if (cur?.text) cues.push(cur)
    // Không có mốc kết thúc: lấy mốc của đoạn sau
    cues.forEach((c, i) => (c.end = cues[i + 1]?.start ?? c.start! + 4))
  } else {
    // Văn bản thường: tách theo câu
    const text = raw.replace(/\s*\n+\s*/g, '\n')
    for (const part of text.split(/(?<=[.!?。！？…])\s+|\n/)) if (part.trim()) cues.push({ text: part.trim() })
    return { cues: dedupe(cues.map((c) => ({ ...c, text: cleanCaption(c.text) }))), timed: false }
  }

  return { cues: dedupe(cues.map((c) => ({ ...c, text: cleanCaption(c.text) }))), timed: cues.length > 0 }
}

/** Phụ đề tự động của YouTube lặp lại dòng trước: bỏ dòng rỗng và dòng trùng liền nhau */
function dedupe(cues: Cue[]): Cue[] {
  const out: Cue[] = []
  for (const c of cues) {
    if (!c.text) continue
    const prev = out.at(-1)
    if (prev && prev.text === c.text) {
      prev.end = c.end ?? prev.end
      continue
    }
    // Dòng mới bắt đầu bằng nguyên dòng trước (phụ đề cuộn): chỉ giữ phần mới
    if (prev && c.text.startsWith(prev.text + ' ') && prev.start !== undefined) {
      out.push({ ...c, start: prev.end ?? c.start, text: c.text.slice(prev.text.length + 1) })
      continue
    }
    out.push({ ...c })
  }
  return out
}

const units = (language: Language, text: string) =>
  language === 'zh' ? [...text].filter((ch) => /\p{Script=Han}/u.test(ch)).length : text.split(/\s+/).filter(Boolean).length

/**
 * Ghép các mẩu phụ đề thành câu vừa để chép: dừng ở dấu kết câu, hoặc khi đủ dài
 * (tiếng Anh ~10 từ, tiếng Trung ~14 chữ) hoặc kéo dài quá 7 giây.
 */
export function cuesToSentences(cues: Cue[], language: Language): Cue[] {
  const maxUnits = language === 'zh' ? 14 : 10
  const out: Cue[] = []
  let cur: Cue | null = null
  const join = (a: string, b: string) => (language === 'zh' ? a + b : `${a} ${b}`)
  for (const c of cues) {
    if (!cur) cur = { ...c }
    else {
      cur.text = join(cur.text, c.text)
      cur.end = c.end ?? cur.end
    }
    const long = units(language, cur.text) >= maxUnits
    const slow = cur.start !== undefined && cur.end !== undefined && cur.end - cur.start >= 7
    if (/[.!?。！？…]["'”’]?$/.test(cur.text) || long || slow) {
      out.push(cur)
      cur = null
    }
  }
  if (cur) out.push(cur)
  return out.filter((c) => units(language, c.text) > 0)
}

const STOP = new Set(
  'the a an and or but so to of in on at by for from with is am are was were be been it its this that these those i you he she we they me him her us them my your his our their what which who not do does did have has had will would can could just very really yeah okay oh um uh about there here then than'.split(' '),
)

/** Từ để che ở chế độ điền từ: từ dài nhất (tiếng Anh, bỏ từ chức năng) hoặc từ 2–4 chữ dài nhất (tiếng Trung). */
export function autoBlank(language: Language, text: string): string | undefined {
  if (language === 'zh') {
    const words = segmentChinese(text).filter((w) => /^\p{Script=Han}{2,4}$/u.test(w))
    const best = words.sort((a, b) => b.length - a.length)[0]
    return best ?? [...text].find((ch) => /\p{Script=Han}/u.test(ch))
  }
  const words = text.match(/[A-Za-z][A-Za-z'-]*/g) ?? []
  // Bằng độ dài thì lấy từ đứng sau (thường là từ nội dung: talk about sleep → sleep)
  const best = words.filter((w) => !STOP.has(w.toLowerCase())).reverse().sort((a, b) => b.length - a.length)[0]
  return best && best.length >= 3 ? best : undefined
}

/**
 * Dựng bài từ lời tự dán. Có mốc thời gian thì lấy các câu trong đoạn [startSec, startSec+length);
 * không có thì lấy từ đầu đến khi đủ độ dài (đọc bằng giọng máy).
 */
export function buildManualLesson(
  raw: string,
  o: {
    language: Language
    level: DictationLevel
    videoId: string | null
    startSec: number
    lengthSec: number
    title?: string
    now?: Date
    toPinyin?: (text: string) => string
  },
): { lesson: DictationLesson; timed: boolean } | { error: string } {
  const { cues, timed } = parseTranscript(raw)
  if (!cues.length) return { error: 'Chưa đọc được câu nào từ nội dung đã dán.' }
  let sentences = cuesToSentences(cues, o.language)
  const endSec = o.startSec + o.lengthSec
  if (timed) {
    sentences = sentences.filter((s) => s.start! >= o.startSec - 0.5 && s.start! < endSec)
    if (!sentences.length) return { error: 'Không có câu nào trong đoạn thời gian đã chọn. Kiểm tra lại "Bắt đầu từ".' }
  } else {
    let total = 0
    sentences = sentences.filter((s) => {
      if (total >= o.lengthSec) return false
      total += units(o.language, s.text) * (o.language === 'zh' ? 0.3 : 0.38) + 0.8
      return true
    })
  }
  const looksRight = sentences.some((s) => (o.language === 'zh' ? /\p{Script=Han}/u.test(s.text) : /[a-z]/i.test(s.text)))
  if (!looksRight) return { error: `Nội dung không giống ${o.language === 'zh' ? 'tiếng Trung' : 'tiếng Anh'}. Đổi ngôn ngữ ở trên nhé.` }

  const now = o.now ?? new Date()
  const first = sentences[0].text
  const useVideo = timed && o.videoId
  const lesson: DictationLesson = {
    id: `yt-${now.getTime().toString(36)}`,
    language: o.language,
    level: o.level,
    theme: 'leisure',
    kind: 'talk',
    title: o.title?.trim() || (first.length > 32 ? `${first.slice(0, 30)}…` : first),
    titleVi: useVideo ? 'Lời tự dán từ video' : 'Đoạn văn tự dán',
    vocab: [],
    names: [],
    lines: sentences.map((s) => {
      const blank = autoBlank(o.language, s.text)
      return {
        text: s.text,
        vi: '',
        ...(useVideo ? { start: s.start, end: s.end } : {}),
        ...(blank ? { blank } : {}),
        ...(o.language === 'zh' && o.toPinyin ? { pinyin: o.toPinyin(s.text) } : {}),
      }
    }),
    ...(useVideo
      ? { video: { id: o.videoId!, start: sentences[0].start!, end: sentences.at(-1)!.end ?? endSec, createdAt: now.toISOString() } }
      : {}),
  }
  return { lesson, timed: !!useVideo }
}
