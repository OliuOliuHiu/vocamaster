import { Link, Navigate, useLocation } from 'react-router'
import { legacyUrl } from '@/lib/legacyRoutes'
import { Compass } from 'lucide-react'
import { Button, EmptyState, PageHeader } from '@/components/ui'

export default function NotFoundPage() {
  const { pathname, search, hash } = useLocation()
  const moved = legacyUrl(pathname, search, hash)
  if (moved) return <Navigate to={moved} replace />
  return (
    <>
      <PageHeader title="Không tìm thấy trang" />
      <EmptyState icon={<Compass className="size-10" />} title="Trang này không có trong sổ tay">
        <p>Có thể đường dẫn bị gõ sai hoặc trang đã được đổi chỗ.</p>
        <Link to="/" className="mt-4 inline-block">
          <Button>Về trang chủ</Button>
        </Link>
      </EmptyState>
    </>
  )
}
