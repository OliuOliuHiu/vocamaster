/**
 * Phát từng câu của bài video bằng YouTube IFrame API: tua đến đầu câu, phát, tự dừng ở cuối câu.
 * Cùng giao diện với trình đọc bằng giọng máy (LinePlayer) để màn làm bài dùng chung.
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import type { DictationLesson } from './types'

export interface LinePlayer {
  playing: number | 'all' | null
  play: (index: number, slow?: boolean) => Promise<void> | void
  playAll: () => Promise<void> | void
  stop: () => void
}

interface YTPlayer {
  seekTo(seconds: number, allowSeekAhead: boolean): void
  playVideo(): void
  pauseVideo(): void
  getCurrentTime(): number
  setPlaybackRate(rate: number): void
  destroy(): void
}
interface YTNamespace {
  Player: new (
    el: HTMLElement,
    opts: {
      videoId: string
      host?: string
      playerVars?: Record<string, string | number>
      events?: { onReady?: () => void; onError?: (e: { data: number }) => void }
    },
  ) => YTPlayer
}
declare global {
  interface Window {
    YT?: YTNamespace
    onYouTubeIframeAPIReady?: () => void
  }
}

let api: Promise<YTNamespace> | undefined
function loadApi(): Promise<YTNamespace> {
  if (window.YT?.Player) return Promise.resolve(window.YT)
  api ??= new Promise<YTNamespace>((resolve, reject) => {
    const prev = window.onYouTubeIframeAPIReady
    window.onYouTubeIframeAPIReady = () => {
      prev?.()
      resolve(window.YT!)
    }
    const s = document.createElement('script')
    s.src = 'https://www.youtube.com/iframe_api'
    s.onerror = () => {
      api = undefined
      reject(new Error('youtube'))
    }
    document.head.appendChild(s)
  })
  return api
}

/** Mã lỗi của YouTube → câu dễ hiểu */
const ERRORS: Record<number, string> = {
  2: 'Link video không hợp lệ.',
  5: 'Trình duyệt không phát được video này.',
  100: 'Video đã bị xoá hoặc để riêng tư.',
  101: 'Chủ kênh không cho phát video này ngoài YouTube.',
  150: 'Chủ kênh không cho phát video này ngoài YouTube.',
}

/** Đệm trước/sau mỗi câu: mốc thời gian AI đưa ra thường lệch một chút */
const PAD_BEFORE = 0.25
const PAD_AFTER = 0.35

export function useVideoPlayer(lesson: DictationLesson) {
  const host = useRef<HTMLDivElement>(null)
  const player = useRef<YTPlayer | null>(null)
  const timer = useRef<number | undefined>(undefined)
  const [ready, setReady] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [playing, setPlaying] = useState<number | 'all' | null>(null)
  const videoId = lesson.video?.id

  useEffect(() => {
    if (!videoId || !host.current) return
    let cancelled = false
    const el = document.createElement('div')
    host.current.appendChild(el)
    loadApi().then(
      (YT) => {
        if (cancelled) return
        player.current = new YT.Player(el, {
          videoId,
          host: 'https://www.youtube-nocookie.com',
          playerVars: { playsinline: 1, rel: 0, modestbranding: 1, cc_load_policy: 0, iv_load_policy: 3, start: Math.floor(lesson.lines[0]?.start ?? 0) },
          events: {
            onReady: () => !cancelled && setReady(true),
            onError: (e) => !cancelled && setError(ERRORS[e.data] ?? 'Không phát được video.'),
          },
        })
      },
      () => !cancelled && setError('Không tải được trình phát YouTube. Kiểm tra mạng nhé.'),
    )
    return () => {
      cancelled = true
      window.clearInterval(timer.current)
      player.current?.destroy()
      player.current = null
      el.remove()
    }
    // Chỉ tạo lại trình phát khi đổi video
  }, [videoId])

  const stop = useCallback(() => {
    window.clearInterval(timer.current)
    player.current?.pauseVideo()
    setPlaying(null)
  }, [])

  const playRange = useCallback((from: number, to: number, mark: number | 'all', rate: number) => {
    const p = player.current
    if (!p) return
    window.clearInterval(timer.current)
    p.setPlaybackRate(rate)
    p.seekTo(Math.max(0, from - PAD_BEFORE), true)
    p.playVideo()
    setPlaying(mark)
    timer.current = window.setInterval(() => {
      if ((player.current?.getCurrentTime() ?? to) >= to + PAD_AFTER) {
        window.clearInterval(timer.current)
        player.current?.pauseVideo()
        setPlaying(null)
      }
    }, 100)
  }, [])

  const lines = lesson.lines
  const play = useCallback(
    (index: number, slow = false) => {
      const l = lines[index]
      if (l?.start === undefined) return
      playRange(l.start, l.end ?? l.start + 3, index, slow ? 0.75 : 1)
    },
    [lines, playRange],
  )
  const playAll = useCallback(() => {
    const first = lines[0]?.start
    const last = lines.at(-1)?.end
    if (first === undefined || last === undefined) return
    playRange(first, last, 'all', 1)
  }, [lines, playRange])

  /** Phát tự do từ một mốc (không tự dừng), dùng khi canh giờ cho lời tự dán */
  const playFrom = useCallback((sec: number) => {
    window.clearInterval(timer.current)
    setPlaying(null)
    player.current?.setPlaybackRate(1)
    player.current?.seekTo(Math.max(0, sec), true)
    player.current?.playVideo()
  }, [])
  const currentTime = useCallback(() => player.current?.getCurrentTime() ?? 0, [])

  const linePlayer: LinePlayer = { playing, play, playAll, stop }
  return { host, ready, error, player: linePlayer, playFrom, currentTime }
}
