import { useEffect, useRef } from 'react'

/** Một quãng không có thao tác nào dài hơn mức này coi như người học đã bỏ máy: chỉ tính chừng này. */
export const IDLE_GAP_MS = 60_000

/**
 * Đồng hồ thời gian học thực sự của một thẻ: chỉ chạy khi tab đang hiện,
 * và mỗi quãng im lặng (không chạm, không gõ) chỉ được tính tối đa IDLE_GAP_MS.
 */
export class ActiveClock {
  private total = 0
  private last: number
  private visible: boolean

  constructor(
    private readonly now: () => number = Date.now,
    visible = true,
  ) {
    this.last = now()
    this.visible = visible
  }

  private gap(t: number) {
    return this.visible ? Math.min(Math.max(0, t - this.last), IDLE_GAP_MS) : 0
  }

  /** Người học vừa thao tác: chốt quãng vừa qua. */
  activity() {
    const t = this.now()
    this.total += this.gap(t)
    this.last = t
  }

  /** Tab bị ẩn/hiện lại: thời gian lúc ẩn không được tính. */
  setVisible(visible: boolean) {
    this.activity()
    this.visible = visible
  }

  /** Số ms đã học từ lần reset gần nhất. */
  read(): number {
    return this.total + this.gap(this.now())
  }

  /** Bắt đầu đo lại (thẻ mới hiện ra, hoặc quay lại từ màn hình nghỉ). */
  reset() {
    this.total = 0
    this.last = this.now()
  }
}

const ACTIVITY = ['pointerdown', 'keydown', 'wheel', 'touchstart'] as const

export function useActiveClock(): ActiveClock {
  const ref = useRef<ActiveClock | null>(null)
  if (!ref.current) ref.current = new ActiveClock(Date.now, typeof document === 'undefined' || document.visibilityState !== 'hidden')
  useEffect(() => {
    const clock = ref.current!
    const onActivity = () => clock.activity()
    const onVisibility = () => clock.setVisible(document.visibilityState !== 'hidden')
    for (const e of ACTIVITY) window.addEventListener(e, onActivity, { passive: true, capture: true })
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      for (const e of ACTIVITY) window.removeEventListener(e, onActivity, { capture: true })
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])
  return ref.current
}
