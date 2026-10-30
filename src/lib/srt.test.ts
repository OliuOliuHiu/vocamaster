import { describe, expect, it } from 'vitest'
import { parseSubtitles } from './srt'

const SRT = `1
00:00:01,000 --> 00:00:03,500
<i>Hey, long time no see!</i>

2
00:12:31,200 --> 00:12:33,000
- How's it going?
- Not bad.

3
00:12:40,000 --> 00:12:41,000
{\\an8}你先忙吧。
`

describe('parseSubtitles', () => {
  it('đọc mốc thời gian, bỏ thẻ định dạng, gộp dòng', () => {
    const cues = parseSubtitles(SRT)
    expect(cues).toHaveLength(3)
    expect(cues[0]).toEqual({ index: 1, start: '00:00:01', end: '00:00:03', text: 'Hey, long time no see!' })
    expect(cues[1].text).toBe("How's it going? - Not bad.")
    expect(cues[1].start).toBe('00:12:31')
    expect(cues[2].text).toBe('你先忙吧。')
  })
  it('đọc được WebVTT và xuống dòng Windows', () => {
    const vtt = 'WEBVTT\r\n\r\n00:01.000 --> 00:02.000\r\nignored\r\n\r\n1:02:03.400 --> 1:02:05.000\r\nHello there\r\n'
    expect(parseSubtitles(vtt)).toEqual([{ index: 1, start: '01:02:03', end: '01:02:05', text: 'Hello there' }])
  })
})
