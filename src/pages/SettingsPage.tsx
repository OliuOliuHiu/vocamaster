import { Link } from 'react-router'
import { ChevronRight, Database, KeyRound, SlidersHorizontal, Volume2 } from 'lucide-react'
import { Card, PageHeader } from '@/components/ui'

export default function SettingsPage() {
  return (
    <>
      <PageHeader title="Cài đặt" />
      <div className="space-y-3">
        <Link to="/cai-dat/du-lieu" className="block">
          <Card className="flex items-center gap-4 transition hover:ring-indigo-300">
            <Database className="size-6 text-indigo-500" />
            <div className="flex-1">
              <p className="font-semibold">Bộ dữ liệu</p>
              <p className="text-sm text-slate-500">Bật/tắt bộ từ theo cấp, câu tình huống</p>
            </div>
            <ChevronRight className="size-5 text-slate-400" />
          </Card>
        </Link>
        <Link to="/cai-dat/api" className="block">
          <Card className="flex items-center gap-4 transition hover:ring-indigo-300">
            <KeyRound className="size-6 text-indigo-500" />
            <div className="flex-1">
              <p className="font-semibold">API key</p>
              <p className="text-sm text-slate-500">Claude (AI tự điền), Unsplash, Pexels, Pixabay (tìm ảnh)</p>
            </div>
            <ChevronRight className="size-5 text-slate-400" />
          </Card>
        </Link>
        {[
          { icon: Volume2, title: 'Giọng đọc và phát âm' },
          { icon: SlidersHorizontal, title: 'Mục tiêu ngày, FSRS, hiển thị tiếng Trung' },
        ].map(({ icon: Icon, title }) => (
          <Card key={title} className="flex items-center gap-4 opacity-60">
            <Icon className="size-6 text-slate-400" />
            <div className="flex-1">
              <p className="font-semibold">{title}</p>
              <p className="text-sm text-slate-500">Sẽ có ở giai đoạn 8</p>
            </div>
          </Card>
        ))}
      </div>
    </>
  )
}
