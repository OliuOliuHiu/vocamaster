import { Construction } from 'lucide-react'
import { EmptyState, PageHeader } from '@/components/ui'

export default function ComingSoonPage({ title, stage, children }: { title: string; stage: number; children?: React.ReactNode }) {
  return (
    <>
      <PageHeader title={title} />
      <EmptyState icon={<Construction className="size-10" />} title={`Sẽ có ở giai đoạn ${stage}`}>
        {children}
      </EmptyState>
    </>
  )
}
