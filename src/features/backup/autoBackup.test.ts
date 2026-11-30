import { describe, expect, it } from 'vitest'
import { backupFileName, filesToPrune, isBackupDue } from './autoBackup'

describe('isBackupDue', () => {
  const now = new Date('2026-11-04T09:00:00Z')
  it('tắt thì không bao giờ đến hạn', () => {
    expect(isBackupDue('off', undefined, now)).toBe(false)
  })
  it('chưa sao lưu lần nào thì đến hạn ngay', () => {
    expect(isBackupDue('daily', undefined, now)).toBe(true)
  })
  it('mỗi ngày: sau 20 giờ là đến hạn', () => {
    expect(isBackupDue('daily', '2026-11-03T14:00:00Z', now)).toBe(false)
    expect(isBackupDue('daily', '2026-11-03T12:00:00Z', now)).toBe(true)
  })
  it('mỗi tuần', () => {
    expect(isBackupDue('weekly', '2026-11-01T09:00:00Z', now)).toBe(false)
    expect(isBackupDue('weekly', '2026-10-28T09:00:00Z', now)).toBe(true)
  })
})

describe('tên file và dọn bản cũ', () => {
  it('đặt tên theo ngày địa phương', () => {
    expect(backupFileName(new Date('2026-11-04T09:00:00'))).toBe('vocamaster-tu-dong-2026-11-04.json')
  })
  it('giữ 7 bản mới nhất, bỏ qua file khác', () => {
    const names = Array.from({ length: 9 }, (_, i) => `vocamaster-tu-dong-2026-11-0${i + 1}.json`).concat(['ghi-chu.txt'])
    expect(filesToPrune(names)).toEqual(['vocamaster-tu-dong-2026-11-02.json', 'vocamaster-tu-dong-2026-11-01.json'])
  })
})

describe('nhắc thiết lập sao lưu', () => {
  it('chỉ nhắc sau vài ngày học, khi chưa bật, chưa sao lưu lần nào và chưa bỏ qua', async () => {
    const { shouldNudgeBackup } = await import('./autoBackup')
    expect(shouldNudgeBackup({ autoBackup: 'off' }, 2)).toBe(false)
    expect(shouldNudgeBackup({ autoBackup: 'off' }, 3)).toBe(true)
    expect(shouldNudgeBackup({ autoBackup: 'weekly' }, 5)).toBe(false)
    expect(shouldNudgeBackup({ autoBackup: 'off', lastBackupAt: '2026-11-01T00:00:00Z' }, 5)).toBe(false)
    expect(shouldNudgeBackup({ autoBackup: 'off', backupNudgeDismissed: true }, 5)).toBe(false)
  })
})
