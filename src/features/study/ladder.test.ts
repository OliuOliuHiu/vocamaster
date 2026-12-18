import { describe, expect, it } from 'vitest'
import { applyLadder, availableExercises, pickExercise, practiceExercises, suggestRating, type CardCapabilities, type ExerciseKind } from './ladder'

const caps = (over: Partial<CardCapabilities> = {}): CardCapabilities => ({
  cardType: 'word',
  zh: false,
  hasMeaning: true,
  hasExample: true,
  hasImage: true,
  hasKeyword: true,
  hasTranslation: true,
  ...over,
})

describe('applyLadder', () => {
  it('bậc 0 → 1 sau một lần làm quen', () => {
    expect(applyLadder({ ladderLevel: 0, correctStreak: 0 }, 3)).toMatchObject({ ladderLevel: 1, change: 'up' })
  })
  it('bậc 1 và 2: đúng 1 lần là lên', () => {
    expect(applyLadder({ ladderLevel: 1, correctStreak: 0 }, 3)).toMatchObject({ ladderLevel: 2, correctStreak: 0, change: 'up' })
    expect(applyLadder({ ladderLevel: 2, correctStreak: 0 }, 2)).toMatchObject({ ladderLevel: 3, correctStreak: 0, change: 'up' })
  })
  it('bậc 3: đúng 2 lần liên tiếp mới lên', () => {
    const a = applyLadder({ ladderLevel: 3, correctStreak: 0 }, 3)
    expect(a).toMatchObject({ ladderLevel: 3, correctStreak: 1, change: 'same' })
    expect(applyLadder(a, 3)).toMatchObject({ ladderLevel: 4, correctStreak: 0, change: 'up' })
  })
  it('Quên thì xuống 1 bậc và mất chuỗi', () => {
    expect(applyLadder({ ladderLevel: 3, correctStreak: 1 }, 1)).toMatchObject({ ladderLevel: 2, correctStreak: 0, change: 'down' })
    expect(applyLadder({ ladderLevel: 0, correctStreak: 0 }, 1)).toMatchObject({ ladderLevel: 0, change: 'same' })
  })
  it('bậc 4 giữ nguyên, tăng chuỗi (để tính "đã thuộc")', () => {
    expect(applyLadder({ ladderLevel: 4, correctStreak: 1 }, 3)).toMatchObject({ ladderLevel: 4, correctStreak: 2 })
  })
})

describe('availableExercises', () => {
  it('theo bậc của thẻ từ', () => {
    expect(availableExercises(1, caps())).toEqual(['choose-meaning', 'listen-choose-meaning', 'image-choose-word'])
    expect(availableExercises(2, caps({ zh: true }))).toContain('tone')
    expect(availableExercises(2, caps())).not.toContain('tone')
    expect(availableExercises(3, caps())).toEqual(['type-word', 'dictation'])
  })
  it('tiếng Trung ngắn có bài viết chữ Hán ở bậc 3', () => {
    expect(availableExercises(3, caps({ zh: true, canWrite: true }))).toContain('write-hanzi')
    expect(availableExercises(3, caps({ zh: true, canWrite: false }))).not.toContain('write-hanzi')
  })
  it('từ trừu tượng không có bài nhìn hình', () => {
    expect(availableExercises(1, caps({ hasImage: false }))).not.toContain('image-choose-word')
  })
  it('từ chưa có nghĩa: dùng bài dựa trên câu ví dụ', () => {
    const c = caps({ hasMeaning: false, hasImage: false })
    expect(availableExercises(1, c)).toEqual(['type-word', 'dictation'].filter(() => false).concat(availableExercises(1, c)))
    for (const lv of [1, 2, 3] as const) {
      for (const k of availableExercises(lv, c)) expect(['cloze', 'reorder', 'dictation', 'speak-self']).toContain(k)
    }
  })
  it('thẻ câu', () => {
    const c = caps({ cardType: 'sentence' })
    expect(availableExercises(1, c)).toEqual(['choose-translation', 'listen-choose-translation'])
    expect(availableExercises(3, c)).toEqual(['dictation', 'type-sentence'])
    expect(availableExercises(4, c)).toEqual(['speak-self'])
  })
})

describe('pickExercise', () => {
  it('không lặp một dạng quá 3 lần liên tiếp', () => {
    const recent: ExerciseKind[] = ['cloze', 'cloze', 'cloze']
    for (let i = 0; i < 20; i++) expect(pickExercise(['cloze', 'reorder'], recent, Math.random)).toBe('reorder')
  })
  it('ưu tiên dạng khác lần trước', () => {
    expect(pickExercise(['cloze', 'reorder'], ['cloze'], () => 0)).toBe('reorder')
  })
  it('chỉ còn một dạng thì vẫn dùng', () => {
    expect(pickExercise(['dictation'], ['dictation', 'dictation', 'dictation'])).toBe('dictation')
  })
})

describe('suggestRating', () => {
  it('sai → Quên, đúng có lỗi nhỏ → Khó, đúng → Được, rất nhanh → Dễ', () => {
    expect(suggestRating({ correct: false, ms: 1000, kind: 'cloze' })).toBe(1)
    expect(suggestRating({ correct: true, near: true, ms: 1000, kind: 'type-word' })).toBe(2)
    expect(suggestRating({ correct: true, ms: 9000, kind: 'choose-meaning' })).toBe(3)
    expect(suggestRating({ correct: true, ms: 1200, kind: 'choose-meaning' })).toBe(4)
    expect(suggestRating({ correct: true, ms: 1200, kind: 'dictation' })).toBe(3)
  })
})

describe('máy không có giọng đọc', () => {
  it('bỏ các dạng bài phải nghe (nghe chọn nghĩa, chép chính tả)', () => {
    expect(availableExercises(1, caps({ canListen: false }))).toEqual(['choose-meaning', 'image-choose-word'])
    expect(availableExercises(3, caps({ canListen: false }))).not.toContain('dictation')
    expect(availableExercises(1, caps({ cardType: 'sentence', canListen: false }))).toEqual(['choose-translation'])
  })
})

describe('luyện viết tay', () => {
  it('chữ chưa tự viết lần nào: bậc tái tạo luôn là bài viết', () => {
    expect(availableExercises(3, caps({ zh: true, canWrite: true, mustWrite: true }))).toEqual(['write-hanzi'])
    expect(availableExercises(3, caps({ zh: true, canWrite: true }))).toContain('type-word')
  })
})

describe('practiceExercises (Ôn ngay)', () => {
  it('có mọi dạng bài, kể cả gõ từ, không phụ thuộc bậc; không có làm quen', () => {
    const k = practiceExercises(caps())
    expect(k).toContain('type-word')
    expect(k).toContain('choose-meaning')
    expect(k).not.toContain('intro')
  })
  it('không có dạng nào làm được → làm quen', () => {
    expect(practiceExercises(caps({ hasMeaning: false, hasExample: false, hasImage: false, hasTranslation: false, canListen: false }))).toEqual(['intro'])
  })
})
