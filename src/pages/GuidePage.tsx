import { Link } from 'react-router'
import { BookOpen, CalendarCheck, Mic, Plus, Repeat, Sparkles } from 'lucide-react'
import { Button, Card, PageHeader } from '@/components/ui'

const STEPS = [
  { icon: BookOpen, title: 'Chọn bộ từ muốn học', text: 'Vào ⚙️ Cài đặt → Bộ dữ liệu, bấm “Tải về và bật” ở cấp của bạn (vd. Tiếng Anh A2, HSK 1) và bộ “Câu tình huống”.' },
  { icon: CalendarCheck, title: 'Mỗi ngày bấm “Bắt đầu học”', text: 'Khoảng 10–15 phút. App tự trộn từ mới và từ cần ôn hôm nay — bạn không cần tự sắp xếp gì.' },
  { icon: Repeat, title: 'Trả lời rồi tự chấm', text: 'Sau mỗi câu, bấm Được nếu nhớ, Quên nếu không. App dựa vào đó hẹn ngày ôn lại đúng lúc bạn sắp quên.' },
  { icon: Mic, title: 'Bài khó dần đến khi nói được', text: 'Mỗi từ đi qua 5 bậc: làm quen → nhận ra → nhớ một phần → tự gõ/viết → nói to vào micro và được chấm điểm.' },
  { icon: Plus, title: 'Gặp từ hay câu hay? Lưu lại', text: 'Tab Thêm: gõ từ là app tự tìm nghĩa, câu ví dụ, hình. Dán câu từ phim, báo, tin nhắn vào Inbox để học sau.' },
]

export default function GuidePage() {
  return (
    <>
      <PageHeader title="Hướng dẫn sử dụng" subtitle="VocaMaster giúp bạn nhớ lâu từ vựng tiếng Anh và tiếng Trung, học kèm câu thật, và luyện đến khi nói được." />
      <ol className="space-y-3">
        {STEPS.map(({ icon: Icon, title, text }, i) => (
          <li key={title}>
            <Card className="flex gap-4 p-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-indigo-100 font-bold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">{i + 1}</span>
              <div>
                <p className="flex items-center gap-2 font-semibold">
                  <Icon className="size-4 text-indigo-500" /> {title}
                </p>
                <p className="mt-1 text-slate-600 dark:text-slate-300">{text}</p>
              </div>
            </Card>
          </li>
        ))}
      </ol>
      <Card className="mt-5 space-y-2 text-sm text-slate-600 dark:text-slate-300">
        <p className="flex items-center gap-2 font-semibold text-slate-900 dark:text-slate-100">
          <Sparkles className="size-4 text-amber-500" /> Mẹo nhỏ
        </p>
        <p>• Chạm vào bất kỳ từ nào trong câu để xem nghĩa ngay.</p>
        <p>• Học ít mà đều mỗi ngày hiệu quả hơn học dồn — giảm “Từ mới mỗi ngày” trong Cài đặt nếu thấy nhiều.</p>
        <p>• Phím tắt trên máy tính: 1–4 chọn đáp án/chấm điểm, Space lật thẻ, R nghe lại, M bật micro.</p>
        <p>• Dữ liệu chỉ lưu trên máy này — thỉnh thoảng vào Cài đặt → Sao lưu để tải bản sao lưu.</p>
      </Card>
      <div className="mt-5 flex flex-wrap gap-2">
        <Link to="/cai-dat/du-lieu">
          <Button variant="secondary">Chọn bộ từ</Button>
        </Link>
        <Link to="/hoc/phien">
          <Button>Bắt đầu học</Button>
        </Link>
      </div>
    </>
  )
}
