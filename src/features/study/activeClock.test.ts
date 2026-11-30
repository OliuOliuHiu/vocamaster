import { describe, expect, it } from 'vitest'
import { ActiveClock, IDLE_GAP_MS } from './activeClock'

function clockAt(start = 0) {
  let t = start
  const clock = new ActiveClock(() => t)
  return { clock, advance: (ms: number) => (t += ms) }
}

describe('ActiveClock', () => {
  it('đếm thời gian khi đang thao tác', () => {
    const { clock, advance } = clockAt()
    advance(5_000)
    clock.activity()
    advance(3_000)
    expect(clock.read()).toBe(8_000)
  })

  it('không tính thời gian tab bị ẩn', () => {
    const { clock, advance } = clockAt()
    advance(4_000)
    clock.setVisible(false)
    advance(10 * 60_000)
    clock.setVisible(true)
    advance(2_000)
    expect(clock.read()).toBe(6_000)
  })

  it('bỏ máy lâu: mỗi quãng im lặng chỉ tính tối đa IDLE_GAP_MS', () => {
    const { clock, advance } = clockAt()
    advance(30 * 60_000)
    expect(clock.read()).toBe(IDLE_GAP_MS)
    clock.activity()
    advance(1_000)
    expect(clock.read()).toBe(IDLE_GAP_MS + 1_000)
  })

  it('reset đo lại từ đầu (thời gian ở màn hình nghỉ không tính)', () => {
    const { clock, advance } = clockAt()
    advance(20_000)
    clock.reset()
    advance(2_000)
    expect(clock.read()).toBe(2_000)
  })
})
