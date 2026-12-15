import { lazy, Suspense, useEffect } from 'react'
import { useSettings } from '@/lib/settings'
import { setSpeechPrefs } from '@/lib/speech'
import { createBrowserRouter, RouterProvider } from 'react-router'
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
const MatchGamePage = lazy(() => import('@/pages/MatchGamePage'))
const HangmanPage = lazy(() => import('@/pages/HangmanPage'))
const WritingPage = lazy(() => import('@/pages/WritingPage'))
const JourneyPage = lazy(() => import('@/pages/JourneyPage'))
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
      { path: '/learn/match', element: <MatchGamePage /> },
      { path: '/learn/hangman', element: <HangmanPage /> },
      { path: '/learn/writing', element: <WritingPage /> },
      { path: '/learn/journey', element: <JourneyPage /> },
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
