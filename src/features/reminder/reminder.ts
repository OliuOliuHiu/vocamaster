/**
 * Nhắc học mỗi ngày. Hàm thuần: khi nào cần nhắc, và tạo file lịch .ics nhắc lặp hằng ngày.
 *
 * Trình duyệt không cho web app tự hẹn giờ thông báo khi đã đóng hẳn, nên có 3 lớp:
 *  1. App đang mở (hoặc mở lại) sau giờ nhắc mà hôm nay chưa học → hiện thông báo.
 *  2. PWA đã cài trên Chrome/Edge Android: Periodic Background Sync thỉnh thoảng đánh thức
 *     service worker để kiểm tra (trình duyệt tự quyết tần suất, không đúng giờ tuyệt đối).
 *  3. File .ics: thêm một sự kiện lặp hằng ngày vào lịch điện thoại. Cách này chắc chắn nhất.
 */

/** "20:30" → số phút từ 0 giờ; chuỗi sai định dạng → null. */
export function parseTime(time: string): number | null {
  const m = /^(\d{1,2}):(\d{2})$/.exec(time.trim())
  if (!m) return null
  const h = Number(m[1])
  const min = Number(m[2])
  if (h > 23 || min > 59) return null
  return h * 60 + min
}

export function localDayKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

/** Cần nhắc khi: đã qua giờ nhắc, hôm nay chưa học lượt nào, và hôm nay chưa nhắc. */
export function isReminderDue(now: Date, time: string, studiedToday: boolean, lastNotifiedDay: string | null): boolean {
  const at = parseTime(time)
  if (at === null || studiedToday) return false
  if (lastNotifiedDay === localDayKey(now)) return false
  return now.getHours() * 60 + now.getMinutes() >= at
}

const pad = (n: number) => String(n).padStart(2, '0')

/**
 * Sự kiện lặp hằng ngày (giờ địa phương, không gắn múi giờ, nên đi theo giờ của điện thoại),
 * dài 10 phút, báo đúng lúc bắt đầu.
 */
export function buildIcs(time: string, opts: { now?: Date; url?: string; minutes?: number } = {}): string {
  const at = parseTime(time) ?? 20 * 60
  const now = opts.now ?? new Date()
  const minutes = opts.minutes ?? 10
  const date = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}`
  const start = `${date}T${pad(Math.floor(at / 60))}${pad(at % 60)}00`
  const endAt = at + minutes
  const end = `${date}T${pad(Math.floor(endAt / 60) % 24)}${pad(endAt % 60)}00`
  const stamp = now.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//VocaMaster//Nhac hoc//VI',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:vocamaster-daily-${date}@vocamaster.local`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    'RRULE:FREQ=DAILY',
    'SUMMARY:Học từ vựng với VocaMaster',
    `DESCRIPTION:${minutes} phút ôn thẻ để giữ chuỗi ngày học.${opts.url ? `\\n${opts.url}` : ''}`,
    ...(opts.url ? [`URL:${opts.url}`] : []),
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    'DESCRIPTION:Đến giờ học từ vựng',
    'TRIGGER:PT0M',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ]
  return lines.join('\r\n') + '\r\n'
}
