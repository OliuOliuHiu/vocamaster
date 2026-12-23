/**
 * Logic thuần của game "Mèo phiêu lưu ký": đi khám phá từng vùng đất trong sương mù, đánh quái bằng từ đang học,
 * mở rương, lên cấp, phá đủ ấn rồi hạ trùm để sang vùng sau. Không đụng DB, lịch ôn; không biết gì về canvas.
 * Các hàm sửa trực tiếp trạng thái và ghi sự kiện vào `events`.
 */
import type { WordCard } from '@/db/types'
import { shuffle } from '@/features/study/distractors'
import { splitSyllables } from '@/lib/viReading'
import { toneVariants } from '@/lib/chinese'
import { LANES, makeQuestion, shortMeaning, type Mode } from './boss'

export const COLS = 23
export const ROWS = 15
export const LANDS = [
  { name: 'Rừng Ngủ Quên', boss: 'Gấu Ngáy O O' },
  { name: 'Sa Mạc Lú Lẫn', boss: 'Bọ Cạp Nhớ Nhầm' },
  { name: 'Đầm Lầy Ấp Úng', boss: 'Ếch Chúa Nói Lắp' },
  { name: 'Núi Tuyết Đứng Hình', boss: 'Người Tuyết Quên Tên' },
  { name: 'Hang Lửa Rối Trí', boss: 'Rồng Phun Chữ Sai' },
  { name: 'Lâu Đài Lãng Quên', boss: 'Đại Ma Vương Quên Sạch' },
] as const
export const PRICE = 30
export const ITEMS = {
  potion: { name: 'Bình máu', hint: 'Hồi 3 tim' },
  hourglass: { name: 'Đồng hồ cát', hint: 'Quái đứng yên hết câu này' },
  lens: { name: 'Kính lúp', hint: 'Bỏ một đáp án sai' },
} as const
export type Item = keyof typeof ITEMS

export interface Spot {
  id: number
  kind: 'mob' | 'chest' | 'spring' | 'shop' | 'boss'
  x: number
  y: number
  /** Kiểu hình quái */
  look: number
}

export interface World {
  /** true = tường (cây, đá…), đánh chỉ số y * COLS + x */
  walls: boolean[]
  seen: boolean[]
  spots: Spot[]
}

export interface Hero {
  x: number
  y: number
  hp: number
  maxHp: number
  level: number
  xp: number
  attack: number
  coins: number
  items: Record<Item, number>
}

/** Phần được lưu lại giữa các lần chơi */
export interface Save {
  v: 1
  land: number
  world: World
  hero: Hero
  /** Số quái đã hạ ở vùng này (mỗi con phá một ấn trên cổng trùm) */
  seals: number
}

export type AskMode = Mode | 'spell' | 'tone'
export interface Ask {
  word: WordCard
  mode: AskMode
  prompt: string
  options: string[]
  answer: number
  /** Đáp án đã bị kính lúp loại */
  removed: number | null
}

export interface Fight {
  spot: Spot
  name: string
  hp: number
  maxHp: number
  ask: Ask
  /** Thanh sức của quái: đầy (1) là nó đánh */
  charge: number
  frozen: boolean
  /** Dừng để xem đáp án (giây còn lại) */
  pause: number
  feedback: { ok: boolean; picked: number | null; damage: number } | null
}

export type GameEvent =
  | { type: 'step' | 'fight' | 'ask' | 'faint' | 'level' | 'land' | 'shop' | 'spring' | 'sealed' }
  | { type: 'right' | 'wrong' | 'win'; damage?: number; coins?: number }
  | { type: 'loot'; item?: Item; coins?: number }

export interface Adventure extends Save {
  fight: Fight | null
  /** Các ô sẽ đi tiếp khi bấm vào bản đồ */
  path: { x: number; y: number }[]
  stepIn: number
  mobIn: number
  combo: number
  asked: number
  speed: number
  modes: AskMode[]
  queue: WordCard[]
  pool: WordCard[]
  missed: Map<string, WordCard>
  events: GameEvent[]
}

type Rng = () => number
const at = (x: number, y: number) => y * COLS + x
const inside = (x: number, y: number) => x >= 0 && y >= 0 && x < COLS && y < ROWS
const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]] as const
export const isWall = (w: World, x: number, y: number) => !inside(x, y) || w.walls[at(x, y)]
export const isSeen = (w: World, x: number, y: number) => inside(x, y) && w.seen[at(x, y)]
export const biome = (land: number) => land % LANDS.length
/** Số quái phải hạ để phá hết ấn trên cổng trùm */
export const sealsNeeded = (land: number) => Math.min(6, 3 + Math.floor(land / 2))
export const xpNeeded = (level: number) => 40 + level * 20

/** Khoảng cách đường đi từ một ô tới mọi ô (−1 = không tới được). */
export function distances(w: World, x: number, y: number, blocked: (x: number, y: number) => boolean = () => false): number[] {
  const d = Array<number>(COLS * ROWS).fill(-1)
  d[at(x, y)] = 0
  const todo = [[x, y]]
  for (let i = 0; i < todo.length; i++) {
    const [cx, cy] = todo[i]
    for (const [dx, dy] of DIRS) {
      const nx = cx + dx
      const ny = cy + dy
      if (isWall(w, nx, ny) || d[at(nx, ny)] >= 0 || blocked(nx, ny)) continue
      d[at(nx, ny)] = d[at(cx, cy)] + 1
      todo.push([nx, ny])
    }
  }
  return d
}

/** Mê cung thoáng: đào mê cung rồi phá bớt tường để có đường vòng. Mọi ô trống luôn tới được. */
export function makeWorld(land: number, rng: Rng = Math.random): World {
  const walls = Array<boolean>(COLS * ROWS).fill(true)
  const stack: [number, number][] = [[1, 1]]
  walls[at(1, 1)] = false
  while (stack.length) {
    const [x, y] = stack[stack.length - 1]
    const next = shuffle(DIRS, rng).find(([dx, dy]) => inside(x + dx * 2, y + dy * 2) && walls[at(x + dx * 2, y + dy * 2)])
    if (!next) {
      stack.pop()
      continue
    }
    const [dx, dy] = next
    walls[at(x + dx, y + dy)] = false
    walls[at(x + dx * 2, y + dy * 2)] = false
    stack.push([x + dx * 2, y + dy * 2])
  }
  for (let y = 1; y < ROWS - 1; y++)
    for (let x = 1; x < COLS - 1; x++) {
      // Chỉ phá tường nằm giữa hai ô trống, nên không tạo ô bị nhốt
      const open = (!walls[at(x - 1, y)] && !walls[at(x + 1, y)]) || (!walls[at(x, y - 1)] && !walls[at(x, y + 1)])
      if (walls[at(x, y)] && open && rng() < 0.45) walls[at(x, y)] = false
    }

  const world: World = { walls, seen: Array<boolean>(COLS * ROWS).fill(false), spots: [] }
  const dist = distances(world, 1, 1)
  let far = 0
  dist.forEach((d, i) => d > dist[far] && (far = i))
  const add = (kind: Spot['kind'], i: number) =>
    world.spots.push({ id: world.spots.length, kind, x: i % COLS, y: Math.floor(i / COLS), look: Math.floor(rng() * 4) })
  add('boss', far)
  // Vật đứng yên không được chặn lối: chỉ đặt ở chỗ mà bỏ ô đó đi vẫn tới được mọi nơi khác
  const cells = shuffle([...dist.keys()].filter((i) => dist[i] >= 5 && i !== far), rng)
  const total = dist.filter((d) => d >= 0).length
  const harmless = (i: number) => {
    const shut = new Set([...world.spots.filter((s) => s.kind !== 'mob').map((s) => at(s.x, s.y)), i])
    return distances(world, 1, 1, (x, y) => shut.has(at(x, y))).filter((d) => d >= 0).length === total - shut.size
  }
  for (const kind of ['spring', 'shop', 'chest', 'chest', 'chest'] as const) {
    const k = cells.findIndex(harmless)
    if (k >= 0) add(kind, cells.splice(k, 1)[0])
  }
  for (let n = 0; n < sealsNeeded(land) + 3; n++) add('mob', cells.pop()!)
  return world
}

function reveal(s: Save) {
  const { x, y } = s.hero
  for (let dy = -3; dy <= 3; dy++)
    for (let dx = -3; dx <= 3; dx++) if (dx * dx + dy * dy <= 11 && inside(x + dx, y + dy)) s.world.seen[at(x + dx, y + dy)] = true
}

export function newSave(rng: Rng = Math.random): Save {
  const s: Save = {
    v: 1, land: 0, seals: 0, world: makeWorld(0, rng),
    hero: { x: 1, y: 1, hp: 5, maxHp: 5, level: 1, xp: 0, attack: 1, coins: 0, items: { potion: 1, hourglass: 1, lens: 1 } },
  }
  reveal(s)
  return s
}

export interface PlayOptions {
  words: WordCard[]
  pool?: WordCard[]
  speed?: number
  listening?: boolean
}

export function play(save: Save, { words, pool = [], speed = 1, listening = false }: PlayOptions): Adventure {
  const zh = words[0]?.language === 'zh'
  // Mỗi tiếng có thêm một dạng riêng: tiếng Trung chọn đúng thanh điệu, tiếng Anh chọn đúng chính tả
  const modes: AskMode[] = ['meaning', 'word', zh ? 'tone' : 'spell', ...(listening ? (['listen'] as const) : [])]
  return {
    ...structuredClone(save), fight: null, path: [], stepIn: 0, mobIn: 1, combo: 0, asked: 0, speed, modes,
    queue: [...words], pool, missed: new Map(), events: [],
  }
}

export const toSave = ({ v, land, world, hero, seals }: Adventure): Save => ({ v, land, world, hero, seals })

// ───────────── Câu hỏi ─────────────

/** Các cách viết sai dễ nhầm: đổi chỗ hai chữ, sai nguyên âm, thừa hoặc thiếu chữ đôi. */
export function misspellings(word: string, avoid: ReadonlySet<string>, rng: Rng = Math.random): string[] {
  const out = new Set<string>()
  const isLetter = (c?: string) => !!c && /[a-z]/i.test(c)
  for (let i = 1; i < word.length; i++) {
    const [a, b] = [word[i], word[i + 1]]
    const rest = word.slice(i + 1)
    if (isLetter(a) && isLetter(b) && a !== b) out.add(word.slice(0, i) + b + a + word.slice(i + 2))
    if (/[aeiou]/.test(a)) for (const v of { a: 'e', e: 'ia', i: 'ey', o: 'u', u: 'o' }[a]!) out.add(word.slice(0, i) + v + rest)
    if (a === word[i - 1]) out.add(word.slice(0, i) + rest)
    else if (/[lmnprst]/.test(a) && isLetter(b)) out.add(word.slice(0, i) + a + a + rest)
  }
  out.delete(word)
  return shuffle([...out].filter((w) => !avoid.has(w.toLowerCase())), rng)
}

export function makeAsk(word: WordCard, mode: AskMode, pool: WordCard[], fallback: WordCard[], rng: Rng = Math.random): Ask {
  if (mode === 'spell' || mode === 'tone') {
    const known = new Set([...pool, ...fallback].map((w) => w.word.toLowerCase()))
    const right = mode === 'spell' ? word.word : (word.pinyin ?? '').trim().split(/\s+/).flatMap(splitSyllables).join(' ')
    const wrong = (mode === 'spell' ? misspellings(word.word, known, rng) : toneVariants(right, LANES - 1, rng)).slice(0, LANES - 1)
    if (wrong.length === LANES - 1) {
      const options = shuffle([right, ...wrong], rng)
      return { word, mode, prompt: mode === 'spell' ? shortMeaning(word) : word.word, options, answer: options.indexOf(right), removed: null }
    }
    mode = 'meaning' // từ quá ngắn hoặc pinyin toàn thanh nhẹ
  }
  return { ...makeQuestion(word, mode, pool, fallback, rng), removed: null }
}

function ask(a: Adventure, rng: Rng): Ask {
  const word = a.queue.shift()!
  a.queue.push(word)
  a.events.push({ type: 'ask' })
  return makeAsk(word, a.modes[a.asked++ % a.modes.length], a.queue, a.pool, rng)
}

// ───────────── Khám phá ─────────────

const MOB_NAMES = ['Nhớt Lơ Đãng', 'Dơi Hay Quên', 'Ma Ấp Úng', 'Nấm Ngơ Ngác']

function touch(a: Adventure, spot: Spot, rng: Rng) {
  a.path = []
  const remove = () => (a.world.spots = a.world.spots.filter((s) => s !== spot))
  if (spot.kind === 'spring') {
    a.hero.hp = a.hero.maxHp
    remove()
    a.events.push({ type: 'spring' })
  } else if (spot.kind === 'shop') a.events.push({ type: 'shop' })
  else if (spot.kind === 'chest') {
    remove()
    if (rng() < 0.65) {
      const item = shuffle(Object.keys(ITEMS) as Item[], rng)[0]
      a.hero.items[item]++
      a.events.push({ type: 'loot', item })
    } else {
      const coins = 25 + a.land * 5
      a.hero.coins += coins
      a.events.push({ type: 'loot', coins })
    }
  } else if (spot.kind === 'boss' && a.seals < sealsNeeded(a.land)) a.events.push({ type: 'sealed' })
  else {
    const boss = spot.kind === 'boss'
    // Quái dai dần theo vùng; trùm luôn dai hơn hẳn quái thường
    const hp = (boss ? 10 : 3) + Math.ceil(a.land * (boss ? 3 : 1.3))
    a.events.push({ type: 'fight' })
    a.fight = { spot, name: boss ? LANDS[biome(a.land)].boss : MOB_NAMES[spot.look], hp, maxHp: hp, ask: ask(a, rng), charge: 0, frozen: false, pause: 0, feedback: null }
  }
}

/** Đi một ô; đụng quái, rương… thì xử lý thay vì đi vào ô đó. */
export function step(a: Adventure, dx: number, dy: number, rng: Rng = Math.random): boolean {
  if (a.fight || a.stepIn > 0) return false
  const x = a.hero.x + dx
  const y = a.hero.y + dy
  if (isWall(a.world, x, y)) return false
  a.stepIn = 0.15
  const spot = a.world.spots.find((s) => s.x === x && s.y === y)
  if (spot) {
    touch(a, spot, rng)
    return false
  }
  a.hero.x = x
  a.hero.y = y
  reveal(a)
  a.events.push({ type: 'step' })
  return true
}

/** Bấm vào một ô: tìm đường ngắn nhất qua những ô đã thấy, tránh đụng vật khác trên đường. */
export function walkTo(a: Adventure, x: number, y: number) {
  if (a.fight || isWall(a.world, x, y) || !isSeen(a.world, x, y)) return
  const busy = new Set(a.world.spots.filter((s) => s.x !== x || s.y !== y).map((s) => at(s.x, s.y)))
  const here = at(a.hero.x, a.hero.y)
  const d = distances(a.world, x, y, (cx, cy) => at(cx, cy) !== here && (busy.has(at(cx, cy)) || !isSeen(a.world, cx, cy)))
  if (d[here] <= 0) return
  a.path = []
  let [cx, cy] = [a.hero.x, a.hero.y]
  while (cx !== x || cy !== y) {
    const [dx, dy] = DIRS.find(([ex, ey]) => inside(cx + ex, cy + ey) && d[at(cx + ex, cy + ey)] === d[at(cx, cy)] - 1)!
    cx += dx
    cy += dy
    a.path.push({ x: cx, y: cy })
  }
}

/** Quái thấy mèo ở gần thì đuổi theo, không thì đi lang thang. */
function moveMobs(a: Adventure, rng: Rng) {
  const { hero, world } = a
  for (const m of world.spots.filter((s) => s.kind === 'mob')) {
    const near = Math.abs(m.x - hero.x) + Math.abs(m.y - hero.y)
    const free = (x: number, y: number) => !isWall(world, x, y) && !world.spots.some((s) => s.x === x && s.y === y)
    const moves = shuffle(DIRS, rng).filter(([dx, dy]) => free(m.x + dx, m.y + dy))
    if (near <= 4) moves.sort((p, q) => Math.abs(m.x + p[0] - hero.x) + Math.abs(m.y + p[1] - hero.y) - Math.abs(m.x + q[0] - hero.x) - Math.abs(m.y + q[1] - hero.y))
    if (near === 1) return touch(a, m, rng)
    if (!moves.length || (near > 4 && rng() < 0.4)) continue
    m.x += moves[0][0]
    m.y += moves[0][1]
  }
}

export function buy(a: Adventure, item: Item): boolean {
  if (a.hero.coins < PRICE) return false
  a.hero.coins -= PRICE
  a.hero.items[item]++
  return true
}

// ───────────── Đánh nhau ─────────────

function resolve(a: Adventure, picked: number | null) {
  const f = a.fight!
  const ok = picked === f.ask.answer
  if (ok) {
    a.combo++
    // Đánh nhanh hoặc đúng liên tiếp thì thêm sát thương
    const damage = a.hero.attack + (f.charge < 0.35 && !f.frozen ? 1 : 0) + (a.combo >= 3 ? 1 : 0)
    f.hp = Math.max(0, f.hp - damage)
    f.feedback = { ok, picked, damage }
    f.pause = 0.9
    a.events.push({ type: 'right', damage })
    return
  }
  a.combo = 0
  a.hero.hp--
  a.missed.set(f.ask.word.id, f.ask.word)
  // Gặp lại từ sai sau hai câu
  a.queue = a.queue.filter((w) => w !== f.ask.word)
  a.queue.splice(2, 0, f.ask.word)
  f.feedback = { ok, picked, damage: 1 }
  f.pause = 2.2
  a.events.push({ type: 'wrong' })
}

export function pick(a: Adventure, option: number) {
  const f = a.fight
  if (!f || f.feedback || option < 0 || option >= f.ask.options.length || option === f.ask.removed) return
  resolve(a, option)
}

export function useItem(a: Adventure, item: Item, rng: Rng = Math.random): boolean {
  const { hero, fight: f } = a
  if (!hero.items[item]) return false
  if (item === 'potion') {
    if (hero.hp >= hero.maxHp) return false
    hero.hp = Math.min(hero.maxHp, hero.hp + 3)
  } else {
    if (!f || f.feedback) return false
    if (item === 'hourglass') {
      if (f.frozen) return false
      f.frozen = true
    } else {
      if (f.ask.removed !== null) return false
      f.ask.removed = shuffle(f.ask.options.map((_, i) => i).filter((i) => i !== f.ask.answer), rng)[0]
    }
  }
  hero.items[item]--
  return true
}

/** Bỏ chạy: quái lùi ra xa để không bám theo ngay. */
export function flee(a: Adventure, rng: Rng = Math.random) {
  const f = a.fight
  if (!f || f.feedback) return
  a.fight = null
  a.mobIn = 2.5
  a.combo = 0
  if (f.spot.kind === 'mob') scatter(a, f.spot, rng)
}

function scatter(a: Adventure, spot: Spot, rng: Rng) {
  const d = distances(a.world, a.hero.x, a.hero.y)
  const cell = shuffle([...d.keys()].filter((i) => d[i] >= 6 && !a.world.spots.some((s) => at(s.x, s.y) === i)), rng)[0]
  if (cell === undefined) return
  spot.x = cell % COLS
  spot.y = Math.floor(cell / COLS)
}

function gainXp(a: Adventure, xp: number) {
  const h = a.hero
  h.xp += xp
  while (h.xp >= xpNeeded(h.level)) {
    h.xp -= xpNeeded(h.level)
    h.level++
    h.maxHp = Math.min(12, h.maxHp + 1)
    if (h.level % 3 === 0) h.attack++
    h.hp = h.maxHp
    a.events.push({ type: 'level' })
  }
}

function win(a: Adventure, rng: Rng) {
  const { spot } = a.fight!
  const boss = spot.kind === 'boss'
  const coins = boss ? 50 : 10 + a.land * 2
  a.fight = null
  a.mobIn = 1.5
  a.hero.coins += coins
  a.world.spots = a.world.spots.filter((s) => s !== spot)
  a.events.push({ type: 'win', coins })
  gainXp(a, boss ? 80 : 20 + a.land * 4)
  if (!boss) {
    a.seals++
    return
  }
  a.land++
  a.seals = 0
  a.world = makeWorld(a.land, rng)
  a.hero.x = 1
  a.hero.y = 1
  a.hero.hp = a.hero.maxHp
  reveal(a)
  a.events.push({ type: 'land' })
}

/** Hết tim: tỉnh lại ở đầu vùng, mất một phần ba xu; bản đồ và quái đã hạ vẫn giữ nguyên. */
function faint(a: Adventure, rng: Rng) {
  const { spot } = a.fight!
  a.fight = null
  a.hero.hp = a.hero.maxHp
  a.hero.coins -= Math.floor(a.hero.coins / 3)
  a.hero.x = 1
  a.hero.y = 1
  a.mobIn = 2.5
  for (const m of a.world.spots) if (m.kind === 'mob' && (m === spot || m.x + m.y <= 6)) scatter(a, m, rng)
  a.events.push({ type: 'faint' })
}

export function update(a: Adventure, dt: number, rng: Rng = Math.random) {
  a.stepIn = Math.max(0, a.stepIn - dt)
  const f = a.fight
  if (!f) {
    if (a.path.length && a.stepIn <= 0) {
      const next = a.path.shift()!
      if (!step(a, next.x - a.hero.x, next.y - a.hero.y, rng)) a.path = []
      if (a.fight) return
    }
    a.mobIn -= dt
    if (a.mobIn <= 0) {
      a.mobIn = 0.75
      moveMobs(a, rng)
    }
    return
  }
  if (f.pause > 0) {
    f.pause -= dt
    if (f.pause > 0) return
    if (f.hp <= 0) return win(a, rng)
    if (a.hero.hp <= 0) return faint(a, rng)
    f.feedback = null
    f.frozen = false
    f.charge = 0
    f.ask = ask(a, rng)
    return
  }
  if (f.frozen) return
  f.charge += (dt * a.speed) / (f.spot.kind === 'boss' ? 7.5 : 9)
  if (f.charge >= 1) {
    f.charge = 1
    resolve(a, null)
  }
}
