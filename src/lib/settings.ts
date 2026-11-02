import { useSyncExternalStore } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '@/db/db'

export interface AppSettings {
  newWordsPerDay: number
  newSentencesPerDay: number
  /** Tỉ lệ thẻ từ trong phiên học (0..1) */
  wordRatio: number
  desiredRetention: number
  autoPlayAudio: boolean
  speechRate: number
  enVoice: 'en-US' | 'en-GB'
  speakingThreshold: number
  forceRetry: boolean
  soundEffects: boolean
  /** Lưu cục bộ trong IndexedDB của trình duyệt này */
  apiKeys: { claude?: string; unsplash?: string; pexels?: string; pixabay?: string }
  aiModel: string
  /** Hiển thị tiếng Trung */
  showPinyin: boolean
  toneColors: boolean
  showHanViet: boolean
  /** Hệ cấp HSK dùng để phân loại trong Kho */
  hskSystem: '3.0' | '2.0'
}

export const DEFAULT_SETTINGS: AppSettings = {
  newWordsPerDay: 10,
  newSentencesPerDay: 5,
  wordRatio: 0.5,
  desiredRetention: 0.9,
  autoPlayAudio: true,
  speechRate: 1,
  enVoice: 'en-US',
  speakingThreshold: 0.8,
  forceRetry: true,
  soundEffects: true,
  apiKeys: {},
  aiModel: 'claude-sonnet-5-5',
  showPinyin: true,
  toneColors: true,
  showHanViet: true,
  hskSystem: '3.0',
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
