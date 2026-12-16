/**
 * Tải bài chép chính tả và lưu tiến độ.
 * Tiến độ nằm trong bảng settings (khóa "dictation", bài video ở "dictation-videos"): được sao lưu,
 * và đồng bộ qua tài khoản theo từng mục nhỏ (xem settingsAdapter trong sync/kinds.ts).
 */
import { useLiveQuery } from 'dexie-react-hooks'
import { db, defaultDeckTitle } from '@/db/db'
import { NEW_STUDY_STATE } from '@/db/cards'
import type { Language } from '@/lib/data-schema'
import { userSentenceDeck } from '@/features/add/store'
import { DictationFileSchema, DictationLessonSchema, type DictationLesson, type DictationLevel } from './types'
import type { LessonResult, ProgressMap } from './lesson'
import type { LineGrade } from './grade'

const cache = new Map<Language, Promise<DictationLesson[]>>()

/** Bài của một ngôn ngữ (tải một lần mỗi phiên; service worker giữ bản offline). */
export function loadLessons(language: Language): Promise<DictationLesson[]> {
  let p = cache.get(language)
  if (!p) {
    p = fetch(`/data/dictation/${language}.json`)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`)
        return r.json()
      })
      .then((raw) => DictationFileSchema.parse(raw).lessons)
    p.catch(() => cache.delete(language))
    cache.set(language, p)
  }
  return p
}

export async function findLesson(id: string): Promise<DictationLesson | undefined> {
  if (id.startsWith('yt-')) return (await getVideoLessons()).find((l) => l.id === id)
  const language: Language = id.startsWith('zh-') ? 'zh' : 'en'
  return (await loadLessons(language)).find((l) => l.id === id)
}

export interface DictationState {
  /** Cấp người học chọn, nhớ riêng từng ngôn ngữ */
  levels: Partial<Record<Language, DictationLevel>>
  lessons: ProgressMap
  /** Giọng máy người học chọn cho từng người nói (A: người kể / người nói thứ nhất, B: người nói thứ hai) */
  voices?: Partial<Record<Language, { A?: string; B?: string }>>
  /** Gợi ý đổi cấp đã bấm "Để sau": cấp → ngày (ISO), không nhắc lại trong 7 ngày */
  snoozed?: Record<string, string>
  /** Bài đang làm dở: id bài → chỗ đang làm */
  progress?: Record<string, LessonProgress>
  /** Bài video được ghim: không bị tự xoá khi danh sách đầy */
  pinned?: string[]
}

/** Một bài đang làm dở, để thoát ra vào lại làm tiếp */
export interface LessonProgress {
  mode: 'full' | 'cloze'
  /** Kết quả từng câu đã làm (null = chưa làm) */
  grades: (LineGrade | null)[]
  plays: number
  /** Số câu của bài lúc lưu: bài đổi số câu thì bỏ phần dở */
  n: number
  /** Hạt giống chọn chỗ che (điền từ): làm tiếp thì che đúng chỗ cũ */
  seed?: number
  at: string
}

/** Bài dở bỏ quá chừng này ngày thì thôi không giữ */
const PROGRESS_DAYS = 7

/** Câu tiếp theo cần làm (câu đầu chưa có kết quả) */
export const nextLineIndex = (p: LessonProgress) => {
  const i = Array.from({ length: p.n }, (_, k) => k).find((k) => !p.grades[k])
  return i ?? p.n
}

/** Phần dở còn dùng được cho bài này không (chưa quá hạn, đúng số câu, đã làm ít nhất một câu). Làm hết câu mà chưa xem kết quả thì vẫn giữ. */
export function usableProgress(state: DictationState | undefined, lesson: { id: string; lines: unknown[] }, now = new Date()): LessonProgress | undefined {
  const p = state?.progress?.[lesson.id]
  if (!p || p.n !== lesson.lines.length || !p.grades.some(Boolean)) return undefined
  return now.getTime() - new Date(p.at).getTime() > PROGRESS_DAYS * 86_400_000 ? undefined : p
}

const freshProgress = (all: Record<string, LessonProgress> | undefined, now: Date) =>
  Object.fromEntries(Object.entries(all ?? {}).filter(([, p]) => now.getTime() - new Date(p.at).getTime() <= PROGRESS_DAYS * 86_400_000))

/** Lưu chỗ đang làm (gọi sau mỗi câu); bỏ luôn các bài dở đã quá hạn */
export function saveLessonProgress(id: string, p: Omit<LessonProgress, 'at'>, now = new Date()) {
  return patch((s) => ({ ...s, progress: { ...freshProgress(s.progress, now), [id]: { ...p, at: now.toISOString() } } }))
}

export function clearLessonProgress(id: string) {
  return patch((s) => {
    if (!s.progress?.[id]) return s
    const { [id]: _drop, ...rest } = s.progress
    return { ...s, progress: rest }
  })
}

export function setVideoPinned(id: string, on: boolean) {
  return patch((s) => ({ ...s, pinned: on ? [...new Set([...(s.pinned ?? []), id])] : (s.pinned ?? []).filter((x) => x !== id) }))
}

const KEY = 'dictation'
const EMPTY: DictationState = { levels: {}, lessons: {} }

export async function getDictationState(): Promise<DictationState> {
  const row = await db.settings.get(KEY)
  return { ...EMPTY, ...(row?.value as Partial<DictationState> | undefined) }
}

async function patch(fn: (s: DictationState) => DictationState) {
  await db.transaction('rw', db.settings, async () => {
    await db.settings.put({ key: KEY, value: fn(await getDictationState()) })
  })
}

export function useDictationState(): DictationState | undefined {
  return useLiveQuery(getDictationState, [])
}

export function setDictationLevel(language: Language, level: DictationLevel) {
  return patch((s) => ({ ...s, levels: { ...s.levels, [language]: level } }))
}

export function setDictationVoice(language: Language, speaker: 'A' | 'B', name: string | undefined) {
  return patch((s) => ({ ...s, voices: { ...s.voices, [language]: { ...s.voices?.[language], [speaker]: name } } }))
}

export function snoozeSuggestion(level: DictationLevel, now = new Date()) {
  return patch((s) => ({ ...s, snoozed: { ...s.snoozed, [level]: now.toISOString() } }))
}

export function isSnoozed(state: DictationState, level: DictationLevel, now = new Date()): boolean {
  const at = state.snoozed?.[level]
  return !!at && now.getTime() - new Date(at).getTime() < 7 * 86_400_000
}

/** Ghi kết quả một lần làm bài (điểm 0..1). */
export function saveLessonResult(id: string, score: number, now = new Date()) {
  return patch((s) => {
    const prev: LessonResult | undefined = s.lessons[id]
    const next: LessonResult = { best: Math.max(prev?.best ?? 0, score), last: score, at: now.toISOString() }
    const { [id]: _done, ...progress } = s.progress ?? {}
    return { ...s, lessons: { ...s.lessons, [id]: next }, progress }
  })
}

/**
 * Lưu các câu nghe sai vào Kho thành thẻ câu (vào lịch ôn ngay, có sẵn nghĩa).
 * Câu đã có trong Kho thì bỏ qua. Trả về số câu mới thêm.
 */
export async function saveLinesToLibrary(
  lesson: Pick<DictationLesson, 'language' | 'title'>,
  lines: readonly { text: string; pinyin?: string; vi: string }[],
): Promise<number> {
  const language = lesson.language
  const deckId = userSentenceDeck(language)
  let added = 0
  await db.transaction('rw', db.sentences, db.decks, async () => {
    if (!(await db.decks.get(deckId))) {
      await db.decks.put({ id: deckId, language, kind: 'sentences', source: 'user', title: defaultDeckTitle(language), enabled: true, count: 0 })
    }
    for (const line of lines) {
      const exists = await db.sentences.where('language').equals(language).filter((x) => x.text === line.text).first()
      if (exists) continue
      const now = new Date()
      await db.sentences.put({
        id: `us-${language}-${now.getTime().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
        language,
        text: line.text,
        ...(line.pinyin ? { pinyin: line.pinyin } : {}),
        translationVi: line.vi,
        keywords: [],
        keywordIds: [],
        source: { kind: 'other', title: `Chép chính tả: ${lesson.title}` },
        deckId,
        status: 'active',
        origin: 'user',
        ...NEW_STUDY_STATE,
        createdAt: now,
        updatedAt: now,
      })
      added++
    }
    await db.decks.update(deckId, { count: await db.sentences.where('deckId').equals(deckId).count() })
  })
  return added
}

// ───────────── Bài tạo từ video YouTube (lưu trên máy, đồng bộ cùng cài đặt) ─────────────

const VIDEO_KEY = 'dictation-videos'
/** Giữ tối đa chừng này bài video; vượt thì bỏ bài cũ nhất không được ghim */
export const MAX_VIDEOS = 60

const createdAt = (l: { id: string; video?: { createdAt: string } }) => l.video?.createdAt ?? new Date(parseInt(l.id.slice(3), 36) || 0).toISOString()

/** Bài video, mới tạo trước (bài nhận về từ máy khác cũng xếp đúng chỗ) */
export async function getVideoLessons(): Promise<DictationLesson[]> {
  const row = await db.settings.get(VIDEO_KEY)
  const raw = (row?.value as { lessons?: unknown[] } | undefined)?.lessons ?? []
  return raw
    .flatMap((l) => {
      const r = DictationLessonSchema.safeParse(l)
      return r.success ? [r.data] : []
    })
    .sort((a, b) => createdAt(b).localeCompare(createdAt(a)))
}

export function useVideoLessons(): DictationLesson[] | undefined {
  return useLiveQuery(getVideoLessons, [])
}

/** Giữ bài ghim và bài mới nhất, tổng không quá MAX_VIDEOS */
export function capVideos<T extends { id: string }>(lessons: T[], pinned: readonly string[]): T[] {
  if (lessons.length <= MAX_VIDEOS) return lessons
  const pin = new Set(pinned)
  let room = Math.max(0, MAX_VIDEOS - lessons.filter((l) => pin.has(l.id)).length)
  return lessons.filter((l) => pin.has(l.id) || room-- > 0)
}

async function patchVideos(fn: (lessons: DictationLesson[]) => DictationLesson[]) {
  await db.transaction('rw', db.settings, async () => {
    const { pinned = [] } = await getDictationState()
    await db.settings.put({ key: VIDEO_KEY, value: { lessons: capVideos(fn(await getVideoLessons()), pinned) } })
  })
}

export const saveVideoLesson = (lesson: DictationLesson) => patchVideos((ls) => [lesson, ...ls.filter((l) => l.id !== lesson.id)].sort((a, b) => createdAt(b).localeCompare(createdAt(a))))
/** Đổi tên bài video (tên trống thì giữ tên cũ) */
export const renameVideoLesson = (id: string, title: string) => {
  const t = title.replace(/\s+/g, ' ').trim().slice(0, 100)
  return t ? patchVideos((ls) => ls.map((l) => (l.id === id ? { ...l, title: t } : l))) : Promise.resolve()
}

export async function deleteVideoLesson(id: string) {
  await patchVideos((ls) => ls.filter((l) => l.id !== id))
  const s = await getDictationState()
  if (s.pinned?.includes(id)) await setVideoPinned(id, false)
  await clearLessonProgress(id)
}
