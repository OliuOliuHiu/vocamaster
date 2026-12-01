import { describe, expect, it } from 'vitest'
import type { WordCard } from '@/db/types'
import { comboMultiplier, guessLetter, guessWord, isHangmanWord, masked, newWordState, pickRound, takeHint, wordScore, type WordState } from './hangman'

const now = new Date()
const word = (w: string, meaningVi: string | undefined = 'nghĩa'): WordCard => ({
  id: w, language: 'en', word: w, level: 'A2', pos: ['noun'], meaningEn: [], meaningVi, examples: [],
  enriched: true, flagged: false, flags: [], ladderLevel: 1, correctStreak: 0, srs: null,
  origin: 'builtin', deckId: 'en-A2', tags: [], mastery: { meaning: false, typed: false, spoken: false },
  createdAt: now, updatedAt: now,
})
const play = (s: WordState, letters: string) => [...letters].reduce(guessLetter, s)

describe('isHangmanWord', () => {
  it('nhận từ thường, cụm có khoảng trắng, gạch nối, dấu nháy', () => {
    for (const w of ['last', 'ice cream', 'well-known', "don't"]) expect(isHangmanWord(word(w))).toBe(true)
  })
  it('loại từ quá ngắn, quá dài, có số, hoặc không có nghĩa', () => {
    expect(isHangmanWord(word('ox'))).toBe(false)
    expect(isHangmanWord(word('a2b'))).toBe(false)
    expect(isHangmanWord(word('extraordinarily'))).toBe(false)
    expect(isHangmanWord(word('table', ''))).toBe(false)
  })
})

describe('pickRound', () => {
  const eligible = (n: number) => Array.from({ length: n }, (_, i) => word(`word${'abcdefghij'[i]}`))
  it('tối đa 6 từ, chơi được với 3–5 từ, dưới 3 thì rỗng', () => {
    expect(pickRound(eligible(10))).toHaveLength(6)
    expect(pickRound(eligible(4))).toHaveLength(4)
    expect(pickRound([...eligible(2), word('ox'), word('a1'), word('b2'), word('c3'), word('d4')])).toEqual([])
  })
  it('không lặp cùng một chữ (vd. across giới từ và across trạng từ)', () => {
    const across = (id: string) => ({ ...word('across'), id })
    const round = pickRound([across('en-across-prep'), across('en-across-adv'), word('Across'), ...eligible(2)])
    const spellings = round.map((w) => w.word.toLowerCase())
    expect(new Set(spellings).size).toBe(spellings.length)
    expect(round).toHaveLength(3)
  })
})

describe('đoán chữ', () => {
  it('khoảng trắng hiện sẵn, chữ cái che', () => {
    expect(masked(newWordState('ice cream'))).toEqual(['', '', '', ' ', '', '', '', '', ''])
    expect(masked(newWordState('well-known'))[4]).toBe('-')
    expect(masked(newWordState("don't"))[3]).toBe("'")
  })
  it('chữ hoa = chữ thường, sai mất mạng, đoán lại không mất thêm', () => {
    let s = guessLetter(newWordState('last'), 'A')
    expect(masked(s)).toEqual(['', 'a', '', ''])
    expect(s.lives).toBe(6)
    s = guessLetter(s, 'z')
    expect(s.lives).toBe(5)
    expect(guessLetter(s, 'z')).toBe(s)
  })
  it('đoán đủ chữ thì thắng, sai 6 lần thì thua', () => {
    expect(play(newWordState('last'), 'last').status).toBe('won')
    const lost = play(newWordState('last'), 'bcdefg')
    expect(lost.status).toBe('lost')
    expect(lost.lives).toBe(0)
  })
})

describe('đoán cả từ', () => {
  it('không phân biệt hoa thường và khoảng trắng hai đầu, nhớ số chữ còn che', () => {
    const s = guessWord(newWordState('last'), ' LAST ')
    expect(s.status).toBe('won')
    expect(s.solvedByWordHidden).toBe(4)
  })
  it('đoán sai mất 2 mạng, còn 1 mạng thì thua', () => {
    expect(guessWord(newWordState('last'), 'lost').lives).toBe(4)
    const oneLife = play(newWordState('last'), 'bcdef')
    const s = guessWord(oneLife, 'lost')
    expect(s.status).toBe('lost')
    expect(s.lives).toBe(0)
  })
})

describe('gợi ý và điểm', () => {
  it('mỗi gợi ý chỉ tính một lần', () => {
    const s = takeHint(takeHint(newWordState('last'), 'ipa'), 'ipa')
    expect(s.hints).toEqual(['ipa'])
  })
  it('tính điểm theo mạng, chữ còn che và gợi ý', () => {
    expect(wordScore(play(newWordState('last'), 'last'))).toBe(160)
    expect(wordScore(guessWord(takeHint(newWordState('last'), 'ipa'), 'last'))).toBe(165)
    const hinted = (['audio', 'ipa', 'example'] as const).reduce(takeHint, play(newWordState('last'), 'bcdef'))
    expect(wordScore(play(hinted, 'last'))).toBe(50)
    expect(wordScore(play(newWordState('last'), 'bcdefg'))).toBe(0)
  })
  it('combo nhân điểm theo chuỗi thắng', () => {
    expect([1, 2, 3, 4, 5, 9].map(comboMultiplier)).toEqual([1, 1, 1.5, 1.5, 2, 2])
  })
})
