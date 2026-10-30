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
}

const KEY = 'app'

export async function getSettings(): Promise<AppSettings> {
  const row = await db.settings.get(KEY)
  return { ...DEFAULT_SETTINGS, ...(row?.value as Partial<AppSettings> | undefined) }
}

export async function saveSettings(patch: Partial<AppSettings>) {
  const current = await getSettings()
  await db.settings.put({ key: KEY, value: { ...current, ...patch } })
}

export function useSettings(): AppSettings {
  const row = useLiveQuery(() => db.settings.get(KEY), [])
  return { ...DEFAULT_SETTINGS, ...(row?.value as Partial<AppSettings> | undefined) }
}
