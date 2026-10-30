import { describe, expect, it } from 'vitest'
import { createSilenceDetector } from './silence'

/** Chạy chuỗi mức âm (mỗi bước 50 ms), trả về sự kiện dừng đầu tiên và thời điểm. */
function run(levels: number[], opts = {}) {
  const d = createSilenceDetector(opts)
  const events: string[] = []
  for (let i = 0; i < levels.length; i++) {
    const e = d.update(levels[i], i * 50)
    if (e) events.push(`${e}@${i * 50}`)
    if (e?.startsWith('stop')) break
  }
  return events
}

const repeat = (v: number, ms: number) => Array(ms / 50).fill(v)

describe('createSilenceDetector', () => {
  it('micro nhỏ (có lọc ồn): vẫn nhận ra đã nói và tự dừng khi im lặng', () => {
    // Nền 0.003, giọng chỉ 0.025 — ngưỡng cố định 0.04 cũ không bao giờ thấy "đã nói"
    const ev = run([...repeat(0.003, 500), ...repeat(0.025, 1500), ...repeat(0.003, 3000)])
    expect(ev[0]).toMatch(/^speech-start/)
    expect(ev[1]).toMatch(/^stop-silence/)
  })
  it('phòng ồn (quạt): ngưỡng thích nghi theo tiếng ồn nền', () => {
    const ev = run([...repeat(0.05, 500), ...repeat(0.2, 1500), ...repeat(0.05, 3000)])
    expect(ev).toHaveLength(2)
    expect(ev[1]).toMatch(/^stop-silence/)
  })
  it('ngắt nghỉ ngắn giữa câu không làm dừng', () => {
    const ev = run([...repeat(0.003, 300), ...repeat(0.03, 800), ...repeat(0.003, 600), ...repeat(0.03, 800), ...repeat(0.003, 2500)])
    const stopAt = Number(ev.find((e) => e.startsWith('stop'))!.split('@')[1])
    expect(stopAt).toBeGreaterThan(300 + 800 + 600 + 800)
  })
  it('không nói gì → dừng sau thời gian chờ', () => {
    expect(run(repeat(0.003, 9000), { noSpeechMs: 7000 }).at(-1)).toMatch(/^stop-no-speech/)
  })
  it('nói liên tục → dừng ở thời gian tối đa', () => {
    expect(run([...repeat(0.005, 300), ...repeat(0.1, 14000)], { maxMs: 12000 }).at(-1)).toMatch(/^stop-max/)
  })
})
