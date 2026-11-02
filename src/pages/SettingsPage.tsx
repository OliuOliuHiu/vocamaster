import { Link } from 'react-router'
import { ChevronRight, Database, HardDriveDownload, KeyRound, Languages, SlidersHorizontal, Volume2 } from 'lucide-react'
import { saveSettings, useSettings } from '@/lib/settings'
import { ChineseText } from '@/components/ChineseText'
import { Card, PageHeader } from '@/components/ui'

export default function SettingsPage() {
  const settings = useSettings()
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
        <Link to="/cai-dat/sao-luu" className="block">
          <Card className="flex items-center gap-4 transition hover:ring-indigo-300">
            <HardDriveDownload className="size-6 text-indigo-500" />
            <div className="flex-1">
              <p className="font-semibold">Sao lưu và nhập/xuất</p>
              <p className="text-sm text-slate-500">Sao lưu JSON (kèm ảnh), xuất CSV cho Anki, nhập danh sách từ</p>
            </div>
            <ChevronRight className="size-5 text-slate-400" />
          </Card>
        </Link>

        <Card className="space-y-3">
          <p className="flex items-center gap-2 font-semibold">
            <Languages className="size-6 text-indigo-500" /> Hiển thị tiếng Trung
          </p>
          <p className="text-center text-3xl">
            <ChineseText text="我觉得还可以" />
          </p>
          {(
            [
              ['showPinyin', 'Pinyin trên chữ'],
              ['toneColors', 'Màu thanh điệu (1 đỏ · 2 cam · 3 xanh lá · 4 xanh dương · nhẹ xám)'],
              ['showHanViet', 'Âm Hán Việt'],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="flex items-center justify-between gap-3 text-sm">
              {label}
              <input type="checkbox" className="size-5 accent-indigo-500" checked={settings[key]} onChange={(e) => saveSettings({ [key]: e.target.checked })} />
            </label>
          ))}
          <label className="flex items-center justify-between gap-3 text-sm">
            Phân cấp trong Kho theo
            <select
              className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 dark:border-slate-700 dark:bg-slate-900"
              value={settings.hskSystem}
              onChange={(e) => saveSettings({ hskSystem: e.target.value as '3.0' | '2.0' })}
            >
              <option value="3.0">HSK 3.0 (mặc định)</option>
              <option value="2.0">HSK 2.0</option>
            </select>
          </label>
        </Card>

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
