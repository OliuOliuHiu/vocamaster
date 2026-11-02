import { lazy, Suspense } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import { Layout } from '@/components/Layout'
import HomePage from '@/pages/HomePage'
const LibraryPage = lazy(() => import('@/pages/LibraryPage'))
const WordDetailPage = lazy(() => import('@/pages/WordDetailPage'))
const SettingsPage = lazy(() => import('@/pages/SettingsPage'))
const DataDecksPage = lazy(() => import('@/pages/DataDecksPage'))
const ComingSoonPage = lazy(() => import('@/pages/ComingSoonPage'))
const LearnPage = lazy(() => import('@/pages/LearnPage'))
const SessionPage = lazy(() => import('@/features/study/SessionPage'))
const DialoguesPage = lazy(() => import('@/pages/DialoguesPage'))
const DialoguePage = lazy(() => import('@/pages/DialoguePage'))
const HandsFreePage = lazy(() => import('@/pages/HandsFreePage'))
const AddPage = lazy(() => import('@/pages/AddPage'))
const ApiKeysPage = lazy(() => import('@/pages/ApiKeysPage'))
const ShareReceiverPage = lazy(() => import('@/pages/ShareReceiverPage'))
const BackupPage = lazy(() => import('@/pages/BackupPage'))
const StatsPage = lazy(() => import('@/pages/StatsPage'))
const SourcesPage = lazy(() => import('@/pages/SourcesPage'))
const GuidePage = lazy(() => import('@/pages/GuidePage'))
const MatchGamePage = lazy(() => import('@/pages/MatchGamePage'))
const PlacementPage = lazy(() => import('@/pages/PlacementPage'))

const router = createBrowserRouter([
  // Phiên học toàn màn hình (không có thanh điều hướng)
  { path: '/hoc/phien', element: <SessionPage /> },
  // Nhận câu chia sẻ (bookmarklet, Web Share Target, Shortcuts)
  { path: '/chia-se', element: <ShareReceiverPage /> },
  {
    element: <Layout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/hoc', element: <LearnPage /> },
      { path: '/hoc/hoi-thoai', element: <DialoguesPage /> },
      { path: '/hoc/hoi-thoai/:id', element: <DialoguePage /> },
      { path: '/hoc/ranh-tay', element: <HandsFreePage /> },
      { path: '/hoc/ghep-cap', element: <MatchGamePage /> },
      { path: '/hoc/kiem-tra', element: <PlacementPage /> },
      { path: '/them', element: <AddPage /> },
      { path: '/kho', element: <LibraryPage /> },
      { path: '/kho/tu/:id', element: <WordDetailPage /> },
      { path: '/thong-ke', element: <StatsPage /> },
      { path: '/cai-dat', element: <SettingsPage /> },
      { path: '/cai-dat/du-lieu', element: <DataDecksPage /> },
      { path: '/cai-dat/api', element: <ApiKeysPage /> },
      { path: '/cai-dat/sao-luu', element: <BackupPage /> },
      { path: '/cai-dat/nguon', element: <SourcesPage /> },
      { path: '/huong-dan', element: <GuidePage /> },
      { path: '*', element: <ComingSoonPage title="Không tìm thấy trang" stage={0} /> },
    ],
  },
])

export default function App() {
  return (
    <Suspense fallback={<p className="p-8 text-center text-slate-400">Đang tải…</p>}>
      <RouterProvider router={router} />
    </Suspense>
  )
}
