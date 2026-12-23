import { describe, expect, it } from 'vitest'
import type { Language, WordCard } from '@/db/types'
import {
  COLS, ROWS, buy, distances, flee, isWall, makeAsk, makeWorld, misspellings, newSave, pick, play, sealsNeeded, step, toSave, update, useItem, walkTo,
  type Adventure,
} from './adventure'

const now = new Date()
const word = (w: string, language: Language = 'en', extra: Partial<WordCard> = {}): WordCard => ({
  id: w, language, word: w, level: 'A2', pos: ['noun'], meaningEn: [], meaningVi: `nghĩa ${w}`, examples: [],
  enriched: true, flagged: false, flags: [], ladderLevel: 1, correctStreak: 0, srs: null,
  origin: 'builtin', deckId: 'd', tags: [], mastery: { meaning: false, typed: false, spoken: false },
  createdAt: now, updatedAt: now, ...extra,
})
const EN = ['borrow', 'journey', 'neighbour', 'suddenly', 'develop', 'increase'].map((w) => word(w))
const ZH = ([['朋友', 'péng you'], ['马', 'mǎ'], ['学习', 'xué xí'], ['飞机', 'fēi jī'], ['医院', 'yī yuàn']] as const).map(([w, pinyin]) => word(w, 'zh', { pinyin }))

function seeded(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296
    return seed / 4294967296
  }
}
const DT = 1 / 30
const start = (seed = 1, words = EN) => play(newSave(seeded(seed)), { words, listening: true })
/** Vào đánh ngay một con, đặt cạnh mèo */
function duel(a: Adventure, kind: 'mob' | 'boss' = 'mob') {
  const spot = a.world.spots.find((s) => s.kind === kind)!
  const [x, y] = isWall(a.world, 2, 1) ? [1, 2] : [2, 1]
  a.world.spots = a.world.spots.filter((s) => s === spot || s.x !== x || s.y !== y)
  Object.assign(spot, { x, y })
  step(a, x - 1, y - 1, seeded(3))
}

describe('bản đồ', () => {
  it('mọi ô trống đều tới được, đủ quái để phá ấn, vật đứng yên không chặn đường', () => {
    for (let seed = 1; seed <= 40; seed++) {
      const land = seed % 12
      const w = makeWorld(land, seeded(seed))
      const open = w.walls.filter((x) => !x).length
      expect(distances(w, 1, 1).filter((d) => d >= 0)).toHaveLength(open)
      expect(w.spots.filter((s) => s.kind === 'mob').length).toBeGreaterThanOrEqual(sealsNeeded(land))
      const still = w.spots.filter((s) => s.kind !== 'mob')
      expect(still.filter((s) => s.kind === 'chest').length).toBeGreaterThan(0)
      const d = distances(w, 1, 1, (x, y) => still.some((s) => s.x === x && s.y === y))
      expect(d.filter((n) => n >= 0)).toHaveLength(open - still.length)
      expect(new Set(w.spots.map((s) => s.y * COLS + s.x)).size).toBe(w.spots.length)
      expect(w.walls).toHaveLength(COLS * ROWS)
    }
  })
  it('bấm vào ô đã thấy thì mèo tự đi tới; ô trong sương mù thì không', () => {
    const a = start()
    a.world.spots = []
    const to = isWall(a.world, 3, 1) || isWall(a.world, 2, 1) ? { x: 1, y: 3 } : { x: 3, y: 1 }
    walkTo(a, COLS - 2, ROWS - 2)
    expect(a.path).toEqual([])
    walkTo(a, to.x, to.y)
    for (let i = 0; i < 60; i++) update(a, DT)
    expect({ x: a.hero.x, y: a.hero.y }).toEqual(to)
  })
  it('chưa phá đủ ấn thì trùm chưa đánh được', () => {
    const a = start()
    duel(a, 'boss')
    expect(a.fight).toBeNull()
    expect(a.events.at(-1)).toEqual({ type: 'sealed' })
    a.seals = sealsNeeded(0)
    a.stepIn = 0
    duel(a, 'boss')
    expect(a.fight).not.toBeNull()
  })
})

describe('câu hỏi theo từng ngôn ngữ', () => {
  it('tiếng Anh có chính tả, tiếng Trung có thanh điệu', () => {
    expect(start().modes).toEqual(['meaning', 'word', 'spell', 'listen'])
    expect(start(1, ZH).modes).toEqual(['meaning', 'word', 'tone', 'listen'])
  })
  it('chính tả sai luôn khác từ đúng và không trùng từ có thật trong kho', () => {
    const wrong = misspellings('form', new Set(['from']))
    expect(wrong).not.toContain('form')
    expect(wrong).not.toContain('from')
    expect(wrong.length).toBeGreaterThan(1)
  })
  it('mọi dạng câu đều có 3 đáp án khác nhau, đúng một đáp án đúng', () => {
    for (const [words, modes] of [[EN, ['meaning', 'word', 'spell', 'listen']], [ZH, ['meaning', 'word', 'tone', 'listen']]] as const)
      for (const w of words)
        for (const mode of modes) {
          const q = makeAsk(w, mode, words, [], seeded(7))
          expect(new Set(q.options).size).toBe(3)
          expect(q.options[q.answer]).toBe(mode === 'word' ? `nghĩa ${w.word}` : mode === 'tone' ? w.pinyin : w.word)
        }
    // Từ quá ngắn để viết sai: đổi sang hỏi nghĩa
    expect(makeAsk(word('I'), 'spell', EN, []).mode).toBe('meaning')
  })
})

describe('đánh nhau', () => {
  it('đúng thì quái mất máu, đánh nhanh đau hơn; sai thì mất tim và gặp lại từ sau hai câu', () => {
    const a = start()
    duel(a)
    const f = a.fight!
    f.hp = f.maxHp = 9
    pick(a, f.ask.answer)
    expect(f.hp).toBe(7)
    for (let i = 0; i < 40; i++) update(a, DT)
    const missed = f.ask.word
    pick(a, (f.ask.answer + 1) % 3)
    expect(a.hero.hp).toBe(4)
    expect(a.queue[2]).toBe(missed)
    expect(a.missed.has(missed.id)).toBe(true)
  })
  it('chậm quá thì quái đánh; đồng hồ cát giữ quái lại; kính lúp bỏ một đáp án sai', () => {
    const a = start()
    duel(a)
    expect(useItem(a, 'hourglass')).toBe(true)
    for (let i = 0; i < 30 * 12; i++) update(a, DT)
    expect(a.hero.hp).toBe(5)
    expect(useItem(a, 'lens')).toBe(true)
    const gone = a.fight!.ask.removed!
    expect(gone).not.toBe(a.fight!.ask.answer)
    pick(a, gone)
    expect(a.fight!.feedback).toBeNull()
    a.fight!.frozen = false
    for (let i = 0; i < 30 * 9.5; i++) update(a, DT)
    expect(a.hero.hp).toBe(4)
    expect(useItem(a, 'potion')).toBe(true)
    expect(a.hero.hp).toBe(5)
    expect(useItem(a, 'potion')).toBe(false)
  })
  it('hết tim thì về đầu vùng, không mất ấn đã phá', () => {
    const a = start()
    duel(a)
    Object.assign(a, { seals: 2 })
    a.hero.coins = 30
    a.hero.hp = 1
    pick(a, (a.fight!.ask.answer + 1) % 3)
    for (let i = 0; i < 90; i++) update(a, DT)
    expect(a.fight).toBeNull()
    expect(a.hero).toMatchObject({ x: 1, y: 1, hp: 5, coins: 20 })
    expect(a.seals).toBe(2)
  })
  it('bỏ chạy thì quái ra xa', () => {
    const a = start()
    duel(a)
    const { spot } = a.fight!
    flee(a)
    expect(a.fight).toBeNull()
    expect(distances(a.world, 1, 1)[spot.y * COLS + spot.x]).toBeGreaterThanOrEqual(6)
  })
  it('mua đồ cần đủ xu', () => {
    const a = start()
    expect(buy(a, 'lens')).toBe(false)
    a.hero.coins = 35
    expect(buy(a, 'lens')).toBe(true)
    expect(a.hero.coins).toBe(5)
  })
})

/** Tự chơi: đi tới quái gần nhất, đủ ấn thì tìm trùm. `skill` = tỉ lệ trả lời đúng. */
function autoplay(a: Adventure, lands: number, skill: number, rng: () => number) {
  let t = 0
  let thinking = 0
  while (a.land < lands && t < 60 * 90) {
    t += DT
    const f = a.fight
    if (f) {
      if (a.hero.hp <= 2) useItem(a, 'potion')
      if (!f.feedback && (thinking += DT) > 3) {
        thinking = 0
        pick(a, rng() < skill ? f.ask.answer : (f.ask.answer + 1) % 3)
      }
    } else if (a.stepIn <= 0) {
      const kind = a.seals >= sealsNeeded(a.land) ? 'boss' : 'mob'
      const d = distances(a.world, a.hero.x, a.hero.y, (x, y) => a.world.spots.some((s) => s.kind !== kind && s.kind !== 'mob' && s.x === x && s.y === y))
      const goal = a.world.spots.filter((s) => s.kind === kind).sort((p, q) => d[p.y * COLS + p.x] - d[q.y * COLS + q.x])[0]
      const back = distances(a.world, goal.x, goal.y, (x, y) => a.world.spots.some((s) => s !== goal && s.kind !== 'mob' && s.x === x && s.y === y))
      const next = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([dx, dy]) => !isWall(a.world, a.hero.x + dx, a.hero.y + dy) && back[(a.hero.y + dy) * COLS + a.hero.x + dx] >= 0)
        .sort((p, q) => back[(a.hero.y + p[1]) * COLS + a.hero.x + p[0]] - back[(a.hero.y + q[1]) * COLS + a.hero.x + q[0]])[0]
      step(a, next[0], next[1], rng)
    }
    update(a, DT, rng)
  }
  return t / 60
}

describe('cả hành trình', () => {
  it('đi hết 6 vùng được với người đúng 85%, cả hai thứ tiếng; lưu rồi chơi tiếp được', () => {
    for (const [seed, words] of [[1, EN], [2, ZH], [3, EN]] as const) {
      const rng = seeded(seed)
      let a = start(seed, words)
      autoplay(a, 3, 0.85, rng)
      expect(a.land).toBe(3)
      a = play(JSON.parse(JSON.stringify(toSave(a))), { words })
      const minutes = autoplay(a, 6, 0.85, rng)
      expect(a.land).toBe(6)
      expect(a.hero.level).toBeGreaterThan(5)
      console.log(`[đo] 3 vùng cuối: ${minutes.toFixed(1)} phút, cấp ${a.hero.level}, sức đánh ${a.hero.attack}`)
    }
  })
})
