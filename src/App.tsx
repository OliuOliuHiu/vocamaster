import { createBrowserRouter, RouterProvider } from 'react-router'
import { Layout } from '@/components/Layout'
import HomePage from '@/pages/HomePage'
import LibraryPage from '@/pages/LibraryPage'
import WordDetailPage from '@/pages/WordDetailPage'
import SettingsPage from '@/pages/SettingsPage'
import DataDecksPage from '@/pages/DataDecksPage'
import ComingSoonPage from '@/pages/ComingSoonPage'
import LearnPage from '@/pages/LearnPage'
import SessionPage from '@/features/study/SessionPage'
import DialoguesPage from '@/pages/DialoguesPage'
import DialoguePage from '@/pages/DialoguePage'
import HandsFreePage from '@/pages/HandsFreePage'
import AddPage from '@/pages/AddPage'
import ApiKeysPage from '@/pages/ApiKeysPage'
import ShareReceiverPage from '@/pages/ShareReceiverPage'
import BackupPage from '@/pages/BackupPage'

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
      { path: '/them', element: <AddPage /> },
      { path: '/kho', element: <LibraryPage /> },
      { path: '/kho/tu/:id', element: <WordDetailPage /> },
      { path: '/thong-ke', element: <ComingSoonPage title="Thống kê" stage={8}>Streak, heatmap, tiến độ từng cấp, dự báo ôn tập.</ComingSoonPage> },
      { path: '/cai-dat', element: <SettingsPage /> },
      { path: '/cai-dat/du-lieu', element: <DataDecksPage /> },
      { path: '/cai-dat/api', element: <ApiKeysPage /> },
      { path: '/cai-dat/sao-luu', element: <BackupPage /> },
      { path: '*', element: <ComingSoonPage title="Không tìm thấy trang" stage={0} /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
