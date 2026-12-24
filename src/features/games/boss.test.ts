import { describe, expect, it } from 'vitest'
import type { WordCard } from '@/db/types'
import { BOSS_HP, COLUMN_GAP, MAX_HEARTS, STAGES, MAX_ROUND_WORDS, confusable, gameCandidates, makeQuestion, matchesWord, move, newGame, pickBossWords, shoot, shortMeaning, update, type GameState } from './boss'

const now = new Date()
const word = (w: string, meaningVi = `nghĩa ${w}`, extra: Partial<WordCard> = {}): WordCard => ({
  id: w, language: 'en', word: w, level: 'A2', pos: ['noun'], meaningEn: [], meaningVi, examples: [],
  enriched: true, flagged: false, flags: [], ladderLevel: 1, correctStreak: 0, srs: null,
  origin: 'builtin', deckId: 'en-A2', tags: [], mastery: { meaning: false, typed: false, spoken: false },
  createdAt: now, updatedAt: now, ...extra,
})
const words = (n: number) => Array.from({ length: n }, (_, i) => word(`word${'abcdefghijklmnop'[i]}`))

/** Bộ sinh số giả ngẫu nhiên có hạt giống để test chạy lại y hệt. */
function seeded(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296
    return seed / 4294967296
  }
}
const DT = 1 / 60
function until(s: GameState, done: () => boolean, act?: () => void, rng = seeded(1)) {
  for (let i = 0; i < 60 * 900 && !done(); i++) {
    act?.()
    update(s, DT, rng)
  }
  expect(done()).toBe(true)
}
/** Người chơi giỏi: né vật cản gần nhất, bắn vỡ đá, chọn đúng làn đáp án và bắn. */
function expert(s: GameState, ahead = 0.2) {
  const near = s.things.filter((t) => t.kind !== 'rock' && t.x > -0.08 && t.x < ahead).map((t) => t.lane)
  const rock = s.things
    .filter((t) => t.kind === 'rock' && t.x > 0.1 && t.x < 1 && !s.things.some((o) => o.kind === 'spike' && o.lane === t.lane && o.x > -0.08 && o.x < t.x))
    .sort((a, b) => a.x - b.x)[0]
  const goal = s.question?.answer ?? rock?.lane
  if (goal !== undefined && !near.includes(goal)) move(s, goal)
  else if (near.includes(s.lane)) move(s, [0, 1, 2].find((l) => !near.includes(l)) ?? s.lane)
  if (s.lane === goal && (s.phase === 'boss' ? s.question : rock)) shoot(s)
}

describe('chọn từ và ra câu hỏi', () => {
  it('cần ít nhất 4 từ có nghĩa, tối đa 12, không lặp mặt chữ', () => {
    expect(pickBossWords([...words(3), word('Worda')])).toEqual([])
    expect(pickBossWords([...words(3), word('x', '')])).toEqual([])
    expect(pickBossWords(words(4))).toHaveLength(4)
    expect(pickBossWords(words(16))).toHaveLength(12)
  })
  it('từ có thể chọn: bỏ trùng và từ không có nghĩa, tìm được theo từ, nghĩa không dấu, pinyin', () => {
    const list = gameCandidates([word('dog', 'con chó'), word('Dog', 'con chó'), word('cat', 'con mèo'), word('x', ''), word('egg'), word('fan')])
    expect(list.map((w) => w.word.toLowerCase())).toEqual(['cat', 'dog', 'egg', 'fan'])
    expect(matchesWord(list[1], 'DO')).toBe(true)
    expect(matchesWord(list[1], 'con cho')).toBe(true)
    expect(matchesWord(list[1], 'mèo')).toBe(false)
    expect(matchesWord(word('你好', 'xin chào', { pinyin: 'nǐ hǎo' }), 'nihao')).toBe(true)
    expect(matchesWord(word('road', 'đường'), 'duong')).toBe(true)
  })
  it('nhận ra từ dễ gây hai đáp án đúng', () => {
    expect(confusable(word('big', 'to, lớn'), word('large', 'rộng; lớn'))).toBe(true)
    expect(confusable(word('是', 'là', { pinyin: 'shì' }), word('事', 'việc', { pinyin: 'shì' }))).toBe(true)
    expect(confusable(word('cat', 'mèo'), word('dog', 'chó'))).toBe(false)
  })
  it('3 lựa chọn khác nhau, không có từ đồng nghĩa, thiếu thì lấy thêm từ kho', () => {
    const big = word('big', 'to, lớn')
    const large = word('large', 'lớn')
    for (let seed = 0; seed < 50; seed++) {
      const q = makeQuestion(big, 'meaning', [large, word('cat', 'mèo')], [large, word('dog', 'chó')], seeded(seed))
      expect([...q.options].sort()).toEqual(['big', 'cat', 'dog'])
      expect(q.options[q.answer]).toBe('big')
    }
    const q = makeQuestion(big, 'word', words(5))
    expect(q.prompt).toBe('big')
    expect(q.options[q.answer]).toBe('to, lớn')
  })
  it('nghĩa dài thì rút gọn', () => {
    expect(shortMeaning(word('a', 'to; lớn'))).toBe('to')
    expect(shortMeaning(word('a', 'sự phát triển, sự mở rộng quy mô'))).toBe('sự phát triển')
  })
})

describe('điều khiển và va chạm', () => {
  it('không bay ra ngoài 3 làn, bắn có hồi chiêu', () => {
    const s = newGame({ words: words(6) })
    move(s, -1)
    expect(s.lane).toBe(0)
    move(s, 9)
    expect(s.lane).toBe(2)
    shoot(s)
    shoot(s)
    expect(s.shots).toHaveLength(1)
  })
  it('đạn phá được đá, không phá được phi tiêu', () => {
    for (const [kind, left] of [['rock', 0], ['spike', 1]] as const) {
      const s = newGame({ words: words(6) })
      s.things = [{ kind, lane: 1, x: 0.5 }]
      shoot(s)
      for (let i = 0; i < 25; i++) update(s, DT)
      expect(s.things).toHaveLength(left)
      expect(s.shots).toHaveLength(0)
    }
  })
  it('đụng vật cản mất một tim; ở làn khác thì không', () => {
    for (const [lane, hearts] of [[1, MAX_HEARTS - 1], [0, MAX_HEARTS]] as const) {
      const s = newGame({ words: words(6) })
      s.things = [{ kind: 'spike', lane, x: 0.1 }]
      for (let i = 0; i < 60; i++) update(s, DT)
      expect(s.hearts).toBe(hearts)
    }
  })
  it('để đá lọt qua thì mất một tim, phi tiêu lọt qua thì không sao', () => {
    for (const [kind, hearts] of [['rock', MAX_HEARTS - 1], ['spike', MAX_HEARTS]] as const) {
      const s = newGame({ words: words(6) })
      s.things = [{ kind, lane: 0, x: 0.1 }]
      for (let i = 0; i < 60; i++) update(s, DT)
      expect(s.hearts).toBe(hearts)
      expect(s.events.includes('leak')).toBe(kind === 'rock')
    }
  })
  it('mỗi hàng chướng ngại luôn chừa một làn trống, nhiều nhất một hòn đá', () => {
    for (let seed = 0; seed < 40; seed++) {
      const s = newGame({ words: words(6) })
      s.stage = 2
      until(s, () => s.things.length > 0, undefined, seeded(seed))
      const columns = new Map<string, number>()
      for (const t of s.things) columns.set(t.x.toFixed(3), (columns.get(t.x.toFixed(3)) ?? 0) + 1)
      expect(Math.max(...columns.values())).toBeLessThan(3)
      const rocks = s.things.filter((x) => x.kind === 'rock').map((x) => x.x.toFixed(3))
      expect(new Set(rocks).size).toBe(rocks.length)
      // Không có phi tiêu cùng hàng với đá, hay ngay trước/sau đá trên cùng làn
      for (const r of s.things.filter((x) => x.kind === 'rock'))
        for (const k of s.things.filter((x) => x.kind === 'spike')) {
          const gap = Math.abs(k.x - r.x)
          expect(gap).toBeGreaterThan(0.1)
          if (k.lane === r.lane) expect(gap).toBeGreaterThan(COLUMN_GAP * 1.5)
        }
    }
  })
})

describe('trả lời', () => {
  it('qua cổng sai: mất tim, đứt combo, từ quay lại sau hai câu', () => {
    const s = newGame({ words: words(6) })
    until(s, () => !!s.question, () => expert(s))
    s.combo = 3
    s.hearts = 5
    const missed = s.question!.word
    until(s, () => !!s.feedback, () => move(s, (s.question!.answer + 1) % 3))
    expect(s.feedback!.ok).toBe(false)
    expect(s.hearts).toBe(4)
    expect(s.combo).toBe(0)
    expect(s.queue[2]).toBe(missed)
    expect(s.queue).toHaveLength(6)
  })
  it('bắn trúng từ đúng thì boss mất máu; để hết giờ thì tính sai', () => {
    const s = newGame({ words: words(6) })
    until(s, () => s.phase === 'boss' && !!s.question, () => expert(s))
    until(s, () => !!s.feedback, () => expert(s))
    expect(s.boss!.hp).toBe(BOSS_HP[0] - 1)
    until(s, () => !s.feedback && !!s.question)
    s.hearts = 5
    until(s, () => !!s.feedback, () => { s.invulnerable = 1 })
    expect(s.feedback).toEqual({ ok: false, picked: null })
    expect(s.boss!.hp).toBe(BOSS_HP[0] - 1)
  })
  it('đúng 5 câu liền thì hồi một tim', () => {
    const s = newGame({ words: words(6) })
    s.hearts = 2
    until(s, () => s.combo === 5, () => { expert(s); s.invulnerable = 1 })
    expect(s.hearts).toBe(3)
  })
})

describe('cả ván', () => {
  it('chơi giỏi thì phá đảo ở mọi tốc độ', () => {
    for (const speed of ['slow', 'normal', 'fast'] as const) {
      for (let seed = 1; seed <= 10; seed++) {
        const s = newGame({ words: words(8), speed, listening: true })
        until(s, () => s.status !== 'playing', () => expert(s), seeded(seed))
        expect(s.status).toBe('won')
        expect(s.stage).toBe(STAGES - 1)
        expect([...s.results.values()].every((r) => r.wrong === 0)).toBe(true)
        // Không có thế đá/phi tiêu nào ép mất tim
        expect(s.events.filter((e) => e === 'hurt' || e === 'leak')).toEqual([])
      }
    }
  })
  it('phản xạ chậm như người (0,6 giây mới xử lý một lần) vẫn không bị đá, phi tiêu ép mất tim', () => {
    for (const speed of ['slow', 'normal'] as const)
      for (let seed = 1; seed <= 20; seed++) {
        const s = newGame({ words: words(8), speed })
        let tick = 0
        // Chỉ đo đoạn vượt chướng ngại, bỏ qua boss
        until(s, () => s.status !== 'playing', () => { if (s.phase === 'boss') expert(s); else if (tick++ % 36 === 0) expert(s, 0.4) }, seeded(seed))
        expect(s.status).toBe('won')
        expect(s.events.filter((e) => e === 'hurt' || e === 'leak').length).toBe(0)
      }
  })
  it('chọn tối đa 24 từ thì từ nào cũng được hỏi khi không trả lời sai', () => {
    const many = Array.from({ length: MAX_ROUND_WORDS }, (_, i) => word(`w${i}`))
    const s = newGame({ words: many })
    until(s, () => s.status !== 'playing', () => expert(s))
    expect(s.status).toBe('won')
    expect(s.results.size).toBe(MAX_ROUND_WORDS)
  })
  it('bỏ mặc không chơi thì thua', () => {
    const s = newGame({ words: words(6) })
    until(s, () => s.status !== 'playing')
    expect(s.status).toBe('lost')
    expect(s.hearts).toBe(0)
  })
})
