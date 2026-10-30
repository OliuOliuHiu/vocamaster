import { useSearchParams } from 'react-router'
import { useLiveQuery } from 'dexie-react-hooks'
import { BookPlus, FileText, HelpCircle, ImageUp, Inbox, ListPlus, MessageSquarePlus } from 'lucide-react'
import { WordComposer } from '@/features/add/WordComposer'
import { QuickAdd } from '@/features/capture/QuickAdd'
import { BulkWords, OcrImport, SubtitleImport, inboxCount } from '@/features/capture/Importers'
import { InboxPanel } from '@/features/capture/InboxPanel'
import { CaptureGuide } from '@/features/capture/CaptureGuide'
import { useToast } from '@/components/Toast'
import { Card, PageHeader, cx } from '@/components/ui'

const TABS = [
  { id: 'tu', label: 'Từ', icon: BookPlus },
  { id: 'cau', label: 'Câu', icon: MessageSquarePlus },
  { id: 'inbox', label: 'Inbox', icon: Inbox },
  { id: 'hang-loat', label: 'Nhiều từ', icon: ListPlus },
  { id: 'anh', label: 'Ảnh chụp', icon: ImageUp },
  { id: 'phu-de', label: 'Phụ đề', icon: FileText },
  { id: 'huong-dan', label: 'Cách bắt câu', icon: HelpCircle },
] as const

export default function AddPage() {
  const [params, setParams] = useSearchParams()
  const tab = params.get('tab') ?? 'tu'
  const count = useLiveQuery(inboxCount, [])
  const toast = useToast()

  return (
    <>
      <PageHeader title="Thêm" subtitle="Thêm từ bạn gặp ngoài đời, bắt câu từ phim, báo, tin nhắn — app tự tìm câu ví dụ, hình và phát âm." />
      <nav className="-mx-4 mb-5 flex gap-1.5 overflow-x-auto px-4 pb-1" role="tablist">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            role="tab"
            aria-selected={tab === id}
            onClick={() => setParams({ tab: id }, { replace: true })}
            className={cx(
              'flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium transition',
              tab === id ? 'bg-indigo-500 text-white' : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-800',
            )}
          >
            <Icon className="size-4" /> {label}
            {id === 'inbox' && !!count && <span className={cx('rounded-full px-1.5 text-xs', tab === id ? 'bg-white/25' : 'bg-amber-100 text-amber-800')}>{count}</span>}
          </button>
        ))}
      </nav>

      {tab === 'tu' && <WordComposer onSaved={(_, w) => toast.show(`Đã lưu “${w}” — từ sẽ xuất hiện trong phiên học tới`)} />}
      {tab === 'cau' && (
        <Card>
          <h3 className="mb-1 font-semibold">Thêm nhanh câu bạn vừa gặp</h3>
          <p className="mb-3 text-sm text-slate-500">Câu vào Inbox; bạn duyệt, chọn từ khóa và nghĩa sau.</p>
          <QuickAdd onAdded={() => toast.show('Đã thêm vào Inbox')} />
        </Card>
      )}
      {tab === 'inbox' && <InboxPanel onToast={toast.show} />}
      {tab === 'hang-loat' && <BulkWords />}
      {tab === 'anh' && <OcrImport />}
      {tab === 'phu-de' && <SubtitleImport />}
      {tab === 'huong-dan' && <CaptureGuide />}
      {toast.node}
    </>
  )
}
