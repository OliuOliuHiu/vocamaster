import { describe, expect, it } from 'vitest'
import { buildVideoLesson, formatClock, parseClock, parseStartTime, parseYouTubeId } from './youtube'
import type { AiVideoTranscript } from '@/lib/ai'

describe('parseYouTubeId', () => {
  it('nhận mọi kiểu link YouTube', () => {
    const id = 'dQw4w9WgXcQ'
    for (const url of [
      `https://www.youtube.com/watch?v=${id}`,
      `https://m.youtube.com/watch?v=${id}&t=30s`,
      `youtube.com/watch?feature=share&v=${id}`,
      `https://youtu.be/${id}?si=abc`,
      `https://www.youtube.com/shorts/${id}`,
      `https://www.youtube.com/embed/${id}`,
      `https://www.youtube.com/live/${id}?feature=share`,
      id,
    ])
      expect(parseYouTubeId(url), url).toBe(id)
  })
  it('không phải link YouTube → null', () => {
    expect(parseYouTubeId('https://vimeo.com/123456')).toBeNull()
    expect(parseYouTubeId('https://www.youtube.com/@channel')).toBeNull()
    expect(parseYouTubeId('xin chào')).toBeNull()
  })
})

describe('thời gian', () => {
  it('đọc mốc bắt đầu trong link', () => {
    expect(parseStartTime('https://youtu.be/dQw4w9WgXcQ?t=95')).toBe(95)
    expect(parseStartTime('https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=1m30s')).toBe(90)
    expect(parseStartTime('https://www.youtube.com/watch?v=dQw4w9WgXcQ')).toBeNull()
  })
  it('phút:giây ↔ giây', () => {
    expect(parseClock('1:05')).toBe(65)
    expect(parseClock('90')).toBe(90)
    expect(parseClock('1:02:03')).toBe(3723)
    expect(parseClock('abc')).toBeNull()
    expect(formatClock(65)).toBe('1:05')
    expect(formatClock(3723)).toBe('1:02:03')
  })
})

const transcript = (over: Partial<AiVideoTranscript> = {}): AiVideoTranscript => ({
  hasSpeech: true,
  title: 'Morning routine',
  titleVi: 'Thói quen buổi sáng',
  level: 'b1',
  theme: 'home',
  lines: [
    { start: 64, end: 66.5, text: 'I wake up at six.', vi: 'Tôi dậy lúc sáu giờ.', blank: 'wake up' },
    { start: 61, end: 63, text: 'Good morning, everyone!', vi: 'Chào buổi sáng mọi người!', blank: 'missing' },
    { start: 67, end: 66, text: 'Then I make coffee.', vi: 'Rồi tôi pha cà phê.', blank: 'coffee' },
    { start: 70, end: 71, text: '   ', vi: '', blank: '' },
  ],
  ...over,
})

describe('buildVideoLesson', () => {
  const base = { videoId: 'dQw4w9WgXcQ', language: 'en' as const, startSec: 60, endSec: 180, now: new Date(2026, 11, 15) }

  it('sắp theo thời gian, bỏ câu rỗng, sửa mốc sai, giữ từ che hợp lệ', () => {
    const l = buildVideoLesson(transcript(), base)!
    expect(l.lines.map((x) => x.text)).toEqual(['Good morning, everyone!', 'I wake up at six.', 'Then I make coffee.'])
    expect(l.lines[0].blank).toBeUndefined()
    expect(l.lines[1].blank).toBe('wake up')
    expect(l.lines[2].end).toBeGreaterThan(l.lines[2].start!)
    expect(l.level).toBe('B1')
    expect(l.theme).toBe('home')
    expect(l.video).toMatchObject({ id: 'dQw4w9WgXcQ', start: 60, end: 180 })
    expect(l.id).toMatch(/^yt-[a-z0-9]+$/)
  })

  it('mốc tính từ đầu đoạn cắt → cộng thêm điểm bắt đầu', () => {
    const t = transcript({ lines: [{ start: 1, end: 3, text: 'Hello there.', vi: 'Chào.', blank: 'there' }] })
    expect(buildVideoLesson(t, base)!.lines[0]).toMatchObject({ start: 61, end: 63 })
  })

  it('không có lời nói → null', () => {
    expect(buildVideoLesson(transcript({ hasSpeech: false }), base)).toBeNull()
    expect(buildVideoLesson(transcript({ lines: [] }), base)).toBeNull()
  })

  it('tiếng Trung: thêm pinyin, cấp lạ rơi về mặc định', () => {
    const t = transcript({ level: 'advanced', lines: [{ start: 61, end: 62, text: '你好！', vi: 'Xin chào!', blank: '你好' }] })
    const l = buildVideoLesson(t, { ...base, language: 'zh', toPinyin: () => 'nǐ hǎo' })!
    expect(l.lines[0].pinyin).toBe('nǐ hǎo')
    expect(l.level).toBe('HSK3')
  })
})
