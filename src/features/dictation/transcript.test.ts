import { describe, expect, it } from 'vitest'
import { autoBlank, buildManualLesson, cleanCaption, cuesToSentences, parseTranscript } from './transcript'

const SRT = `1
00:00:01,000 --> 00:00:03,500
Hello everyone, and welcome back.

2
00:00:03,600 --> 00:00:06,000
[Music]

3
00:00:06,100 --> 00:00:09,000
Today we're going to cook
<i>a simple dinner.</i>
`

const VTT = `WEBVTT
Kind: captions

00:00:01.000 --> 00:00:02.500
so today I want

00:00:02.500 --> 00:00:02.510
so today I want

00:00:02.510 --> 00:00:04.000
so today I want to talk about sleep
`

const YT_COPY = `0:00
大家好，欢迎来到我的频道。
0:04
今天我们去超市买东西。
1:02
谢谢大家！`

describe('parseTranscript', () => {
  it('đọc SRT, bỏ [Music] và thẻ HTML', () => {
    const { cues, timed } = parseTranscript(SRT)
    expect(timed).toBe(true)
    expect(cues.map((c) => c.text)).toEqual(['Hello everyone, and welcome back.', "Today we're going to cook a simple dinner."])
    expect(cues[1]).toMatchObject({ start: 6.1, end: 9 })
  })

  it('đọc VTT phụ đề tự động: bỏ dòng lặp, chỉ giữ phần mới', () => {
    const { cues } = parseTranscript(VTT)
    expect(cues.map((c) => c.text)).toEqual(['so today I want', 'to talk about sleep'])
  })

  it('đọc bản chép lời copy từ YouTube (mốc một dòng, lời dòng sau)', () => {
    const { cues, timed } = parseTranscript(YT_COPY)
    expect(timed).toBe(true)
    expect(cues).toHaveLength(3)
    expect(cues[1]).toMatchObject({ start: 4, end: 62, text: '今天我们去超市买东西。' })
    expect(parseTranscript('0:05 hello there\n0:08 how are you').cues[1]).toMatchObject({ start: 8, text: 'how are you' })
  })

  it('văn bản thường: tách câu, không có mốc', () => {
    const { cues, timed } = parseTranscript('I like tea. Do you?\nYes!')
    expect(timed).toBe(false)
    expect(cues.map((c) => c.text)).toEqual(['I like tea.', 'Do you?', 'Yes!'])
  })

  it('cleanCaption', () => {
    expect(cleanCaption('>> Hi &amp; bye ♪♪ (Applause)')).toBe('Hi & bye')
  })
})

describe('cuesToSentences', () => {
  it('ghép mẩu phụ đề thành câu, dừng ở dấu câu hoặc khi đủ dài', () => {
    const s = cuesToSentences(
      [
        { start: 0, end: 1, text: 'so today' },
        { start: 1, end: 2, text: 'I want to talk.' },
        { start: 2, end: 3, text: 'one two three four five six' },
        { start: 3, end: 4, text: 'seven eight nine ten eleven' },
      ],
      'en',
    )
    expect(s.map((x) => x.text)).toEqual(['so today I want to talk.', 'one two three four five six seven eight nine ten eleven'])
    expect(s[0]).toMatchObject({ start: 0, end: 2 })
  })
})

describe('autoBlank', () => {
  it('chọn từ dài nhất, bỏ từ chức năng', () => {
    expect(autoBlank('en', 'I really want to talk about sleep.')).toBe('sleep')
    expect(autoBlank('en', 'Oh yes.')).toBe('yes')
    expect(autoBlank('zh', '今天我们去超市买东西。')).toMatch(/^\p{Script=Han}{2,4}$/u)
  })
})

describe('buildManualLesson', () => {
  const base = { language: 'zh' as const, level: 'HSK2' as const, videoId: 'dQw4w9WgXcQ', startSec: 0, lengthSec: 60, now: new Date(2026, 11, 15), toPinyin: () => 'x' }

  it('có mốc + link → bài video, chỉ lấy câu trong đoạn đã chọn', () => {
    const r = buildManualLesson(YT_COPY, base)
    if ('error' in r) throw new Error(r.error)
    expect(r.timed).toBe(true)
    expect(r.lesson.lines.map((l) => l.text)).toEqual(['大家好，欢迎来到我的频道。', '今天我们去超市买东西。'])
    expect(r.lesson.video?.id).toBe('dQw4w9WgXcQ')
    expect(r.lesson.lines[0]).toMatchObject({ start: 0, pinyin: 'x' })
  })

  it('lấy toàn bộ (độ dài vô hạn) → giữ mọi câu, mốc cuối là số hữu hạn', () => {
    const r = buildManualLesson(YT_COPY, { ...base, lengthSec: Infinity })
    if ('error' in r) throw new Error(r.error)
    expect(r.lesson.lines).toHaveLength(3)
    expect(Number.isFinite(r.lesson.video!.end)).toBe(true)
    const long = Array.from({ length: 80 }, (_, i) => `Sentence number ${i} is here.`).join(' ')
    const t = buildManualLesson(long, { ...base, language: 'en', videoId: null, lengthSec: Infinity })
    if ('error' in t) throw new Error(t.error)
    expect(t.lesson.lines).toHaveLength(80)
  })

  it('văn bản thường → bài đọc bằng giọng máy, không gắn video', () => {
    const r = buildManualLesson('我喜欢喝茶。你呢？', { ...base, videoId: null })
    if ('error' in r) throw new Error(r.error)
    expect(r.timed).toBe(false)
    expect(r.lesson.video).toBeUndefined()
    expect(r.lesson.lines[0].start).toBeUndefined()
  })

  it('sai ngôn ngữ hoặc đoạn trống → báo lỗi dễ hiểu', () => {
    expect(buildManualLesson('hello there. how are you?', base)).toHaveProperty('error')
    expect(buildManualLesson(YT_COPY, { ...base, startSec: 600 })).toHaveProperty('error')
    expect(buildManualLesson('   ', base)).toHaveProperty('error')
  })
})
