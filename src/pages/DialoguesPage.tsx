import { Link } from 'react-router'
import { useLiveQuery } from 'dexie-react-hooks'
import { ArrowLeft, MessagesSquare } from 'lucide-react'
import { db } from '@/db/db'
import { SITUATION_TITLES } from '@/db/cards'
import { Card, EmptyState, PageHeader } from '@/components/ui'

export default function DialoguesPage() {
  const dialogues = useLiveQuery(() => db.dialogues.toArray(), [])
  if (!dialogues) return null
  return (
    <>
      <Link to="/learn" className="mb-4 inline-flex items-center gap-1 text-sm text-ink-500 hover:text-brand-600">
        <ArrowLeft className="size-4" /> Học
      </Link>
      <PageHeader title="Hội thoại mini" subtitle="Nghe cả đoạn, rồi đóng vai một bên: app đọc lời bên kia, bạn nói phần của mình." />
      {dialogues.length === 0 && (
        <EmptyState icon={<MessagesSquare className="size-10" />} title="Chưa có hội thoại">
          Bật bộ “Câu tình huống” trong{' '}
          <Link to="/settings/decks" className="font-medium text-brand-600 hover:underline">
            Cài đặt → Bộ dữ liệu
          </Link>
          .
        </EmptyState>
      )}
      {(['en', 'zh'] as const).map((lang) => {
        const list = dialogues.filter((d) => d.language === lang)
        if (!list.length) return null
        return (
          <section key={lang} className="mb-6">
            <h2 className="mb-3 text-lg font-semibold">{lang === 'en' ? '🇬🇧 Tiếng Anh' : '🇨🇳 Tiếng Trung'}</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {list.map((d) => (
                <Link key={d.id} to={`/learn/dialogues/${d.id}`}>
                  <Card className="flex items-center gap-4 transition hover:ring-brand-300">
                    <span className="text-3xl">{SITUATION_TITLES[d.situation]?.emoji ?? '💬'}</span>
                    <div>
                      <p className="font-semibold">{d.title}</p>
                      <p className="text-sm text-ink-500">
                        {SITUATION_TITLES[d.situation]?.title} · {d.lines.length} lượt lời
                      </p>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        )
      })}
    </>
  )
}
