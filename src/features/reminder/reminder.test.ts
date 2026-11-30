import { describe, expect, it } from 'vitest'
import { buildIcs, isReminderDue, parseTime } from './reminder'

describe('parseTime', () => {
  it('đọc giờ:phút', () => {
    expect(parseTime('20:30')).toBe(1230)
    expect(parseTime('7:05')).toBe(425)
  })
  it('từ chối giá trị sai', () => {
    expect(parseTime('24:00')).toBeNull()
    expect(parseTime('abc')).toBeNull()
  })
})

describe('isReminderDue', () => {
  const evening = new Date('2026-11-04T20:31:00')
  it('nhắc khi đã qua giờ và chưa học', () => {
    expect(isReminderDue(evening, '20:30', false, null)).toBe(true)
  })
  it('không nhắc trước giờ', () => {
    expect(isReminderDue(new Date('2026-11-04T19:00:00'), '20:30', false, null)).toBe(false)
  })
  it('không nhắc nếu hôm nay đã học', () => {
    expect(isReminderDue(evening, '20:30', true, null)).toBe(false)
  })
  it('chỉ nhắc một lần mỗi ngày', () => {
    expect(isReminderDue(evening, '20:30', false, '2026-11-04')).toBe(false)
    expect(isReminderDue(evening, '20:30', false, '2026-11-03')).toBe(true)
  })
})

describe('buildIcs', () => {
  it('tạo sự kiện lặp hằng ngày có báo thức, dòng kết thúc CRLF', () => {
    const ics = buildIcs('20:30', { now: new Date('2026-11-04T09:00:00'), url: 'https://app.example/learn/session' })
    expect(ics).toContain('DTSTART:20261104T203000')
    expect(ics).toContain('DTEND:20261104T204000')
    expect(ics).toContain('RRULE:FREQ=DAILY')
    expect(ics).toContain('BEGIN:VALARM')
    expect(ics).toContain('URL:https://app.example/learn/session')
    expect(ics.split('\r\n').every((l) => !l.includes('\n'))).toBe(true)
  })
})
