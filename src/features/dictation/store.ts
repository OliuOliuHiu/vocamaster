/**
 * Tải bài chép chính tả và lưu tiến độ.
 * Tiến độ nằm trong bảng settings (khóa "dictation") nên được sao lưu và đồng bộ cùng cài đặt.
 */
import { useLiveQuery } from 'dexie-react-hooks'
import { db, defaultDeckTitle } from '@/db/db'
import { NEW_STUDY_STATE } from '@/db/cards'
import type { Language } from '@/lib/data-schema'
import { userSentenceDeck } from '@/features/add/store'
import { DictationFileSchema, DictationLessonSchema, type DictationLesson, type DictationLevel } from './types'
import type { LessonResult, ProgressMap } from './lesson'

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
  /** Gợi ý đổi cấp đã bấm "Để sau": cấp → ngày (ISO), không nhắc lại trong 7 ngày */
  snoozed?: Record<string, string>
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
    return { ...s, lessons: { ...s.lessons, [id]: next } }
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
/** Giữ tối đa chừng này bài video, bài cũ nhất bị bỏ khi vượt */
const MAX_VIDEOS = 60

export async function getVideoLessons(): Promise<DictationLesson[]> {
  const row = await db.settings.get(VIDEO_KEY)
  const raw = (row?.value as { lessons?: unknown[] } | undefined)?.lessons ?? []
  return raw.flatMap((l) => {
    const r = DictationLessonSchema.safeParse(l)
    return r.success ? [r.data] : []
  })
}

export function useVideoLessons(): DictationLesson[] | undefined {
  return useLiveQuery(getVideoLessons, [])
}

async function patchVideos(fn: (lessons: DictationLesson[]) => DictationLesson[]) {
  await db.transaction('rw', db.settings, async () => {
    await db.settings.put({ key: VIDEO_KEY, value: { lessons: fn(await getVideoLessons()).slice(0, MAX_VIDEOS) } })
  })
}

export const saveVideoLesson = (lesson: DictationLesson) => patchVideos((ls) => [lesson, ...ls.filter((l) => l.id !== lesson.id)])
export const deleteVideoLesson = (id: string) => patchVideos((ls) => ls.filter((l) => l.id !== id))
