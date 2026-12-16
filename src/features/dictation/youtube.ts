/**
 * Bài chép chính tả từ video YouTube. Hàm thuần: đọc link, dựng bài từ bản chép của Gemini.
 */
import type { Language } from '@/lib/data-schema'
import type { AiVideoTranscript } from '@/lib/ai'
import { THEME_IDS, type ThemeId } from '@/features/topics/themes'
import { levelsOf, type DictationLesson, type DictationLevel } from './types'

const ID = /^[A-Za-z0-9_-]{11}$/

/** Lấy mã video từ link YouTube (watch, youtu.be, shorts, embed, live, m.youtube…). Không phải link YouTube → null. */
export function parseYouTubeId(input: string): string | null {
  const text = input.trim()
  if (ID.test(text)) return text
  let url: URL
  try {
    url = new URL(/^https?:\/\//i.test(text) ? text : `https://${text}`)
  } catch {
    return null
  }
  const host = url.hostname.replace(/^(www|m|music)\./, '')
  let id: string | null = null
  if (host === 'youtu.be') id = url.pathname.split('/')[1] ?? null
  else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    id = url.searchParams.get('v')
    const m = url.pathname.match(/^\/(shorts|embed|live|v)\/([^/?#]+)/)
    if (!id && m) id = m[2]
  }
  return id && ID.test(id) ? id : null
}

/** Mốc bắt đầu trong link (?t=90, ?t=1m30s, &start=90) tính bằng giây, nếu có. */
export function parseStartTime(input: string): number | null {
  let url: URL
  try {
    url = new URL(/^https?:\/\//i.test(input.trim()) ? input.trim() : `https://${input.trim()}`)
  } catch {
    return null
  }
  const t = url.searchParams.get('t') ?? url.searchParams.get('start')
  if (!t) return null
  if (/^\d+s?$/.test(t)) return parseInt(t, 10)
  const m = t.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/)
  if (!m || !m[0]) return null
  return (+(m[1] ?? 0)) * 3600 + (+(m[2] ?? 0)) * 60 + +(m[3] ?? 0)
}

/** "1:05" / "65" / "1:02:03" → giây; không hợp lệ → null */
export function parseClock(input: string): number | null {
  const parts = input.trim().split(':')
  if (!parts.every((p) => /^\d{1,2}$|^\d+$/.test(p)) || parts.length > 3 || !input.trim()) return null
  return parts.reduce((acc, p) => acc * 60 + +p, 0)
}

export const formatClock = (sec: number) => {
  const s = Math.max(0, Math.round(sec))
  const h = Math.floor(s / 3600)
  const mm = String(Math.floor((s % 3600) / 60))
  const ss = String(s % 60).padStart(2, '0')
  return h ? `${h}:${mm.padStart(2, '0')}:${ss}` : `${mm}:${ss}`
}

export const youtubeUrl = (id: string, start = 0) => `https://www.youtube.com/watch?v=${id}${start ? `&t=${Math.floor(start)}s` : ''}`
export const youtubeThumb = (id: string) => `https://i.ytimg.com/vi/${id}/mqdefault.jpg`

function normalizeLevel(language: Language, raw: string): DictationLevel {
  const levels = levelsOf(language)
  const want = raw.replace(/\s+/g, '').toUpperCase()
  return levels.find((l) => l === want) ?? (language === 'zh' ? 'HSK3' : 'B1')
}

/** Độ dài đọc ước lượng của một câu (giây) khi Gemini cho mốc kết thúc sai */
const guessDuration = (language: Language, text: string) =>
  language === 'zh' ? [...text].filter((c) => /\p{Script=Han}/u.test(c)).length * 0.28 + 0.6 : text.split(/\s+/).length * 0.36 + 0.6

/**
 * Dựng bài từ bản chép của Gemini: bỏ câu rỗng, sửa mốc thời gian lệch (tương đối → tuyệt đối,
 * kết thúc trước bắt đầu), giữ từ bị che chỉ khi nằm trong câu, cấp và chủ đề rơi về giá trị hợp lệ.
 */
export function buildVideoLesson(
  t: AiVideoTranscript,
  o: { videoId: string; language: Language; startSec: number; endSec: number; now?: Date; toPinyin?: (text: string) => string },
): DictationLesson | null {
  const now = o.now ?? new Date()
  let lines = t.lines
    .map((l) => ({ ...l, text: l.text.trim(), vi: l.vi.trim() }))
    .filter((l) => l.text && (o.language === 'zh' ? /\p{Script=Han}/u.test(l.text) : /[a-z]/i.test(l.text)))
  if (!t.hasSpeech || !lines.length) return null

  // Gemini đôi khi tính giờ từ đầu đoạn cắt thay vì đầu video
  if (o.startSec > 0 && lines.every((l) => l.start < o.startSec - 1)) lines = lines.map((l) => ({ ...l, start: l.start + o.startSec, end: l.end + o.startSec }))

  const fixed = lines
    .map((l) => {
      const start = Math.max(o.startSec, l.start)
      let end = Math.min(o.endSec + 2, l.end)
      if (!(end > start + 0.3)) end = start + guessDuration(o.language, l.text)
      const blank = l.blank.trim()
      return {
        text: l.text,
        vi: l.vi || '—',
        start: Math.round(start * 10) / 10,
        end: Math.round(end * 10) / 10,
        ...(blank && blank !== l.text && l.text.includes(blank) ? { blank } : {}),
        ...(o.language === 'zh' && o.toPinyin ? { pinyin: o.toPinyin(l.text) } : {}),
      }
    })
    .sort((a, b) => a.start - b.start)

  const theme = (THEME_IDS as readonly string[]).includes(t.theme) ? (t.theme as ThemeId) : 'leisure'
  return {
    id: `yt-${now.getTime().toString(36)}`,
    language: o.language,
    level: normalizeLevel(o.language, t.level),
    theme,
    kind: 'talk',
    title: t.title.trim() || 'Video YouTube',
    titleVi: t.titleVi.trim() || 'Video YouTube',
    vocab: [],
    names: [],
    lines: fixed,
    video: { id: o.videoId, start: o.startSec, end: o.endSec, createdAt: now.toISOString() },
  }
}

const titleCache = new Map<string, Promise<string | null>>()

/** Tên video trên YouTube (oEmbed, không cần key). Lỗi mạng hoặc video riêng tư thì null. */
export function fetchVideoTitle(id: string): Promise<string | null> {
  let p = titleCache.get(id)
  if (!p) {
    p = fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(youtubeUrl(id))}`, { signal: AbortSignal.timeout(8000) })
      .then((r) => (r.ok ? r.json() : null))
      .then((j: { title?: unknown } | null) => (typeof j?.title === 'string' && j.title.trim() ? j.title.trim() : null))
      .catch(() => null)
    p.then((t) => t ?? titleCache.delete(id))
    titleCache.set(id, p)
  }
  return p
}

/** Tên gợi ý cho bài: tên video, thêm mốc khi lấy một đoạn giữa video (để nhiều bài cùng video không trùng tên) */
export function suggestLessonTitle(videoTitle: string | null, startSec: number, endSec?: number | null): string {
  if (!videoTitle) return ''
  if (endSec) return `${videoTitle} · ${formatClock(startSec)}–${formatClock(endSec)}`
  return startSec > 0 ? `${videoTitle} · từ ${formatClock(startSec)}` : videoTitle
}

export const MAX_TITLE = 100
export const cleanTitle = (t: string) => t.replace(/\s+/g, ' ').trim().slice(0, MAX_TITLE)
