import { describe, expect, it } from 'vitest'
import { isRoboticVoice, voicesFor } from './speech'

const v = (name: string, lang: string, voiceURI = name) => ({ name, lang, voiceURI, localService: true, default: false }) as SpeechSynthesisVoice

describe('chọn giọng đọc', () => {
  const voices = [
    v('Chinese (Mandarin)', 'zh', 'urn:moz-tts:speechd:Chinese%20(Mandarin)?zh'),
    v('eSpeak Chinese', 'zh-CN'),
    v('Microsoft Xiaoxiao Online (Natural) - Chinese (Mainland)', 'zh-CN'),
    v('Google 粤語（香港）', 'zh-HK'),
    v('Google US English', 'en-US'),
  ]
  it('giọng tự nhiên lên trước, giọng máy móc xuống cuối, bỏ tiếng Quảng Đông', () => {
    const zh = voicesFor(voices, 'zh').map((x) => x.name)
    expect(zh[0]).toBe('Microsoft Xiaoxiao Online (Natural) - Chinese (Mainland)')
    expect(zh).not.toContain('Google 粤語（香港）')
    expect(zh.slice(-2).every((n) => /Mandarin|eSpeak/.test(n))).toBe(true)
  })
  it('nhận ra giọng espeak / speech-dispatcher', () => {
    expect(isRoboticVoice(voices[0])).toBe(true)
    expect(isRoboticVoice(voices[1])).toBe(true)
    expect(isRoboticVoice(voices[2])).toBe(false)
  })
})
