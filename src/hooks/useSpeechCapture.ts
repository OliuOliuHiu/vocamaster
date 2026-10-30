/**
 * Thu giọng nói: SpeechRecognition (chuyển thành chữ) + MediaRecorder (ghi âm để nghe lại) chạy song song.
 * Không có nhận dạng / không mạng → chỉ ghi âm (người học tự chấm).
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import type { Language } from '@/lib/data-schema'
import { createSilenceDetector } from '@/features/speaking/silence'

interface RecognitionAlternative {
  transcript: string
  confidence: number
}
interface RecognitionResultEvent {
  resultIndex: number
  results: ArrayLike<ArrayLike<RecognitionAlternative> & { isFinal: boolean }>
}
interface RecognitionLike {
  lang: string
  interimResults: boolean
  continuous: boolean
  maxAlternatives: number
  onresult: ((e: RecognitionResultEvent) => void) | null
  onerror: ((e: { error: string }) => void) | null
  onend: (() => void) | null
  start(): void
  stop(): void
  abort(): void
}
type RecognitionCtor = new () => RecognitionLike

function recognitionCtor(): RecognitionCtor | undefined {
  if (typeof window === 'undefined') return undefined
  const w = window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor }
  return w.SpeechRecognition ?? w.webkitSpeechRecognition
}

export const recognitionSupported = () => !!recognitionCtor()

export type CaptureStatus = 'idle' | 'starting' | 'listening' | 'done' | 'error'
export type CaptureMode = 'recognize' | 'record-only'

export function captureErrorMessage(code: string, language: Language): string {
  switch (code) {
    case 'not-allowed':
    case 'service-not-allowed':
    case 'NotAllowedError':
      return 'Trình duyệt chưa được phép dùng micro. Bấm biểu tượng 🔒 cạnh thanh địa chỉ → cho phép Micro, rồi thử lại.'
    case 'audio-capture':
    case 'NotFoundError':
      return 'Không tìm thấy micro trên thiết bị. Hãy cắm tai nghe có micro hoặc kiểm tra cài đặt âm thanh.'
    case 'no-speech':
      return 'Không nghe thấy gì. Hãy nói to, rõ hơn và để micro gần miệng hơn.'
    case 'network':
      return 'Nhận dạng giọng nói cần mạng (trình duyệt gửi âm thanh tới dịch vụ nhận dạng). Đã chuyển sang chế độ ghi âm và tự chấm.'
    case 'language-not-supported':
      return `Trình duyệt không nhận dạng được ${language === 'zh' ? 'tiếng Trung' : 'tiếng Anh'}. Đã chuyển sang chế độ ghi âm và tự chấm.`
    case 'insecure':
      return 'Micro chỉ dùng được trên HTTPS hoặc localhost. Khi mở bằng IP mạng LAN, hãy bật DEV_HTTPS=1 (xem README).'
    case 'aborted':
      return ''
    default:
      return `Lỗi micro (${code}). Hãy thử lại.`
  }
}

const MAX_MS = 12000

export function useSpeechCapture(language: Language) {
  const [status, setStatus] = useState<CaptureStatus>('idle')
  const [mode, setMode] = useState<CaptureMode>(recognitionSupported() ? 'recognize' : 'record-only')
  const [alternatives, setAlternatives] = useState<string[]>([])
  const [interim, setInterim] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [audioUrl, setAudioUrl] = useState<string | null>(null)
  const [level, setLevel] = useState(0)

  const rec = useRef<RecognitionLike | null>(null)
  const recorder = useRef<MediaRecorder | null>(null)
  const stream = useRef<MediaStream | null>(null)
  const audioCtx = useRef<AudioContext | null>(null)
  const raf = useRef(0)
  const timers = useRef<number[]>([])
  const finals = useRef<string[]>([])
  const pending = useRef(0)

  const cleanupMedia = useCallback(() => {
    cancelAnimationFrame(raf.current)
    timers.current.forEach(clearTimeout)
    timers.current = []
    stream.current?.getTracks().forEach((t) => t.stop())
    stream.current = null
    audioCtx.current?.close().catch(() => {})
    audioCtx.current = null
    setLevel(0)
  }, [])

  const finish = useCallback(() => {
    pending.current -= 1
    if (pending.current <= 0) {
      cleanupMedia()
      setStatus((s) => (s === 'error' ? s : 'done'))
    }
  }, [cleanupMedia])

  const stop = useCallback(() => {
    try {
      rec.current?.stop()
    } catch {
      /* đã dừng */
    }
    if (recorder.current?.state === 'recording') recorder.current.stop()
  }, [])

  const start = useCallback(async () => {
    setError(null)
    setAlternatives([])
    setInterim('')
    finals.current = []
    if (audioUrl) URL.revokeObjectURL(audioUrl)
    setAudioUrl(null)
    setStatus('starting')

    if (!navigator.mediaDevices?.getUserMedia) {
      setError(captureErrorMessage('insecure', language))
      setStatus('error')
      return
    }
    try {
      stream.current = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } })
    } catch (e) {
      setError(captureErrorMessage((e as DOMException).name, language))
      setStatus('error')
      return
    }
    pending.current = 0

    // Ghi âm để nghe lại giọng mình
    if (typeof MediaRecorder !== 'undefined') {
      const chunks: Blob[] = []
      const r = new MediaRecorder(stream.current)
      r.ondataavailable = (e) => e.data.size && chunks.push(e.data)
      r.onstop = () => {
        if (chunks.length) setAudioUrl(URL.createObjectURL(new Blob(chunks, { type: r.mimeType || 'audio/webm' })))
        finish()
      }
      recorder.current = r
      pending.current += 1
      r.start()
    }

    // Đo mức âm (hiệu ứng sóng) + tự dừng khi im lặng (ngưỡng thích nghi theo tiếng ồn nền)
    try {
      audioCtx.current = new AudioContext()
      await audioCtx.current.resume().catch(() => {})
      const analyser = audioCtx.current.createAnalyser()
      analyser.fftSize = 1024
      audioCtx.current.createMediaStreamSource(stream.current).connect(analyser)
      const data = new Float32Array(analyser.fftSize)
      const detector = createSilenceDetector({ maxMs: MAX_MS })
      const tick = () => {
        analyser.getFloatTimeDomainData(data)
        let sum = 0
        for (const v of data) sum += v * v
        const rms = Math.sqrt(sum / data.length)
        setLevel(Math.min(1, rms * 8))
        const ev = detector.update(rms, performance.now())
        if (ev?.startsWith('stop')) {
          stop()
          return
        }
        raf.current = requestAnimationFrame(tick)
      }
      raf.current = requestAnimationFrame(tick)
    } catch {
      /* không đo được mức âm: vẫn có giới hạn thời gian bên dưới */
    }
    timers.current.push(window.setTimeout(stop, MAX_MS))

    // Nhận dạng giọng nói
    const Ctor = recognitionCtor()
    if (Ctor && mode === 'recognize' && navigator.onLine) {
      const r = new Ctor()
      r.lang = language === 'zh' ? 'zh-CN' : 'en-US'
      r.interimResults = true
      r.continuous = false
      r.maxAlternatives = 5
      r.onresult = (e) => {
        let interimText = ''
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const res = e.results[i]
          if (res.isFinal) {
            const alts = Array.from({ length: res.length }, (_, k) => res[k].transcript.trim()).filter(Boolean)
            finals.current = finals.current.length ? finals.current.map((f, k) => `${f} ${alts[k] ?? alts[0]}`.trim()) : alts
            setAlternatives([...finals.current])
            // Đã có kết quả cuối cùng = người học đã nói xong → dừng luôn micro
            timers.current.push(window.setTimeout(stop, 250))
          } else interimText += res[0].transcript
        }
        setInterim(interimText)
      }
      r.onerror = (e) => {
        if (e.error === 'network' || e.error === 'language-not-supported') setMode('record-only')
        const msg = captureErrorMessage(e.error, language)
        if (msg) setError(msg)
        if (e.error !== 'no-speech' && e.error !== 'aborted' && e.error !== 'network' && e.error !== 'language-not-supported') setStatus('error')
      }
      r.onend = () => {
        // Nhận dạng tự dừng khi người nói ngừng → dừng luôn ghi âm
        if (recorder.current?.state === 'recording') recorder.current.stop()
        finish()
      }
      rec.current = r
      pending.current += 1
      try {
        r.start()
      } catch {
        pending.current -= 1
      }
    } else if (!navigator.onLine && mode === 'recognize') {
      setMode('record-only')
      setError('Đang mất mạng — nhận dạng giọng nói tạm không dùng được. Bạn ghi âm, nghe lại và tự chấm nhé.')
    }
    setStatus('listening')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language, mode, stop, finish])

  const reset = useCallback(() => {
    rec.current?.abort?.()
    if (recorder.current?.state === 'recording') recorder.current.stop()
    cleanupMedia()
    setStatus('idle')
    setAlternatives([])
    setInterim('')
    setError(null)
  }, [cleanupMedia])

  useEffect(
    () => () => {
      rec.current?.abort?.()
      if (recorder.current?.state === 'recording') recorder.current.stop()
      cleanupMedia()
    },
    [cleanupMedia],
  )

  return { status, mode, setMode, alternatives, interim, error, audioUrl, level, start, stop, reset }
}
