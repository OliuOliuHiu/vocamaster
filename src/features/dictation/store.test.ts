import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it } from 'vitest'
import { db } from '@/db/db'
import {
  capVideos,
  clearLessonProgress,
  getDictationState,
  MAX_VIDEOS,
  nextLineIndex,
  saveLessonProgress,
  saveLessonResult,
  usableProgress,
  type LessonProgress,
} from './store'

const grade = (score: number) => ({ score, tokens: [], extra: [], mode: 'words' as const, typed: [] })
const lesson = { id: 'en-a1-001', lines: [1, 2, 3, 4] }

describe('bài đang làm dở', () => {
  beforeEach(async () => {
    await db.settings.clear()
  })

  it('lưu sau mỗi câu, vào lại làm tiếp từ câu đầu chưa làm', async () => {
    await saveLessonProgress('en-a1-001', { mode: 'full', grades: [grade(1), grade(0.5), null, null], plays: 3, n: 4 }, new Date('2026-12-10'))
    const p = usableProgress(await getDictationState(), lesson, new Date('2026-12-11'))!
    expect(nextLineIndex(p)).toBe(2)
  })

  it('bỏ phần dở khi quá 7 ngày, khi bài đổi số câu, hoặc khi chưa làm câu nào', () => {
    const p: LessonProgress = { mode: 'full', grades: [grade(1), null, null, null], plays: 1, n: 4, at: '2026-12-01T00:00:00Z' }
    const state = { levels: {}, lessons: {}, progress: { 'en-a1-001': p } }
    expect(usableProgress(state, lesson, new Date('2026-12-05'))).toBe(p)
    expect(usableProgress(state, lesson, new Date('2026-12-09'))).toBeUndefined()
    expect(usableProgress(state, { ...lesson, lines: [1, 2, 3] }, new Date('2026-12-02'))).toBeUndefined()
    expect(usableProgress({ ...state, progress: { 'en-a1-001': { ...p, grades: [null, null, null, null] } } }, lesson, new Date('2026-12-02'))).toBeUndefined()
  })

  it('làm xong bài (lưu điểm) hoặc làm lại từ đầu thì xoá phần dở', async () => {
    await saveLessonProgress('en-a1-001', { mode: 'full', grades: [grade(1)], plays: 1, n: 4 })
    await saveLessonResult('en-a1-001', 0.9)
    expect((await getDictationState()).progress).toEqual({})
    await saveLessonProgress('en-a1-001', { mode: 'full', grades: [grade(1)], plays: 1, n: 4 })
    await clearLessonProgress('en-a1-001')
    expect((await getDictationState()).progress).toEqual({})
  })
})

describe('giới hạn bài video', () => {
  const list = (n: number) => Array.from({ length: n }, (_, i) => ({ id: `yt-${i}` }))

  it('vượt giới hạn thì bỏ bài cũ nhất không ghim', () => {
    const out = capVideos(list(MAX_VIDEOS + 2), [`yt-${MAX_VIDEOS + 1}`])
    expect(out).toHaveLength(MAX_VIDEOS)
    expect(out.map((l) => l.id)).toContain(`yt-${MAX_VIDEOS + 1}`)
    expect(out.map((l) => l.id)).not.toContain(`yt-${MAX_VIDEOS - 1}`)
    expect(capVideos(list(3), [])).toHaveLength(3)
  })
})
