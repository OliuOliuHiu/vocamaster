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
// Mốc dạng 0:05, 00:05, 1:02:03, [0:05], (0:05), [00:05.20] (LRC)
const CLOCK_LINE = /^\s*[[(]?((?:\d{1,2}:)?\d{1,2}:\d{2})(?:[.,]\d+)?[\])]?\s*$/
const CLOCK_INLINE = /^\s*[[(]?((?:\d{1,2}:)?\d{1,2}:\d{2})(?:[.,]\d+)?[\])]?\s*[-–|:]?\s+(.+)$|^\s*\[((?:\d{1,2}:)?\d{1,2}:\d{2})(?:[.,]\d+)?\](.+)$/
/** Dòng đọc mốc thời gian cho trình đọc màn hình mà YouTube chèn khi copy: "5 seconds", "1 phút, 5 giây" */
const DURATION_LINE = /^\s*(?:\d+\s*(?:giờ|phút|giây|hours?|minutes?|seconds?|小时|分钟|秒钟?)[,\s]*)+$/i

/**
 * Bảng chép lời copy thẳng từ YouTube dính liền mốc, câu đọc mốc và lời:
 * "1:061 minute, 6 secondsupdated announcements…", "0:1010 giâyXin chào".
 */
const GLUED = /^\s*((?:\d{1,2}:)?\d{1,2}:\d{2})(\d.*)$/
/** Dòng giao diện YouTube lẫn vào khi copy: tiêu đề chương, nút đồng bộ */
const UI_LINE = /^\s*(?:(?:chapter|chương|章节?)\s*\d+\s*[:：.].*|sync to video time|đồng bộ hóa với thời gian (?:của )?video|跟随视频时间)\s*$/i

/** Cách YouTube đọc mốc cho trình đọc màn hình, để cắt nó khỏi lời */
function spokenClock(total: number): string[] {
  const h = Math.floor(total / 3600)
  const m = Math.floor((total % 3600) / 60)
  const sec = total % 60
  const en = [h && `${h} hour${h === 1 ? '' : 's'}`, m && `${m} minute${m === 1 ? '' : 's'}`, sec && `${sec} second${sec === 1 ? '' : 's'}`].filter(Boolean)
  const vi = [h && `${h} giờ`, m && `${m} phút`, sec && `${sec} giây`].filter(Boolean)
  const zh = [h && `${h}小时`, m && `${m}分钟`, sec && `${sec}秒`].filter(Boolean)
  if (!total) return ['0 seconds', '0 giây', '0秒']
  return [en.join(', '), vi.join(', '), vi.join(' '), zh.join(''), zh.join(', ')]
}

/** "0:1010 secondsPart four" → ["0:10", "Part four"]; không đúng dạng thì null */
function unglue(line: string): [string, string] | null {
  const m = line.match(GLUED)
  if (!m) return null
  const said = spokenClock(Math.floor(seconds(m[1])))
    .sort((a, b) => b.length - a.length)
    .find((t) => m[2].startsWith(t))
  if (said) return [m[1], m[2].slice(said.length).trim()]
  // Cách đọc khác ("1 phút và 6 giây", "1分6秒"…): số đầu tiên phải khớp phần lớn nhất của mốc
  const loose = m[2].match(SPOKEN_LOOSE)
  if (!loose) return null
  const [h, mi, se] = clockParts(seconds(m[1]))
  const lead = +loose[0].match(/\d+/)![0]
  return lead === (h || mi || se) ? [m[1], m[2].slice(loose[0].length).trim()] : null
}

const SPOKEN_LOOSE = /^(?:\d+\s*(?:hours?|minutes?|seconds?|giờ|phút|giây|小时|分钟|分|秒钟|秒)\s*(?:,|và|and|又)?\s*)+/i
const clockParts = (t: number) => [Math.floor(t / 3600), Math.floor((t % 3600) / 60), Math.floor(t % 60)]

const clockText = (t: number) => {
  const [h, m, s] = clockParts(t)
  return h ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}` : `${m}:${String(s).padStart(2, '0')}`
}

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
  } else if (lines.some((l) => CLOCK_LINE.test(l) || CLOCK_INLINE.test(l) || unglue(l))) {
    // Bản chép lời copy từ YouTube: "0:05" một dòng rồi lời, hoặc "0:05 lời" cùng dòng
    let cur: Cue | null = null
    for (const line of lines) {
      if (DURATION_LINE.test(line) || UI_LINE.test(line)) continue
      const glued = unglue(line)
      if (glued) {
        if (cur?.text) cues.push(cur)
        cur = { start: seconds(glued[0]), text: glued[1] }
        continue
      }
      const only = line.match(CLOCK_LINE)
      const inline = only ? null : line.match(CLOCK_INLINE)
      if (only || inline) {
        if (cur?.text) cues.push(cur)
        const clock = only ? only[1] : (inline![1] ?? inline![3])
        cur = { start: seconds(clock), text: inline ? (inline[2] ?? inline[4]).trim() : '' }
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

// Tách câu theo dấu câu thật. Tiếng Anh cẩn thận với chữ viết tắt: "Mr. Lim", "9:30 p.m. Thursday".
const EN_END = /[.!?…]+["'”’)]*(?=\s|$)/g
const ZH_END = /[。！？!?…]+[”’」』)）]*/g
const EN_ABBR = /(?:^|\s)(?:mr|mrs|ms|dr|st|jr|sr|vs|no|approx|e\.g|i\.e|u\.s|u\.k)\.$/i
const EN_AMPM = /(?:^|\s)(?:\d{1,2}(?::\d{2})?\s*)?[ap]\.m\.$/i
/** Từ hay đứng đầu câu: sau "p.m." mà gặp từ này thì là hết câu */
const EN_STARTERS = new Set(
  'i we you he she it they there this that these those the a an our my your his her their please so and but if thank thanks now then let what when where why how who number questions question'.split(' '),
)

/** Vị trí (sau dấu câu) mà câu kết thúc trong một đoạn chữ */
function sentenceEnds(text: string, language: Language): number[] {
  const out: number[] = []
  for (const m of text.matchAll(language === 'zh' ? ZH_END : EN_END)) {
    const end = m.index! + m[0].length
    if (language === 'en') {
      const before = text.slice(0, end)
      const next = text.slice(end).trimStart()
      const nextWord = next.match(/^[\p{L}']+/u)?.[0] ?? ''
      if (EN_ABBR.test(before)) continue
      if (EN_AMPM.test(before) && next && !EN_STARTERS.has(nextWord.toLowerCase())) continue
      // "approx. two", "etc. and": chữ thường ngay sau dấu chấm thì chưa hết câu
      if (m[0].startsWith('.') && /^[a-z]/.test(next)) continue
    }
    out.push(end)
  }
  return out
}

interface Piece {
  text: string
  start?: number
  end?: number
  /** Mốc ước lượng (câu bắt đầu/kết thúc giữa một dòng phụ đề) */
  estStart: boolean
  estEnd: boolean
  /** Hết câu ở cuối mẩu này */
  closes: boolean
}

/** Cắt từng dòng phụ đề ở chỗ hết câu; giờ của mỗi mẩu ước lượng theo vị trí chữ trong dòng */
function piecesOf(cues: Cue[], language: Language): Piece[] {
  const pieces: Piece[] = []
  for (const c of cues) {
    const text = c.text.trim()
    if (!text) continue
    const cuts = sentenceEnds(text, language).filter((e) => e > 0)
    const at = (off: number) => (c.start !== undefined && c.end !== undefined ? c.start + ((c.end - c.start) * off) / text.length : undefined)
    let from = 0
    for (const cut of [...cuts, text.length]) {
      if (cut <= from) continue
      const part = text.slice(from, cut).trim()
      if (part) {
        pieces.push({
          text: part,
          start: from === 0 ? c.start : at(from),
          end: cut === text.length ? c.end : at(cut),
          estStart: from > 0,
          estEnd: cut < text.length,
          closes: cuts.includes(cut),
        })
      }
      from = cut
    }
  }
  return pieces
}

/** Độ dài câu khi tách lời video: tối thiểu, và tối đa khi gộp câu ngắn. Tiếng Trung tăng theo cấp. */
export function sentenceLimits(language: Language, level?: string): { min: number; max: number } {
  if (language === 'en') return { min: 6, max: 25 }
  if (level === 'HSK1' || level === 'HSK2' || !level) return { min: 5, max: 20 }
  if (level === 'HSK3' || level === 'HSK4') return { min: 7, max: 30 }
  return { min: 9, max: 35 }
}

type Draft = Cue & { estStart: boolean; estEnd: boolean }

/**
 * Ghép các dòng phụ đề thành câu để chép.
 * - Lời có dấu câu (bản chép lời YouTube, phụ đề chuẩn): nối các dòng rồi tách đúng ở dấu hết câu,
 *   vì YouTube ngắt dòng theo thời gian chứ không theo câu ("… Most of you are" / "still having trouble…").
 *   Câu ngắn hơn mức tối thiểu gộp với câu bên cạnh (cùng dòng thì gộp vào câu trước, không thì câu sau),
 *   miễn là gộp xong không quá mức tối đa. Câu dài bất thường thì cắt ở cuối một dòng phụ đề.
 * - Lời không có dấu câu (phụ đề tự động): ngắt khi đủ dài (tiếng Anh ~10 từ, tiếng Trung ~14 chữ) hoặc quá 7 giây.
 */
export function cuesToSentences(cues: Cue[], language: Language, level?: string): Cue[] {
  const pieces = piecesOf(cues, language)
  const total = pieces.reduce((n, p) => n + units(language, p.text), 0)
  const closes = pieces.filter((p) => p.closes).length
  const punctuated = closes > 0 && total / closes <= 40
  const { min, max } = sentenceLimits(language, level)
  const hardCut = punctuated ? (language === 'zh' ? 40 : 30) : language === 'zh' ? 14 : 10
  const join = (a: string, b: string) => (language === 'zh' ? a + b : `${a} ${b}`)
  const len = (d: Draft) => units(language, d.text)
  /**
   * Gộp hai câu được không: đủ ngắn, và câu sau bắt đầu không quá 20 giây sau câu trước
   * (mốc kết thúc của dòng phụ đề tính cả quãng lặng tới dòng sau nên không dùng được).
   */
  const fits = (a: Draft, b: Draft) => len(a) + len(b) <= max && (a.start === undefined || b.start === undefined || b.start - a.start <= 20)

  // 1. Tách câu
  const sents: Draft[] = []
  let cur: Draft | null = null
  pieces.forEach((p) => {
    if (!cur) cur = { text: p.text, start: p.start, end: p.end, estStart: p.estStart, estEnd: p.estEnd }
    else {
      cur.text = join(cur.text, p.text)
      cur.end = p.end ?? cur.end
      cur.estEnd = p.estEnd
    }
    const n = len(cur)
    if (punctuated ? p.closes || (!p.estEnd && n >= hardCut) : /[.!?。！？…]["'”’]?$/.test(cur.text) || n >= hardCut || (cur.start !== undefined && cur.end !== undefined && cur.end - cur.start >= 7)) {
      sents.push(cur)
      cur = null
    }
  })
  if (cur) sents.push(cur)

  // 2. Gộp câu ngắn (chỉ với lời có dấu câu; lời không dấu đã ngắt theo độ dài)
  const merge = (a: Draft, b: Draft): Draft => ({ text: join(a.text, b.text), start: a.start, end: b.end ?? a.end, estStart: a.estStart, estEnd: b.estEnd })
  const out: Draft[] = []
  if (!punctuated) out.push(...sents)
  else
    for (let i = 0; i < sents.length; i++) {
      let s = sents[i]
      const prev = () => out.at(-1)
      const fitsBack = () => !!prev() && fits(prev()!, s)
      // Cùng dòng với câu trước ("… give us a call. Thank you."): ưu tiên gộp vào câu trước
      if (len(s) < min && s.estStart && fitsBack()) {
        out[out.length - 1] = merge(prev()!, s)
        continue
      }
      while (len(s) < min && i + 1 < sents.length && fits(s, sents[i + 1])) s = merge(s, sents[++i])
      if (len(s) < min && fitsBack()) out[out.length - 1] = merge(prev()!, s)
      else out.push(s)
    }

  // Câu bắt đầu/kết thúc giữa dòng: giờ chỉ là ước lượng, nới ra một chút để không mất chữ
  return out
    .filter((c) => units(language, c.text) > 0)
    .map((c) => ({
      text: c.text,
      ...(c.start !== undefined ? { start: Math.max(0, c.start - (c.estStart ? 0.4 : 0)) } : {}),
      ...(c.end !== undefined ? { end: c.end + (c.estEnd ? 0.6 : 0) } : {}),
    }))
}

/** Từ chức năng: không chọn để che */
export const STOP = new Set(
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
  const looksRight = cues.some((c) => (o.language === 'zh' ? /\p{Script=Han}/u.test(c.text) : /[a-z]/i.test(c.text)))
  if (!looksRight) return { error: `Lời đã dán không giống ${o.language === 'zh' ? 'tiếng Trung' : 'tiếng Anh'}. Đổi ngôn ngữ ở trên nhé.` }
  let sentences = cuesToSentences(cues, o.language, o.level)
  const endSec = o.startSec + o.lengthSec
  if (timed) {
    const all = sentences
    sentences = sentences.filter((s) => s.start! >= o.startSec - 0.5 && s.start! < endSec)
    if (!sentences.length)
      return {
        error: all.length
          ? `Không có câu nào trong đoạn đã chọn: lời em dán có mốc từ ${clockText(all[0].start!)} đến ${clockText(all.at(-1)!.start!)}. Kiểm tra lại "Bắt đầu từ".`
          : `Không có câu ${o.language === 'zh' ? 'tiếng Trung' : 'tiếng Anh'} nào trong lời đã dán. Đổi ngôn ngữ ở trên nhé.`,
      }
  } else {
    let total = 0
    sentences = sentences.filter((s) => {
      if (total >= o.lengthSec) return false
      total += units(o.language, s.text) * (o.language === 'zh' ? 0.3 : 0.38) + 0.8
      return true
    })
  }

  const now = o.now ?? new Date()
  const first = sentences[0].text
  // Có link mà lời không có mốc: vẫn gắn video, người học canh giờ trong bài (bấm khi mỗi câu bắt đầu)
  const useVideo = !!o.videoId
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
        ...(timed && useVideo ? { start: s.start, end: s.end } : {}),
        ...(blank ? { blank } : {}),
        ...(o.language === 'zh' && o.toPinyin ? { pinyin: o.toPinyin(s.text) } : {}),
      }
    }),
    ...(useVideo
      ? {
          video: timed
            ? { id: o.videoId!, start: sentences[0].start!, end: sentences.at(-1)!.end ?? endSec, createdAt: now.toISOString() }
            : { id: o.videoId!, start: o.startSec, end: o.startSec, createdAt: now.toISOString() },
        }
      : {}),
  }
  return { lesson, timed }
}
