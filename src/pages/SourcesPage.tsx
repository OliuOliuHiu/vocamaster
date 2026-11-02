import { Link } from 'react-router'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import { Card, PageHeader } from '@/components/ui'

const SOURCES: { name: string; url: string; license: string; use: string; author: string }[] = [
  { name: 'CEFR-J Vocabulary Profile 1.5', url: 'https://github.com/openlanguageprofiles/olp-en-cefrj', license: 'Miễn phí cho nghiên cứu và thương mại, ghi nguồn', use: 'Danh sách từ tiếng Anh A2–B2 theo cấp CEFR', author: 'Tono Laboratory, Tokyo University of Foreign Studies (TUFS)' },
  { name: 'Octanove Vocabulary Profile C1/C2', url: 'https://github.com/openlanguageprofiles/olp-en-cefrj', license: 'CC BY-SA 4.0', use: 'Danh sách từ tiếng Anh C1', author: 'Octanove Labs' },
  { name: 'complete-hsk-vocabulary', url: 'https://github.com/drkameleon/complete-hsk-vocabulary', license: 'MIT', use: 'Từ vựng HSK 3.0 cấp 1–4, nhãn HSK 2.0, pinyin, bộ thủ', author: 'drkameleon' },
  { name: 'Tatoeba', url: 'https://tatoeba.org', license: 'CC BY 2.0 FR', use: 'Câu ví dụ Anh–Việt, Trung–Việt, Trung–Anh (mỗi câu ghi số hiệu Tatoeba)', author: 'Cộng đồng Tatoeba' },
  { name: 'CC-CEDICT', url: 'https://www.mdbg.net/chinese/dictionary?page=cc-cedict', license: 'CC BY-SA 4.0', use: 'Từ điển Trung–Anh để tra offline', author: 'MDBG, dựa trên CEDICT của Paul Denisowski' },
  { name: 'CVDICT', url: 'https://github.com/ph0ngp/CVDICT', license: 'CC BY-SA 4.0', use: 'Nghĩa tiếng Việt của từ tiếng Trung, tra offline', author: 'Phong Phan (dịch từ CC-CEDICT)' },
  { name: 'Make Me a Hanzi / hanzi-writer-data', url: 'https://github.com/chanind/hanzi-writer-data', license: 'Arphic Public License', use: 'Dữ liệu nét chữ Hán (thứ tự nét, luyện viết)', author: 'Make Me a Hanzi, Arphic Technology' },
  { name: 'emojilib', url: 'https://github.com/muan/emojilib', license: 'MIT', use: 'Gợi ý emoji theo từ khóa', author: 'Mu-An Chiou' },
]

const IMAGES = [
  { name: 'Unsplash', url: 'https://unsplash.com/license', note: 'Giấy phép Unsplash — ghi tên tác giả và Unsplash dưới mỗi ảnh' },
  { name: 'Pexels', url: 'https://www.pexels.com/license/', note: 'Giấy phép Pexels — ghi tên tác giả và Pexels' },
  { name: 'Pixabay', url: 'https://pixabay.com/service/license-summary/', note: 'Giấy phép nội dung Pixabay — ghi tên tác giả và Pixabay' },
]

export default function SourcesPage() {
  return (
    <>
      <Link to="/cai-dat" className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-indigo-600">
        <ArrowLeft className="size-4" /> Cài đặt
      </Link>
      <PageHeader title="Nguồn dữ liệu và giấy phép" subtitle="VocaMaster được xây dựng trên các bộ dữ liệu mở dưới đây. Cảm ơn các tác giả và cộng đồng!" />
      <div className="space-y-3">
        {SOURCES.map((s) => (
          <Card key={s.name} className="p-4">
            <a href={s.url} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 font-semibold text-indigo-700 hover:underline dark:text-indigo-300">
              {s.name} <ExternalLink className="size-3.5" />
            </a>
            <p className="text-sm">{s.use}</p>
            <p className="text-xs text-slate-500">
              {s.author} · Giấy phép: {s.license}
            </p>
          </Card>
        ))}
        <Card className="p-4">
          <p className="mb-2 font-semibold">Ảnh minh họa</p>
          <ul className="space-y-1 text-sm">
            {IMAGES.map((i) => (
              <li key={i.name}>
                <a href={i.url} target="_blank" rel="noreferrer" className="font-medium text-indigo-700 hover:underline dark:text-indigo-300">
                  {i.name}
                </a>{' '}
                — {i.note}
              </li>
            ))}
          </ul>
        </Card>
        <Card className="p-4 text-sm text-slate-600 dark:text-slate-300">
          Nghĩa tiếng Việt, ghi chú, câu ví dụ “AI tạo” và bản dịch “dịch: AI” được tạo bằng Claude (Anthropic) và kiểm tra tự động; có thể còn sai sót — bạn có thể sửa
          trực tiếp trên thẻ. Dữ liệu phái sinh từ nguồn CC BY-SA được chia sẻ theo cùng giấy phép.
        </Card>
      </div>
    </>
  )
}
