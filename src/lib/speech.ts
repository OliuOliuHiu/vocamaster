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

/** Giọng tổng hợp kiểu cũ (espeak qua speech-dispatcher trên Linux…): nghe rè, méo thanh điệu tiếng Trung. */
export function isRoboticVoice(v: Pick<SpeechSynthesisVoice, 'name' | 'voiceURI'>): boolean {
  return /espeak|speechd|speech-dispatcher|festival|pico|mbrola/i.test(`${v.name} ${v.voiceURI}`)
}

const norm = (l: string) => l.replace('_', '-').toLowerCase()

function matchesLanguage(v: SpeechSynthesisVoice, language: Language, enVariant: string): number {
  const l = norm(v.lang)
  if (language === 'zh') {
    if (l === 'zh-cn' || l.startsWith('cmn')) return 3
    if (l.startsWith('zh') && !/hk|yue|tw/.test(l)) return 2
    if (l === 'zh-tw') return 1
    return 0
  }
  if (l === enVariant.toLowerCase()) return 3
  return l.startsWith('en') ? 2 : 0
}

/** Điểm chất lượng: giọng neural/online của Microsoft, Google, Apple trước; giọng máy móc xuống cuối. */
export function voiceScore(v: SpeechSynthesisVoice, language: Language, enVariant = 'en-US'): number {
  const lang = matchesLanguage(v, language, enVariant)
  if (!lang) return -Infinity
  let score = lang * 10
  if (/natural|neural|online|premium|enhanced|wavenet/i.test(v.name)) score += 50
  if (/google|microsoft|apple|siri/i.test(v.name)) score += 20
  if (isRoboticVoice(v)) score -= 100
  return score
}

/** Giọng phù hợp nhất cho ngôn ngữ (ưu tiên giọng người học tự chọn trong Cài đặt). */
export function pickVoice(voices: SpeechSynthesisVoice[], language: Language, enVariant: 'en-US' | 'en-GB' = 'en-US') {
  const chosen = prefs.voiceNames[language]
  if (chosen) {
    const v = voices.find((x) => x.name === chosen)
    if (v) return v
  }
  return voicesFor(voices, language, enVariant)[0]
}

/** Các giọng đọc được ngôn ngữ này, tốt nhất trước. */
export function voicesFor(voices: SpeechSynthesisVoice[], language: Language, enVariant = 'en-US') {
  return voices
    .map((v) => ({ v, score: voiceScore(v, language, enVariant) }))
    .filter((x) => x.score > -Infinity)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.v)
}

/** Giọng thứ hai cùng ngôn ngữ (cùng vùng: không lấy giọng Đài Loan/Hồng Kông cho tiếng phổ thông), khác giọng chính. */
export function altVoice(
  voices: SpeechSynthesisVoice[],
  main: SpeechSynthesisVoice | undefined,
  language: Language,
  enVariant: 'en-US' | 'en-GB' = 'en-US',
): SpeechSynthesisVoice | undefined {
  if (!main) return undefined
  const mainLang = matchesLanguage(main, language, enVariant)
  return voicesFor(voices, language, enVariant).find(
    (v) => v !== main && v.name !== main.name && !isRoboticVoice(v) && matchesLanguage(v, language, enVariant) >= Math.min(mainLang, 2),
  )
}

/** Danh sách giọng của máy cho một ngôn ngữ (cho phần chọn giọng trong Cài đặt). */
export async function listVoices(language: Language, enVariant: 'en-US' | 'en-GB' = 'en-US') {
  return voicesFor(await loadVoices(), language, enVariant)
}

/** Giọng sẽ dùng có phải loại máy móc không (để khuyên người học đổi trình duyệt). */
export async function usesRoboticVoice(language: Language, enVariant: 'en-US' | 'en-GB' = 'en-US'): Promise<boolean> {
  if (!speechSupported()) return false
  const v = pickVoice(await loadVoices(), language, enVariant)
  return !!v && isRoboticVoice(v)
}

/** Tùy chọn giọng từ Cài đặt, đặt một lần cho mọi chỗ phát âm trong app. */
let prefs: { voiceNames: Partial<Record<Language, string>>; zhRate: number } = { voiceNames: {}, zhRate: 1 }
export function setSpeechPrefs(p: Partial<typeof prefs>) {
  prefs = { ...prefs, ...p }
}
/** Tiếng Trung đọc chậm hơn một chút để người mới nghe rõ thanh điệu. */
const effectiveRate = (rate: number, lang: 'vi' | Language) => (lang === 'zh' ? rate * prefs.zhRate : rate)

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
  u.rate = effectiveRate(opts.rate ?? 1, language)
  speechSynthesis.speak(u)
  if (!voice) return language === 'zh' ? SPEECH_ERRORS.noZhVoice : SPEECH_ERRORS.noEnVoice
  return null
}

export function stopSpeaking() {
  if (speechSupported()) speechSynthesis.cancel()
}

/** Máy đọc được ngôn ngữ học không (dùng để bỏ các dạng bài phải nghe khi không có giọng). */
export async function canSpeak(language: Language, enVariant: 'en-US' | 'en-GB' = 'en-US'): Promise<boolean> {
  if (!speechSupported()) return false
  return !!pickVoice(await loadVoices(), language, enVariant)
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
  opts: { rate?: number; enVoice?: 'en-US' | 'en-GB'; signal?: AbortSignal; alt?: boolean; voiceName?: string } = {},
): Promise<void> {
  const rate = effectiveRate(opts.rate ?? 1, lang)
  const estimate = Math.max(1200, ((lang === 'zh' ? [...text].length * 260 : text.length * 70) / rate) + 600)
  if (!speechSupported()) return sleep(estimate, opts.signal)
  const voices = await loadVoices()
  let voice =
    lang === 'vi'
      ? voices.find((v) => v.lang.toLowerCase().replace('_', '-').startsWith('vi'))
      : pickVoice(voices, lang, opts.enVoice)
  // Người nói thứ hai trong hội thoại: giọng khác nếu máy có, không thì cùng giọng nhưng trầm hơn
  let pitch = 1
  // Giọng người học tự chọn (vd. cho từng người nói trong bài chép chính tả) được ưu tiên
  const named = opts.voiceName && lang !== 'vi' ? voices.find((v) => v.name === opts.voiceName) : undefined
  if (named) voice = named
  else if (opts.alt && lang !== 'vi') {
    const other = altVoice(voices, voice, lang, opts.enVoice)
    if (other) voice = other
    else pitch = 0.75
  }
  if (!voice && lang === 'vi') return sleep(estimate, opts.signal)
  speechSynthesis.cancel()
  return new Promise((resolve) => {
    const u = new SpeechSynthesisUtterance(text)
    u.lang = lang === 'vi' ? 'vi-VN' : lang === 'zh' ? 'zh-CN' : (opts.enVoice ?? 'en-US')
    if (voice) u.voice = voice
    u.rate = rate
    u.pitch = pitch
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
