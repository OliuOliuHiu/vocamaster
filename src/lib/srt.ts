/** Đọc phụ đề .srt (và .vtt đơn giản). Hàm thuần. */

export interface SubtitleCue {
  index: number
  /** "00:12:31" — mốc bắt đầu, bỏ phần mili giây */
  start: string
  end: string
  text: string
}

const TIME = /(\d{1,2}:\d{2}:\d{2})[,.]\d{1,3}\s*-->\s*(\d{1,2}:\d{2}:\d{2})[,.]\d{1,3}/

export function parseSubtitles(content: string): SubtitleCue[] {
  const blocks = content
    .replace(/^\uFEFF/, '')
    .replace(/\r\n?/g, '\n')
    .split(/\n{2,}/)
  const cues: SubtitleCue[] = []
  for (const block of blocks) {
    const lines = block.split('\n').map((l) => l.trim())
    const ti = lines.findIndex((l) => TIME.test(l))
    if (ti === -1) continue
    const [, start, end] = TIME.exec(lines[ti])!
    const text = lines
      .slice(ti + 1)
      .join(' ')
      .replace(/<[^>]+>/g, '') // thẻ <i>, <font>
      .replace(/\{\\[^}]*\}/g, '') // thẻ ASS {\an8}
      .replace(/^[-–]\s*/, '')
      .replace(/\s{2,}/g, ' ')
      .trim()
    if (text) cues.push({ index: cues.length + 1, start: start.padStart(8, '0'), end: end.padStart(8, '0'), text })
  }
  return cues
}
