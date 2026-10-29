import { useCallback, useState } from 'react'
import type { Language } from '@/lib/data-schema'
import { speak } from '@/lib/speech'
import { useSettings } from '@/lib/settings'

/** Phát âm theo cài đặt (tốc độ, giọng Anh-Mỹ/Anh-Anh), giữ lỗi để hiển thị. */
export function useSpeak() {
  const settings = useSettings()
  const [error, setError] = useState<string | null>(null)
  const say = useCallback(
    async (text: string, language: Language, rate?: number) => {
      const err = await speak(text, language, { rate: rate ?? settings.speechRate, enVoice: settings.enVoice })
      setError(err)
    },
    [settings.speechRate, settings.enVoice],
  )
  return { say, error, autoPlay: settings.autoPlayAudio }
}
