/**
 * Logic thuần của game "Mèo đấu Quái Quên": né chướng ngại, bay qua cổng từ đúng, bắn trúng từ đúng để hạ boss.
 * Không đụng DB, lịch ôn hay điểm kinh nghiệm; không biết gì về canvas.
 *
 * Trục ngang chuẩn hóa: x = 0 là chỗ mèo, x = 1 là mép phải màn hình. Trục dọc là 3 làn.
 * `update` và các hàm điều khiển sửa trực tiếp trạng thái (chạy 60 lần/giây) và ghi sự kiện vào `events`.
 */
import type { WordCard } from '@/db/types'
import { meaningOf } from '@/features/study/spec'
import { chooseDistractors, shuffle } from '@/features/study/distractors'
import { comboMultiplier } from './hangman'

export const LANES = 3
export const STAGES = 3
export const MAX_HEARTS = 5
export const MIN_WORDS = 4
export const ROUND_WORDS = 12
export const BOSS_HP = [4, 5, 6]
/** Số từ người chơi chọn được cho một ván */
export const ROUND_SIZES = [6, 8, 12, 16, 20, 24]
/** Một ván có ít nhất 24 câu (9 cổng + 15 máu boss): nhiều từ hơn thì có từ không kịp ra */
export const MAX_ROUND_WORDS = 24
export const BOSS_X = 0.86
/** Khoảng cách giữa hai hàng chướng ngại */
export const COLUMN_GAP = 0.55
/** Cứ đúng liên tiếp chừng này câu thì hồi một tim */
export const HEAL_EVERY = 5

export const SPEEDS = { slow: 0.7, normal: 1, fast: 1.35 } as const
export type Speed = keyof typeof SPEEDS

/** meaning: thấy nghĩa, chọn từ · word: thấy từ, chọn nghĩa · listen: nghe từ, chọn từ */
export type Mode = 'meaning' | 'word' | 'listen'

export interface Question {
  word: WordCard
  mode: Mode
  prompt: string
  options: string[]
  answer: number
}

export interface Thing {
  /** rock: phải bắn vỡ, để lọt qua là mất tim · spike: phi tiêu, chỉ né · bullet: đạn boss */
  kind: 'rock' | 'spike' | 'bullet'
  lane: number
  x: number
}

export type GameEvent = 'shoot' | 'boom' | 'hurt' | 'leak' | 'heal' | 'question' | 'right' | 'wrong' | 'boss' | 'stage' | 'won' | 'lost'

type Step = 'wave' | 'gate'
const PLAN: Step[] = ['wave', 'gate', 'wave', 'gate', 'wave', 'gate']

export interface GameState {
  status: 'playing' | 'won' | 'lost'
  stage: number
  phase: 'run' | 'boss'
  step: number
  lane: number
  hearts: number
  score: number
  combo: number
  bestCombo: number
  things: Thing[]
  shots: { lane: number; x: number }[]
  question: Question | null
  /** Vị trí mép trái của cổng / các bong bóng từ */
  targetX: number
  /** Đang dừng hình để xem đáp án (giây còn lại) */
  freeze: number
  feedback: { ok: boolean; picked: number | null } | null
  /** Nghỉ trước bước kế tiếp */
  wait: number
  cooldown: number
  invulnerable: number
  boss: { hp: number; maxHp: number; attackIn: number; aim: number | null } | null
  queue: WordCard[]
  pool: WordCard[]
  speed: number
  listening: boolean
  asked: number
  results: Map<string, { word: WordCard; right: number; wrong: number }>
  /** Chỗ vật vừa bị bắn vỡ (để vẽ mảnh văng) */
  boomAt: { lane: number; x: number }
  events: GameEvent[]
}

/** Các nghĩa riêng lẻ, dùng để so xem hai từ có trùng nghĩa không. */
function senses(w: WordCard): string[] {
  return (meaningOf(w) ?? '')
    .toLowerCase()
    .replace(/\([^)]*\)/g, ' ')
    .split(/[;,/]/)
    .map((s) => s.trim())
    .filter(Boolean)
}

/** Nghĩa ngắn để ghi lên bảng: phần trước dấu ";", quá dài thì chỉ lấy ý đầu. */
export function shortMeaning(w: WordCard): string {
  const first = (meaningOf(w) ?? '').split(';')[0].trim()
  return first.length > 28 ? first.split(',')[0].trim() : first
}

/** Hai từ có thể cùng đúng cho một câu hỏi (trùng chữ, trùng nghĩa, đồng âm) thì không được đứng chung. */
export function confusable(a: WordCard, b: WordCard): boolean {
  if (a.word.toLowerCase() === b.word.toLowerCase()) return true
  if (a.pinyin && a.pinyin === b.pinyin) return true
  if (a.ipa && a.ipa === b.ipa) return true
  const sa = new Set(senses(a))
  return senses(b).some((x) => sa.has(x))
}

/** Từ cho một ván: có nghĩa, mỗi cách viết một lần. Rỗng nếu chưa đủ chơi. */
export function pickBossWords(words: WordCard[], rng: () => number = Math.random, limit = ROUND_WORDS): WordCard[] {
  const seen = new Set<string>()
  const ok = shuffle(words.filter((w) => !!shortMeaning(w) && w.word.length <= 24), rng).filter((w) => {
    const key = w.word.toLowerCase()
    return !seen.has(key) && !!seen.add(key)
  })
  return ok.length < MIN_WORDS ? [] : ok.slice(0, limit)
}

/** Mọi từ có thể đưa vào ván, xếp theo thứ tự chữ cái để người chơi tự chọn. */
export function gameCandidates(words: WordCard[]): WordCard[] {
  return pickBossWords(words, undefined, Infinity).sort((a, b) => (a.pinyin ?? a.word).localeCompare(b.pinyin ?? b.word))
}

const plain = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd')

/** Tìm theo mặt chữ, nghĩa (có dấu hay không đều được) hoặc pinyin không dấu. */
export function matchesWord(w: WordCard, query: string): boolean {
  const q = plain(query.trim())
  return plain(w.word).includes(q) || plain(meaningOf(w) ?? '').includes(q) || plain(w.pinyin ?? '').replace(/\s/g, '').includes(q.replace(/\s/g, ''))
}

export function makeQuestion(word: WordCard, mode: Mode, pool: WordCard[], fallback: WordCard[] = [], rng: () => number = Math.random): Question {
  const label = (w: WordCard) => (mode === 'word' ? shortMeaning(w) : w.word)
  const wrong: WordCard[] = []
  // Ưu tiên nhiễu là từ cùng ván; thiếu thì mới lấy thêm từ kho
  for (const source of [pool, fallback]) {
    if (wrong.length >= LANES - 1) break
    const fits = source.filter((w) => w.word.length <= 24 && !confusable(w, word) && !wrong.some((x) => confusable(x, w)))
    wrong.push(...chooseDistractors(word, fits, LANES - 1 - wrong.length, label, rng))
  }
  const options = shuffle([word, ...wrong], rng)
  return { word, mode, prompt: mode === 'word' ? word.word : shortMeaning(word), options: options.map(label), answer: options.indexOf(word) }
}

export interface GameOptions {
  words: WordCard[]
  /** Kho từ để lấy thêm đáp án nhiễu khi ván có quá ít từ */
  pool?: WordCard[]
  speed?: Speed
  /** Có câu nghe (máy đọc được và người chơi bật tự phát âm) */
  listening?: boolean
}

export function newGame({ words, pool = [], speed = 'normal', listening = false }: GameOptions): GameState {
  return {
    status: 'playing', stage: 0, phase: 'run', step: 0, lane: 1, hearts: MAX_HEARTS, score: 0, combo: 0, bestCombo: 0,
    things: [], shots: [], question: null, targetX: 1, freeze: 0, feedback: null, wait: 1, cooldown: 0, invulnerable: 0,
    boss: null, queue: [...words], pool, speed: SPEEDS[speed], listening, asked: 0, results: new Map(), boomAt: { lane: 1, x: 1 }, events: [],
  }
}

export function move(s: GameState, lane: number) {
  if (s.status !== 'playing') return
  s.lane = Math.min(LANES - 1, Math.max(0, lane))
}

export function shoot(s: GameState) {
  if (s.status !== 'playing' || s.freeze > 0 || s.cooldown > 0) return
  s.shots.push({ lane: s.lane, x: 0.05 })
  s.cooldown = 0.25
  s.events.push('shoot')
}

/** Dạng câu hỏi: chặng 1 nhìn nghĩa chọn từ, chặng 2 thêm chiều ngược, chặng 3 thêm nghe. */
function nextMode(s: GameState): Mode {
  const modes: Mode[] = s.stage === 0 ? ['meaning'] : s.stage === 1 ? ['word', 'meaning'] : [s.listening ? 'listen' : 'word', 'meaning', 'word']
  return modes[s.asked % modes.length]
}

function ask(s: GameState, rng: () => number) {
  const word = s.queue.shift()!
  s.queue.push(word)
  s.question = makeQuestion(word, nextMode(s), s.queue, s.pool, rng)
  s.asked++
  s.targetX = s.phase === 'boss' ? 0.42 : 1
  s.events.push('question')
}

function hurt(s: GameState) {
  s.hearts--
  s.invulnerable = 1.2
  s.events.push('hurt')
  if (s.hearts <= 0) {
    s.status = 'lost'
    s.events.push('lost')
  }
}

function answer(s: GameState, picked: number | null) {
  const q = s.question!
  const ok = picked === q.answer
  const r = s.results.get(q.word.id) ?? { word: q.word, right: 0, wrong: 0 }
  r[ok ? 'right' : 'wrong']++
  s.results.set(q.word.id, r)
  s.feedback = { ok, picked }
  s.things = []
  s.shots = []
  if (s.boss) s.boss.aim = null
  s.events.push(ok ? 'right' : 'wrong')
  if (ok) {
    s.combo++
    s.bestCombo = Math.max(s.bestCombo, s.combo)
    s.score += Math.round(100 * comboMultiplier(s.combo))
    s.freeze = 0.8
    if (s.boss) s.boss.hp--
    if (s.combo % HEAL_EVERY === 0 && s.hearts < MAX_HEARTS) {
      s.hearts++
      s.events.push('heal')
    }
  } else {
    s.combo = 0
    // Dừng đủ lâu để đọc đáp án, và gặp lại từ này sau hai câu
    s.freeze = 2.2
    s.queue.splice(s.queue.findIndex((w) => w.id === q.word.id), 1)
    s.queue.splice(2, 0, q.word)
    hurt(s)
  }
}

/** Hết lúc xem đáp án: dọn câu hỏi, sang chặng mới hoặc kết thúc nếu boss đã gục. */
function resume(s: GameState) {
  s.question = null
  s.feedback = null
  s.wait = 0.5
  if (!s.boss || s.boss.hp > 0) return
  s.boss = null
  s.score += 300 * (s.stage + 1)
  if (s.stage === STAGES - 1) {
    s.status = 'won'
    s.events.push('won')
    return
  }
  s.stage++
  s.phase = 'run'
  s.step = 0
  s.wait = 1.4
  s.events.push('stage')
}

/**
 * Xếp đá và phi tiêu thành từng hàng. Để đá luôn bắn được: hàng có đá thì chỉ có đá,
 * và hai hàng sát trước, sát sau không có phi tiêu ở làn đó (phi tiêu chặn đạn).
 */
function spawnWave(s: GameState, rng: () => number) {
  const columns = 3 + s.stage
  const rocks = Array.from({ length: columns }, () => (rng() < 0.5 ? Math.floor(rng() * LANES) : -1))
  for (let c = 0; c < columns; c++) {
    const x = 1.1 + c * COLUMN_GAP
    if (rocks[c] >= 0) {
      s.things.push({ kind: 'rock', lane: rocks[c], x })
      continue
    }
    const free = shuffle([0, 1, 2], rng).filter((l) => l !== rocks[c - 1] && l !== rocks[c + 1])
    // Luôn chừa ít nhất một làn trống
    const count = rng() < 0.4 + s.stage * 0.15 ? 2 : 1
    for (const lane of free.slice(0, count)) s.things.push({ kind: 'spike', lane, x })
  }
}

function nextStep(s: GameState, rng: () => number) {
  if (s.phase === 'boss') return ask(s, rng)
  if (s.step >= PLAN.length) {
    s.phase = 'boss'
    const hp = BOSS_HP[s.stage]
    s.boss = { hp, maxHp: hp, attackIn: 3, aim: null }
    s.wait = 1.6
    s.events.push('boss')
    return
  }
  if (PLAN[s.step++] === 'wave') spawnWave(s, rng)
  else ask(s, rng)
}

function updateBoss(s: GameState, dt: number) {
  const b = s.boss
  if (!b || !s.question) return
  b.attackIn -= dt * s.speed
  // Ngắm trước 0,8 giây để người chơi kịp né
  if (b.aim === null && b.attackIn <= 0.8) b.aim = s.lane
  if (b.attackIn <= 0) {
    s.things.push({ kind: 'bullet', lane: b.aim ?? s.lane, x: BOSS_X - 0.06 })
    b.aim = null
    b.attackIn = 3.2 - s.stage * 0.5
  }
}

export function update(s: GameState, dt: number, rng: () => number = Math.random) {
  if (s.status !== 'playing') return
  s.cooldown = Math.max(0, s.cooldown - dt)
  s.invulnerable = Math.max(0, s.invulnerable - dt)
  if (s.freeze > 0) {
    s.freeze -= dt
    if (s.freeze <= 0) {
      s.freeze = 0
      resume(s)
    }
    return
  }

  const pace = s.speed * (1 + s.stage * 0.12)
  for (const t of s.things) t.x -= dt * pace * (t.kind === 'bullet' ? 0.5 : 0.36)
  for (const shot of s.shots) shot.x += dt * 1.7

  // Đạn mèo phá đá và đạn boss; phi tiêu thì chặn đạn
  s.shots = s.shots.filter((shot) => {
    const hit = s.things.find((t) => t.lane === shot.lane && t.x > 0 && t.x <= shot.x && t.x < 1.05)
    if (!hit) return shot.x < 1.05
    if (hit.kind !== 'spike') {
      s.things = s.things.filter((t) => t !== hit)
      s.score += 10
      s.boomAt = { lane: hit.lane, x: hit.x }
      s.events.push('boom')
    }
    return false
  })

  const crash = s.things.find((t) => t.lane === s.lane && t.x <= 0.05 && t.x >= -0.07)
  if (crash && s.invulnerable <= 0) {
    s.things = s.things.filter((t) => t !== crash)
    hurt(s)
    if (s.hearts <= 0) return
  }
  // Đá trôi qua khỏi mèo mà chưa bị bắn vỡ: mất một tim
  const leaked = s.things.find((t) => t.kind === 'rock' && t.x < -0.07)
  if (leaked) {
    s.things = s.things.filter((t) => t !== leaked)
    if (s.invulnerable <= 0) {
      s.events.push('leak')
      hurt(s)
      if (s.hearts <= 0) return
    }
  }
  s.things = s.things.filter((t) => t.x > -0.3)

  if (s.question) {
    if (s.phase === 'run') {
      // Cổng lướt vào nhanh rồi chậm lại để đủ thời gian đọc
      s.targetX -= dt * pace * (s.targetX > 0.6 ? 0.6 : 0.12)
      if (s.targetX <= 0.04) answer(s, s.lane)
      return
    }
    s.targetX -= dt * pace * 0.045
    const shot = s.shots.find((x) => x.x >= s.targetX)
    if (shot) return answer(s, shot.lane)
    if (s.targetX <= 0.1) return answer(s, null)
    updateBoss(s, dt)
    return
  }

  if (s.things.length) return
  s.wait -= dt
  if (s.wait <= 0) {
    s.wait = 0.5
    nextStep(s, rng)
  }
}
