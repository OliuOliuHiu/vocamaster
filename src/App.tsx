import { lazy, Suspense, useEffect } from 'react'
import { useSettings } from '@/lib/settings'
import { setSpeechPrefs } from '@/lib/speech'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router'
import { Layout } from '@/components/Layout'
import HomePage from '@/pages/HomePage'
import { SyncInteractionDialog } from '@/sync/SyncDialogs'
const LibraryPage = lazy(() => import('@/pages/LibraryPage'))
const WordDetailPage = lazy(() => import('@/pages/WordDetailPage'))
const SettingsPage = lazy(() => import('@/pages/SettingsPage'))
const DataDecksPage = lazy(() => import('@/pages/DataDecksPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))
const LearnPage = lazy(() => import('@/pages/LearnPage'))
const SessionPage = lazy(() => import('@/features/study/SessionPage'))
const HandsFreePage = lazy(() => import('@/pages/HandsFreePage'))
const AddPage = lazy(() => import('@/pages/AddPage'))
const ApiKeysPage = lazy(() => import('@/pages/ApiKeysPage'))
const ShareReceiverPage = lazy(() => import('@/pages/ShareReceiverPage'))
const BackupPage = lazy(() => import('@/pages/BackupPage'))
const StatsPage = lazy(() => import('@/pages/StatsPage'))
const SourcesPage = lazy(() => import('@/pages/SourcesPage'))
const GuidePage = lazy(() => import('@/pages/GuidePage'))
const AdventurePage = lazy(() => import('@/pages/AdventurePage'))
const HangmanPage = lazy(() => import('@/pages/HangmanPage'))
const BossGamePage = lazy(() => import('@/pages/BossGamePage'))
const ToneGamePage = lazy(() => import('@/pages/ZhGamesPage').then((m) => ({ default: m.ToneGamePage })))
const ChainGamePage = lazy(() => import('@/pages/ZhGamesPage').then((m) => ({ default: m.ChainGamePage })))
const WritingPage = lazy(() => import('@/pages/WritingPage'))
const PlacementPage = lazy(() => import('@/pages/PlacementPage'))
const FreeSpeakingPage = lazy(() => import('@/pages/FreeSpeakingPage'))
const OnboardingPage = lazy(() => import('@/pages/OnboardingPage'))
const TopicsPage = lazy(() => import('@/pages/TopicsPage'))
const TopicDetailPage = lazy(() => import('@/pages/TopicDetailPage'))
const DictationPage = lazy(() => import('@/pages/DictationPage'))
const DictationLessonPage = lazy(() => import('@/pages/DictationLessonPage'))

const router = createBrowserRouter([
  // Phiên học toàn màn hình (không có thanh điều hướng)
  { path: '/learn/session', element: <SessionPage /> },
  // Bài chép chính tả: toàn màn hình như phiên học
  { path: '/learn/dictation/:id', element: <DictationLessonPage /> },
  // Game tiếng Trung: toàn màn hình để các ô trả lời luôn nằm trong tầm mắt
  { path: '/learn/tones', element: <ToneGamePage /> },
  { path: '/learn/word-chain', element: <ChainGamePage /> },
  // Nhận câu chia sẻ (bookmarklet, Web Share Target, Shortcuts)
  { path: '/share', element: <ShareReceiverPage /> },
  {
    element: <Layout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/learn', element: <LearnPage /> },
      { path: '/learn/topics', element: <TopicsPage /> },
      { path: '/learn/topics/:theme', element: <TopicDetailPage /> },
      { path: '/learn/hands-free', element: <HandsFreePage /> },
      { path: '/learn/adventure', element: <AdventurePage /> },
      // Ghép cặp đã được thay bằng Mèo phiêu lưu ký
      { path: '/learn/match', element: <Navigate to="/learn/adventure" replace /> },
      { path: '/learn/hangman', element: <HangmanPage /> },
      { path: '/learn/boss', element: <BossGamePage /> },
      { path: '/learn/writing', element: <WritingPage /> },
      // Hành trình chữ Hán đã tách thành các game riêng ở trang Học
      { path: '/learn/journey', element: <Navigate to="/learn" replace /> },
      { path: '/learn/placement', element: <PlacementPage /> },
      { path: '/learn/free-speaking', element: <FreeSpeakingPage /> },
      { path: '/learn/dictation', element: <DictationPage /> },
      { path: '/onboarding', element: <OnboardingPage /> },
      { path: '/add', element: <AddPage /> },
      { path: '/library', element: <LibraryPage /> },
      { path: '/library/words/:id', element: <WordDetailPage /> },
      { path: '/stats', element: <StatsPage /> },
      { path: '/settings', element: <SettingsPage /> },
      { path: '/settings/decks', element: <DataDecksPage /> },
      { path: '/settings/api-keys', element: <ApiKeysPage /> },
      { path: '/settings/backup', element: <BackupPage /> },
      { path: '/settings/sources', element: <SourcesPage /> },
      { path: '/guide', element: <GuidePage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

/** Đưa lựa chọn giọng đọc trong Cài đặt vào bộ phát âm, dùng chung cho mọi trang. */
function SpeechPrefsSync() {
  const { voiceNames, zhSpeechRate } = useSettings()
  useEffect(() => setSpeechPrefs({ voiceNames, zhRate: zhSpeechRate }), [voiceNames, zhSpeechRate])
  return null
}

export default function App() {
  return (
    <>
    <SpeechPrefsSync />
    <SyncInteractionDialog />
    <Suspense fallback={<p className="p-8 text-center text-ink-400">Đang tải…</p>}>
      <RouterProvider router={router} />
    </Suspense>
    </>
  )
}
