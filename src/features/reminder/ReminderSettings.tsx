import { useState } from 'react'
import { BellRing, CalendarPlus } from 'lucide-react'
import { saveSettings, useSettings } from '@/lib/settings'
import { Button, Card, cx, inputClass } from '@/components/ui'
import { disableReminder, downloadReminderIcs, enableReminder, notificationsSupported } from './useStudyReminder'

/** Mục "Nhắc học mỗi ngày" trong Cài đặt. */
export function ReminderSettings() {
  const s = useSettings()
  const [status, setStatus] = useState<string | null>(null)
  const supported = notificationsSupported()
  const denied = supported && Notification.permission === 'denied'

  async function toggle(on: boolean) {
    if (!on) {
      await saveSettings({ reminder: { ...s.reminder, enabled: false } })
      await disableReminder()
      setStatus(null)
      return
    }
    const r = await enableReminder()
    if (r.permission !== 'granted') {
      setStatus(
        r.permission === 'unsupported'
          ? 'Trình duyệt này không hỗ trợ thông báo. Hãy dùng nút “Thêm vào lịch” bên dưới.'
          : 'Bạn chưa cho phép thông báo. Mở quyền thông báo cho trang này trong cài đặt trình duyệt, hoặc dùng “Thêm vào lịch”.',
      )
      return
    }
    await saveSettings({ reminder: { ...s.reminder, enabled: true } })
    setStatus(
      r.background
        ? 'Đã bật. App sẽ nhắc cả khi đang đóng (trình duyệt tự chọn thời điểm kiểm tra, có thể trễ một chút).'
        : 'Đã bật. App nhắc khi đang mở hoặc khi bạn mở lại sau giờ nhắc. Muốn nhắc đúng giờ cả khi đóng app, hãy thêm vào lịch.',
    )
  }

  return (
    <section id="reminder" className="scroll-mt-20">
      <Card className="space-y-4">
        <h2 className="flex items-center gap-2 font-semibold">
          <BellRing className="size-5 text-brand-500" /> Nhắc học mỗi ngày
        </h2>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              className="size-5 accent-brand-600"
              checked={s.reminder.enabled}
              disabled={!supported || denied}
              onChange={(e) => toggle(e.target.checked)}
            />
            <span>
              <span className="block font-medium">Thông báo nếu hôm đó chưa học</span>
              <span className="text-xs text-ink-500">Đã học lượt nào trong ngày thì không nhắc nữa.</span>
            </span>
          </label>
          <label className="flex items-center gap-2 text-sm text-ink-500">
            Lúc
            <input
              type="time"
              className={cx(inputClass, 'w-32 py-1.5')}
              value={s.reminder.time}
              onChange={(e) => e.target.value && saveSettings({ reminder: { ...s.reminder, time: e.target.value } })}
            />
          </label>
        </div>
        {(status || denied || !supported) && (
          <p className="rounded-xl bg-ink-50 px-3 py-2 text-sm text-ink-600 dark:bg-ink-800/60 dark:text-ink-300">
            {status ??
              (!supported
                ? 'Trình duyệt này không hỗ trợ thông báo (trên iPhone cần thêm app vào Màn hình chính trước). Hãy dùng “Thêm vào lịch điện thoại” bên dưới.'
                : 'Thông báo đang bị chặn cho trang này. Mở lại trong cài đặt trình duyệt (biểu tượng ổ khóa cạnh địa chỉ trang).')}
          </p>
        )}
        <div className="border-t border-ink-100 pt-4 dark:border-ink-800">
          <Button variant="secondary" onClick={() => downloadReminderIcs(s.reminder.time, s.dailyMinutes)}>
            <CalendarPlus className="size-4" /> Thêm vào lịch điện thoại (.ics)
          </Button>
          <p className="mt-2 text-xs text-ink-500">
            Tạo một sự kiện lặp mỗi ngày lúc {s.reminder.time}, có chuông báo. Đây là cách nhắc đúng giờ chắc chắn nhất, kể cả trên iPhone. Mở file vừa tải
            để thêm vào Lịch Google hoặc Lịch iPhone.
          </p>
        </div>
      </Card>
    </section>
  )
}
