/** Phát âm bằng Web Speech API (speechSynthesis). */
import type { Language } from './data-schema'

export const SPEECH_ERRORS = {
  unsupported: 'Trình duyệt này không hỗ trợ đọc thành tiếng. Hãy dùng Chrome, Edge hoặc Safari bản mới.',
  noZhVoice:
    'Máy chưa có giọng đọc tiếng Trung (zh-CN). Trên Windows: Cài đặt → Thời gian và ngôn ngữ → Giọng nói → thêm giọng Tiếng Trung. Trên Android: cài "Dịch vụ chuyển văn bản thành giọng nói của Google" và tải giọng Tiếng Trung.',
  noEnVoice: 'Máy chưa có giọng đọc tiếng Anh. Hãy cài thêm giọng tiếng Anh trong cài đặt hệ thống.',
} as const

export function speechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

let voicesReady: Promise<SpeechSynthesisVoice[]> | null = null

function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  if (!speechSupported()) return Promise.resolve([])
  voicesReady ??= new Promise((resolve) => {
    const now = speechSynthesis.getVoices()
    if (now.length) return resolve(now)
    const done = () => resolve(speechSynthesis.getVoices())
    speechSynthesis.addEventListener('voiceschanged', done, { once: true })
    setTimeout(done, 1500) // một số trình duyệt không bắn sự kiện
  })
  return voicesReady
}

export function pickVoice(voices: SpeechSynthesisVoice[], language: Language, enVariant: 'en-US' | 'en-GB' = 'en-US') {
  const norm = (l: string) => l.replace('_', '-').toLowerCase()
  if (language === 'zh') {
    return (
      voices.find((v) => norm(v.lang) === 'zh-cn') ??
      voices.find((v) => norm(v.lang).startsWith('cmn')) ??
      voices.find((v) => norm(v.lang).startsWith('zh') && !/hk|yue/.test(norm(v.lang)))
    )
  }
  const want = enVariant.toLowerCase()
  const exact = voices.filter((v) => norm(v.lang) === want)
  return exact.find((v) => /google|natural|premium|enhanced/i.test(v.name)) ?? exact[0] ?? voices.find((v) => norm(v.lang).startsWith('en'))
}

/** Đọc một đoạn. Trả về thông báo lỗi tiếng Việt nếu không đọc được, ngược lại null. */
export async function speak(
  text: string,
  language: Language,
  opts: { rate?: number; enVoice?: 'en-US' | 'en-GB' } = {},
): Promise<string | null> {
  if (!speechSupported()) return SPEECH_ERRORS.unsupported
  const voice = pickVoice(await loadVoices(), language, opts.enVoice)
  speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = language === 'zh' ? 'zh-CN' : (opts.enVoice ?? 'en-US')
  if (voice) u.voice = voice
  u.rate = opts.rate ?? 1
  speechSynthesis.speak(u)
  if (!voice) return language === 'zh' ? SPEECH_ERRORS.noZhVoice : SPEECH_ERRORS.noEnVoice
  return null
}

export function stopSpeaking() {
  if (speechSupported()) speechSynthesis.cancel()
}

/** Có giọng đọc tiếng Việt không (dùng cho nghe rảnh tay: đọc nghĩa). */
export async function hasVoice(lang: 'vi' | Language): Promise<boolean> {
  const voices = await loadVoices()
  return voices.some((v) => v.lang.toLowerCase().replace('_', '-').startsWith(lang === 'zh' ? 'zh' : lang))
}

/**
 * Đọc rồi chờ đọc xong (để nối các câu trong hội thoại / nghe rảnh tay).
 * Không có giọng phù hợp hoặc trình duyệt không báo kết thúc → chờ theo độ dài câu.
 */
export async function speakAndWait(
  text: string,
  lang: 'vi' | Language,
  opts: { rate?: number; enVoice?: 'en-US' | 'en-GB'; signal?: AbortSignal } = {},
): Promise<void> {
  const rate = opts.rate ?? 1
  const estimate = Math.max(1200, ((lang === 'zh' ? [...text].length * 260 : text.length * 70) / rate) + 600)
  if (!speechSupported()) return sleep(estimate, opts.signal)
  const voices = await loadVoices()
  const voice =
    lang === 'vi'
      ? voices.find((v) => v.lang.toLowerCase().replace('_', '-').startsWith('vi'))
      : pickVoice(voices, lang, opts.enVoice)
  if (!voice && lang === 'vi') return sleep(estimate, opts.signal)
  speechSynthesis.cancel()
  return new Promise((resolve) => {
    const u = new SpeechSynthesisUtterance(text)
    u.lang = lang === 'vi' ? 'vi-VN' : lang === 'zh' ? 'zh-CN' : (opts.enVoice ?? 'en-US')
    if (voice) u.voice = voice
    u.rate = rate
    let done = false
    const end = () => {
      if (done) return
      done = true
      clearTimeout(timer)
      resolve()
    }
    const timer = setTimeout(end, estimate * 2.5)
    u.onend = end
    u.onerror = end
    opts.signal?.addEventListener('abort', () => {
      speechSynthesis.cancel()
      end()
    })
    speechSynthesis.speak(u)
  })
}

export function sleep(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve) => {
    const t = setTimeout(resolve, ms)
    signal?.addEventListener('abort', () => {
      clearTimeout(t)
      resolve()
    })
  })
}
