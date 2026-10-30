/**
 * Phát hiện nói xong (im lặng sau khi nói) với ngưỡng tự thích nghi theo tiếng ồn nền.
 * Hàm thuần — nhận mức âm RMS (0..1) theo thời gian, trả về khi nào cần dừng.
 */

export interface SilenceOptions {
  /** Im lặng bao lâu sau khi đã nói thì dừng */
  silenceMs?: number
  /** Không nói gì trong khoảng này thì dừng */
  noSpeechMs?: number
  /** Thời gian thu tối đa */
  maxMs?: number
}

export type SilenceEvent = 'speech-start' | 'stop-silence' | 'stop-no-speech' | 'stop-max' | null

export function createSilenceDetector(opts: SilenceOptions = {}) {
  const silenceMs = opts.silenceMs ?? 1500
  const noSpeechMs = opts.noSpeechMs ?? 7000
  const maxMs = opts.maxMs ?? 12000
  let start: number | null = null
  let floor = Infinity
  let smooth = 0
  let spoke = false
  let quietSince = 0

  return {
    get spoke() {
      return spoke
    },
    update(rms: number, now: number): SilenceEvent {
      if (start === null) {
        start = now
        smooth = rms
      } else smooth = smooth * 0.6 + rms * 0.4
      // Tiếng ồn nền: bám theo mức thấp nhất, nhích lên chậm khi ồn tăng (quạt bật…)
      // Đã bắt đầu nói thì nền chỉ được giảm (không để giọng nói kéo nền lên)
      floor = floor === Infinity || smooth < floor ? smooth : spoke ? floor : floor + (smooth - floor) * 0.02
      const speechLevel = Math.max(floor * 3, floor + 0.012, 0.008)
      const quietLevel = Math.max(floor * 1.8, floor + 0.006, 0.005)
      if (now - start > maxMs) return 'stop-max'
      if (!spoke) {
        if (smooth > speechLevel && now - start > 150) {
          spoke = true
          quietSince = now
          return 'speech-start'
        }
        return now - start > noSpeechMs ? 'stop-no-speech' : null
      }
      if (smooth > quietLevel) quietSince = now
      else if (now - quietSince > silenceMs) return 'stop-silence'
      return null
    },
  }
}
