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
    const long = Array.from({ length: 80 }, (_, i) => `Sentence number ${i} is right here.`).join(' ')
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

describe('mốc thời gian nhiều kiểu & canh giờ', () => {
  it('đọc [0:05], (0:05), LRC và bỏ dòng "5 seconds"', () => {
    const raw = '0:05\n5 seconds\nhello there\n[0:09] how are you\n(0:12) fine thanks\n[00:15.20]see you'
    const { cues, timed } = parseTranscript(raw)
    expect(timed).toBe(true)
    expect(cues.map((c) => [c.start, c.text])).toEqual([
      [5, 'hello there'],
      [9, 'how are you'],
      [12, 'fine thanks'],
      [15, 'see you'],
    ])
  })

  it('có link mà lời không có mốc → vẫn gắn video, câu chưa có mốc để canh giờ', () => {
    const r = buildManualLesson('I like tea. Do you?', {
      language: 'en',
      level: 'A1',
      videoId: 'dQw4w9WgXcQ',
      startSec: 30,
      lengthSec: Infinity,
      now: new Date(2026, 11, 16),
    })
    if ('error' in r) throw new Error(r.error)
    expect(r.timed).toBe(false)
    expect(r.lesson.video).toMatchObject({ id: 'dQw4w9WgXcQ', start: 30 })
    expect(r.lesson.lines.every((l) => l.start === undefined)).toBe(true)
  })
})

describe('bản chép lời copy thẳng từ YouTube (mốc dính liền lời)', () => {
  const raw = [
    '0:011 second[music]',
    '0:1010 secondsPart four, directions. You will hear some talks.',
    '1:061 minute, 6 secondsupdated announcements hourly. Thank you.',
    'Chapter 2: Đáp án + Script',
    '9:009 minutesat Copa Winery in about an hour.',
    '10:0110 minutes, 1 secondNumber 91. What are the listeners asked to do?',
    '1:02:031 hour, 2 minutes, 3 secondsThe end.',
    '0:055 giâyXin chào các bạn',
    'Sync to video time',
  ].join('\n')

  it('tách mốc khỏi câu đọc mốc và lời, bỏ dòng giao diện', () => {
    const { cues, timed } = parseTranscript(raw)
    expect(timed).toBe(true)
    expect(cues.map((c) => [c.start, c.text])).toEqual([
      [10, 'Part four, directions. You will hear some talks.'],
      [66, 'updated announcements hourly. Thank you.'],
      [540, 'at Copa Winery in about an hour.'],
      [601, 'Number 91. What are the listeners asked to do?'],
      [3723, 'The end.'],
      [5, 'Xin chào các bạn'],
    ])
  })

  it('không cắt nhầm khi chữ sau mốc trùng đuôi "s"', () => {
    expect(parseTranscript('0:011 secondso it begins.\n0:055 secondsSure.').cues.map((c) => c.text)).toEqual(['so it begins.', 'Sure.'])
  })
})

describe('báo lỗi rõ khi tạo bài từ lời dán', () => {
  const raw = '0:1010 secondsHello there, my friend.\n1:061 minute, 6 secondsSee you tomorrow morning.'
  const base = { level: 'B1' as const, videoId: 'abc', lengthSec: Infinity }

  it('sai ngôn ngữ thì báo ngôn ngữ, không báo nhầm thành lỗi thời gian', () => {
    expect(buildManualLesson(raw, { ...base, language: 'zh', startSec: 0 })).toEqual({ error: expect.stringContaining('không giống tiếng Trung') })
  })

  it('bắt đầu quá xa thì cho biết lời có mốc từ đâu đến đâu', () => {
    expect(buildManualLesson(raw, { ...base, language: 'en', startSec: 720 })).toEqual({ error: expect.stringContaining('từ 0:10 đến 1:06') })
  })

  it('mốc đọc kiểu khác ("1 phút và 6 giây", "1分6秒") vẫn tách được', () => {
    const { cues } = parseTranscript('1:061 phút và 6 giâyXin chào\n12:0012 phútTạm biệt\n1:061分6秒你好')
    expect(cues.map((c) => [c.start, c.text])).toEqual([
      [66, 'Xin chào'],
      [720, 'Tạm biệt'],
      [66, '你好'],
    ])
  })
})

describe('tách câu trọn vẹn từ bản chép lời YouTube (dòng ngắt theo thời gian)', () => {
  const raw = [
    "0:4040 secondsYou've reached NYC electricity. This announcement is being recorded at 9:30 p.m. Thursday, July 7th. Most of you are",
    '0:4848 secondsstill having trouble due to the power failure caused by the big storm last night. At the moment, many engineers are working hard to fix this problem. and we',
    '0:5757 secondsgreatly apologize for any inconvenience this might have caused you. We now expect the service to be back to normal by tomorrow morning. There will be',
    '1:061 minute, 6 secondsupdated announcements hourly throughout the night. So for more information, give us a call. Thank you.',
    '1:141 minute, 14 secondsNumber 71. What is this message about?',
    '2:172 minutes, 17 secondstake note of the new extended business hours, 9:00 a.m. to 7:00 p.m. We look forward to seeing you soon.',
    '2:252 minutes, 25 secondsIn a recent press conference, Mr. Lim, the CEO of KPMG Digital, said hello.',
  ].join('\n')

  it('câu không bị cắt giữa chừng, không tách nhầm ở p.m. hay Mr.', () => {
    const s = cuesToSentences(parseTranscript(raw).cues, 'en').map((c) => c.text)
    expect(s).toEqual([
      "You've reached NYC electricity. This announcement is being recorded at 9:30 p.m. Thursday, July 7th.",
      'Most of you are still having trouble due to the power failure caused by the big storm last night.',
      'At the moment, many engineers are working hard to fix this problem. and we greatly apologize for any inconvenience this might have caused you.',
      'We now expect the service to be back to normal by tomorrow morning.',
      'There will be updated announcements hourly throughout the night.',
      'So for more information, give us a call. Thank you.',
      'Number 71. What is this message about?',
      'take note of the new extended business hours, 9:00 a.m. to 7:00 p.m.',
      'We look forward to seeing you soon.',
      'In a recent press conference, Mr. Lim, the CEO of KPMG Digital, said hello.',
    ])
    // Mọi câu đủ 6 từ
    expect(s.every((x) => x.split(' ').length >= 6)).toBe(true)
  })

  it('giờ của câu bắt đầu giữa dòng được ước lượng và nới thêm', () => {
    const s = cuesToSentences(parseTranscript(raw).cues, 'en')
    expect(s[0].start).toBe(40)
    // "Most of you are still having trouble … last night." bắt đầu cuối dòng 0:40, hết giữa dòng 0:48
    expect(s[1].start).toBeGreaterThan(44)
    expect(s[1].start).toBeLessThan(48)
    expect(s[1].end).toBeGreaterThan(50)
    expect(s[1].end).toBeLessThan(57)
  })

  it('tiếng Trung: câu tối thiểu tăng theo cấp', () => {
    const cues = [{ start: 0, end: 6, text: '我是学生。我喜欢喝茶。我也喜欢看书。' }]
    // HSK1: tối thiểu 5 chữ → "我是学生。" (4 chữ) gộp với câu sau
    expect(cuesToSentences(cues, 'zh', 'HSK1').map((c) => c.text)).toEqual(['我是学生。我喜欢喝茶。', '我也喜欢看书。'])
    // HSK5: tối thiểu 9 chữ → gộp cả ba
    expect(cuesToSentences(cues, 'zh', 'HSK5').map((c) => c.text)).toEqual(['我是学生。我喜欢喝茶。我也喜欢看书。'])
  })

  it('không gộp hai câu cách nhau quá xa trong video', () => {
    const s = cuesToSentences(
      [
        { start: 0, end: 3, text: 'We are almost done here today.' },
        { start: 40, end: 42, text: 'Thank you.' },
      ],
      'en',
    )
    expect(s.map((c) => c.text)).toEqual(['We are almost done here today.', 'Thank you.'])
  })

  it('tiếng Trung tách ở 。！？', () => {
    const s = cuesToSentences(
      [
        { start: 0, end: 4, text: '今天天气很好。我们去公园' },
        { start: 4, end: 8, text: '散步吧！好的。' },
      ],
      'zh',
    ).map((c) => c.text)
    expect(s).toEqual(['今天天气很好。', '我们去公园散步吧！好的。'])
  })
})
