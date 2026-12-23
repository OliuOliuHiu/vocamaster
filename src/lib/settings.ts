import { useSyncExternalStore } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '@/db/db'
import type { TopicChoice } from '@/features/topics/themes'

export interface AppSettings {
  newWordsPerDay: number
  newSentencesPerDay: number
  /** Tỉ lệ thẻ từ trong phiên học (0..1) */
  wordRatio: number
  desiredRetention: number
  autoPlayAudio: boolean
  speechRate: number
  enVoice: 'en-US' | 'en-GB'
  /** Giọng người học tự chọn theo tên (để trống = tự chọn giọng tốt nhất) */
  voiceNames: { en?: string; zh?: string }
  /** Hệ số tốc độ riêng cho tiếng Trung (chậm hơn để nghe rõ thanh điệu) */
  zhSpeechRate: number
  speakingThreshold: number
  forceRetry: boolean
  soundEffects: boolean
  /** Trả lời đúng thì tự sang thẻ sau ít giây với mức gợi ý (sai thì luôn chờ người học tự chấm) */
  autoAdvance: boolean
  /** Mèo trong game tiếng Trung cà khịa khi chơi dở (tắt = mèo hiền, chỉ động viên) */
  catSass: boolean
  /** Lưu cục bộ trong IndexedDB của trình duyệt này */
  apiKeys: { claude?: string; openai?: string; gemini?: string; unsplash?: string; pexels?: string; pixabay?: string }
  aiModel: string
  /** Hiển thị tiếng Trung */
  showPinyin: boolean
  toneColors: boolean
  showHanViet: boolean
  /** Phiên âm kiểu Việt cạnh pinyin ("tuầy bu chỉ"), gần đúng, cho người mới */
  showViReading: boolean
  /** Luyện viết tay chữ Hán: tô nét khi gặp chữ mới, rồi tự viết lại. Mặc định chỉ HSK 1–2 */
  handwriting: 'hsk12' | 'all' | 'off'
  /** Hệ cấp HSK dùng để phân loại trong Kho */
  hskSystem: '3.0' | '2.0'
  /** Hiện emoji minh họa cạnh từ (emoji tự gán đôi khi lạc nghĩa) */
  showEmoji: boolean
  /** Mục tiêu thời gian học mỗi ngày (phút) */
  dailyMinutes: number
  /** Nhắc học mỗi ngày lúc `time` (giờ:phút địa phương) nếu hôm đó chưa học */
  reminder: { enabled: boolean; time: string }
  /** Sao lưu tự động: tần suất và lần gần nhất */
  autoBackup: 'off' | 'daily' | 'weekly'
  lastBackupAt?: string
  /** Lần làm bài kiểm tra trình độ gần nhất (ISO) — có rồi thì không mời làm lại */
  placementAt?: string
  /** Lựa chọn gần nhất ở màn hình học theo chủ đề (ngôn ngữ, cấp, chủ đề) */
  topicChoice?: TopicChoice
  /** Bỏ qua gợi ý "Nền tảng đề xuất": phiên chủ đề không xen từ nền */
  skipFoundation?: boolean
  /** Cách sao lưu của lần gần nhất: ghi vào thư mục đã chọn, hay tạo file tải về */
  lastBackupKind?: 'folder' | 'download'
  /** Người dùng đã bỏ qua lời nhắc thiết lập sao lưu */
  backupNudgeDismissed?: boolean
  /** Ngày gần nhất (dayKey) bài ôn còn tồn quá mức một ngày — để thẻ mới quay lại từ từ */
  comebackDay?: string
  /** Ngày bắt đầu đợt tồn đọng hiện tại (dayKey) — để đếm "đã ôn X thẻ kể từ khi quay lại"; hết tồn thì xóa */
  comebackSince?: string
}

export const DEFAULT_SETTINGS: AppSettings = {
  // Khớp với 10 phút mỗi ngày (xem newCardsForMinutes)
  newWordsPerDay: 5,
  newSentencesPerDay: 3,
  wordRatio: 0.5,
  desiredRetention: 0.9,
  autoPlayAudio: true,
  speechRate: 1,
  enVoice: 'en-US',
  voiceNames: {},
  zhSpeechRate: 0.85,
  speakingThreshold: 0.8,
  forceRetry: true,
  soundEffects: true,
  autoAdvance: true,
  catSass: true,
  apiKeys: {},
  aiModel: 'claude-sonnet-5-5',
  showPinyin: true,
  toneColors: true,
  showHanViet: true,
  showViReading: true,
  hskSystem: '3.0',
  handwriting: 'hsk12',
  // Emoji tự gán đôi khi lạc nghĩa (vd. "last" → 🔚) nên mặc định tắt; ai thích thì bật trong Cài đặt
  showEmoji: false,
  dailyMinutes: 10,
  reminder: { enabled: false, time: '20:00' },
  autoBackup: 'off',
}

const KEY = 'app'

export async function getSettings(): Promise<AppSettings> {
  const row = await db.settings.get(KEY)
  return { ...DEFAULT_SETTINGS, ...(row?.value as Partial<AppSettings> | undefined) }
}

// Thay đổi vừa bấm được áp dụng ngay trên giao diện (lạc quan), trước khi IndexedDB ghi xong
let optimistic: Partial<AppSettings> = {}
const listeners = new Set<() => void>()
const emit = () => listeners.forEach((l) => l())

export async function saveSettings(patch: Partial<AppSettings>) {
  optimistic = { ...optimistic, ...patch }
  emit()
  const current = await getSettings()
  await db.settings.put({ key: KEY, value: { ...current, ...patch } })
}

export function useSettings(): AppSettings {
  const row = useLiveQuery(() => db.settings.get(KEY), [])
  const pending = useSyncExternalStore(
    (l) => (listeners.add(l), () => listeners.delete(l)),
    () => optimistic,
  )
  return { ...DEFAULT_SETTINGS, ...(row?.value as Partial<AppSettings> | undefined), ...pending }
}
