import { useEffect, useRef, useState } from 'react'
import { Bookmark, Copy, Share2, Smartphone } from 'lucide-react'
import { bookmarkletCode } from '@/lib/capture'
import { Button, Card } from '@/components/ui'

export function CaptureGuide() {
  const origin = window.location.origin
  const code = bookmarkletCode(origin)
  const linkRef = useRef<HTMLAnchorElement>(null)
  const [copied, setCopied] = useState(false)
  // React chặn href "javascript:" nên gắn trực tiếp vào phần tử
  useEffect(() => {
    linkRef.current?.setAttribute('href', code)
  }, [code])
  const shortcutUrl = `${origin}/chia-se?text=`

  return (
    <div className="space-y-4">
      <Card className="space-y-2">
        <h3 className="flex items-center gap-2 font-semibold">
          <Bookmark className="size-5 text-indigo-500" /> Máy tính: bookmarklet (bôi đen → bấm là lưu)
        </h3>
        <ol className="list-decimal space-y-1 pl-5 text-sm text-slate-600 dark:text-slate-300">
          <li>Hiện thanh dấu trang của trình duyệt (Ctrl+Shift+B / ⌘+Shift+B).</li>
          <li>
            Kéo nút này lên thanh dấu trang:{' '}
            <a ref={linkRef} onClick={(e) => e.preventDefault()} className="inline-flex items-center gap-1 rounded-lg bg-indigo-500 px-3 py-1 font-medium text-white">
              ＋ VocaMaster
            </a>
          </li>
          <li>Khi đọc báo, xem phụ đề trên web: bôi đen câu → bấm “＋ VocaMaster”. Câu và link nguồn vào thẳng Inbox.</li>
        </ol>
        <Button
          variant="ghost"
          className="px-2 py-1 text-sm"
          onClick={async () => {
            await navigator.clipboard.writeText(code).catch(() => {})
            setCopied(true)
          }}
        >
          <Copy className="size-4" /> {copied ? 'Đã chép mã' : 'Chép mã bookmarklet (nếu không kéo được)'}
        </Button>
      </Card>

      <Card className="space-y-2">
        <h3 className="flex items-center gap-2 font-semibold">
          <Share2 className="size-5 text-indigo-500" /> Android: chia sẻ thẳng vào VocaMaster
        </h3>
        <ol className="list-decimal space-y-1 pl-5 text-sm text-slate-600 dark:text-slate-300">
          <li>Cài VocaMaster lên màn hình chính (Chrome → ⋮ → “Cài đặt ứng dụng”). Phần cài đặt PWA hoàn thiện ở giai đoạn 8.</li>
          <li>Trong bất kỳ ứng dụng nào: bôi đen câu → Chia sẻ → chọn VocaMaster. Câu vào Inbox.</li>
        </ol>
      </Card>

      <Card className="space-y-2">
        <h3 className="flex items-center gap-2 font-semibold">
          <Smartphone className="size-5 text-indigo-500" /> iPhone: phím tắt (Shortcuts)
        </h3>
        <ol className="list-decimal space-y-1 pl-5 text-sm text-slate-600 dark:text-slate-300">
          <li>Mở ứng dụng Phím tắt → bấm “+” để tạo phím tắt mới, đặt tên “Lưu vào VocaMaster”.</li>
          <li>Bấm (i) → bật “Hiển thị trong Bảng chia sẻ”, chọn nhận “Văn bản”.</li>
          <li>
            Thêm tác vụ <strong>URL</strong> với nội dung: <code className="rounded bg-slate-100 px-1 text-xs break-all dark:bg-slate-800">{shortcutUrl}</code> rồi chèn biến <em>Đầu vào phím tắt</em> vào cuối.
          </li>
          <li>Thêm tác vụ <strong>Mã hóa URL</strong> cho đầu vào trước bước URL (để giữ dấu câu), rồi tác vụ <strong>Mở URL</strong>.</li>
          <li>Từ giờ: bôi đen câu trong Safari, Ghi chú… → Chia sẻ → “Lưu vào VocaMaster”.</li>
        </ol>
      </Card>

      <Card className="space-y-1 text-sm text-slate-600 dark:text-slate-300">
        <p className="font-semibold text-slate-900 dark:text-slate-100">Các cách khác</p>
        <p>• Ô <strong>Thêm nhanh</strong> ở trang chủ và tab “Câu”: dán câu, có nút đọc clipboard.</p>
        <p>• Tab <strong>Ảnh chụp</strong>: chụp màn hình phim/truyện rồi để app đọc chữ (OCR).</p>
        <p>• Tab <strong>Phụ đề</strong>: mở file .srt của phim, tích các câu thoại muốn học (giữ mốc thời gian).</p>
      </Card>
    </div>
  )
}
