import { createBrowserRouter, RouterProvider } from 'react-router'
import { Layout } from '@/components/Layout'
import HomePage from '@/pages/HomePage'
import LibraryPage from '@/pages/LibraryPage'
import WordDetailPage from '@/pages/WordDetailPage'
import SettingsPage from '@/pages/SettingsPage'
import DataDecksPage from '@/pages/DataDecksPage'
import ComingSoonPage from '@/pages/ComingSoonPage'

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/hoc', element: <ComingSoonPage title="Học" stage={4}>Phiên học hằng ngày, FSRS, thang độ khó và bài tập.</ComingSoonPage> },
      { path: '/them', element: <ComingSoonPage title="Thêm" stage={6}>Thêm từ của bạn, bắt câu, OCR, phụ đề.</ComingSoonPage> },
      { path: '/kho', element: <LibraryPage /> },
      { path: '/kho/tu/:id', element: <WordDetailPage /> },
      { path: '/thong-ke', element: <ComingSoonPage title="Thống kê" stage={8}>Streak, heatmap, tiến độ từng cấp, dự báo ôn tập.</ComingSoonPage> },
      { path: '/cai-dat', element: <SettingsPage /> },
      { path: '/cai-dat/du-lieu', element: <DataDecksPage /> },
      { path: '*', element: <ComingSoonPage title="Không tìm thấy trang" stage={0} /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
