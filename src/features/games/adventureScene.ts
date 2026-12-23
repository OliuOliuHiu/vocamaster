/** Vẽ "Mèo phiêu lưu ký" lên canvas: bản đồ nhìn từ trên xuống và màn đánh nhau. Chỉ đọc trạng thái. */
import { COLS, ROWS, biome, isSeen, isWall, sealsNeeded, type Adventure, type Spot } from './adventure'

const INK = '#1c1917'
const PAPER = '#fdf8ec'
const SUN = '#ffd23f'
const SEAL = '#e5482d'
/** ground/alt: nền · wall/top: vật cản · sky: phông màn đánh nhau */
const LOOKS = [
  { ground: '#bfe3a1', alt: '#b2d993', wall: '#2f7d4f', top: '#48a368', fog: '#1d3b2c', sky: ['#a8dcff', '#e3f6d8'] },
  { ground: '#f3d99b', alt: '#ecce8a', wall: '#3f9468', top: '#5cb585', fog: '#4a3418', sky: ['#ffc37a', '#fff0c4'] },
  { ground: '#9dbf9a', alt: '#90b48e', wall: '#5b4a7d', top: '#7d68a8', fog: '#26233a', sky: ['#8aa9a0', '#d3e0b8'] },
  { ground: '#eaf3fb', alt: '#dce9f5', wall: '#6f9cc4', top: '#ffffff', fog: '#1f3550', sky: ['#7fb2e8', '#f2f9ff'] },
  { ground: '#6b4238', alt: '#623b32', wall: '#2c1a1c', top: '#e5682d', fog: '#160b0c', sky: ['#5c1f1f', '#f0763a'] },
  { ground: '#8a86ad', alt: '#7f7ba3', wall: '#3a355e', top: '#5b5490', fog: '#14122a', sky: ['#1b1f52', '#7a5bb5'] },
]
const MOB_COLORS = ['#5cc86b', '#8f6ff0', '#e9ecf5', '#f08a4b']
const BOSS_COLORS = ['#9a6a43', '#d9792b', '#3fa65a', '#cfe6fa', '#e5482d', '#6a3fb0']

export interface AdventureView {
  time: number
  /** Vị trí đang lướt của mèo (id −1) và các vật, để di chuyển mượt */
  pos: Map<number, { x: number; y: number }>
  cam: { x: number; y: number } | null
  shake: number
  /** Đòn đánh đang diễn: 1 → 0 */
  lunge: number
  lungeBy: 'cat' | 'mob'
  floats: { text: string; x: number; y: number; life: number; color: string }[]
  calm: boolean
}

export const newAdventureView = (calm: boolean): AdventureView => ({ time: 0, pos: new Map(), cam: null, shake: 0, lunge: 0, lungeBy: 'cat', floats: [], calm })

export function stepAdventureView(v: AdventureView, a: Adventure, dt: number) {
  v.time += dt
  v.shake = Math.max(0, v.shake - dt)
  v.lunge = Math.max(0, v.lunge - dt * 2.4)
  for (const f of v.floats) f.life -= dt
  v.floats = v.floats.filter((f) => f.life > 0)
  const glide = (id: number, x: number, y: number, rate: number) => {
    const p = v.pos.get(id)
    // Dịch chuyển xa (sang vùng mới, ngất) thì nhảy thẳng tới
    if (!p || Math.abs(p.x - x) + Math.abs(p.y - y) > 3) v.pos.set(id, { x, y })
    else {
      p.x += (x - p.x) * Math.min(1, dt * rate)
      p.y += (y - p.y) * Math.min(1, dt * rate)
    }
  }
  glide(-1, a.hero.x, a.hero.y, 14)
  for (const s of a.world.spots) glide(s.id, s.x, s.y, 7)
}

type Ctx = CanvasRenderingContext2D

function blob(c: Ctx, fill: string, path: () => void, line = 2.5) {
  c.beginPath()
  path()
  c.fillStyle = fill
  c.fill()
  c.lineWidth = line
  c.strokeStyle = INK
  c.stroke()
}

/** Một con quái. look: 0 nhớt, 1 dơi, 2 ma, 3 nấm; trùm có thêm sừng/vương miện theo vùng. */
function creature(c: Ctx, spot: Spot, land: number, x: number, y: number, r: number, time: number, hurt: boolean) {
  const boss = spot.kind === 'boss'
  const kind = boss ? -1 : spot.look
  const color = hurt ? '#ffffff' : boss ? BOSS_COLORS[biome(land)] : MOB_COLORS[spot.look]
  const line = Math.max(1.8, r / 18)
  c.save()
  c.translate(x, y + Math.sin(time * 3 + spot.id) * r * 0.08)
  if (kind === 1) {
    const flap = Math.sin(time * 10) * r * 0.35
    for (const d of [-1, 1])
      blob(c, color, () => {
        c.moveTo(d * r * 0.5, -r * 0.2)
        c.quadraticCurveTo(d * r * 1.3, -r * 0.9 + flap, d * r * 1.7, -r * 0.1 + flap)
        c.quadraticCurveTo(d * r * 1.2, r * 0.05, d * r * 0.5, r * 0.4)
        c.closePath()
      }, line)
  }
  if (kind === 3) blob(c, PAPER, () => c.roundRect(-r * 0.42, 0, r * 0.84, r * 0.95, r * 0.25), line)
  if (boss) {
    for (const d of [-1, 1]) {
      if (land % 2 === 0) blob(c, color, () => c.arc(d * r * 0.68, -r * 0.72, r * 0.32, 0, Math.PI * 2), line)
      else
        blob(c, PAPER, () => {
          c.moveTo(d * r * 0.35, -r * 0.75)
          c.quadraticCurveTo(d * r * 1.05, -r * 0.9, d * r * 0.95, -r * 1.5)
          c.quadraticCurveTo(d * r * 0.55, -r * 1.1, d * r * 0.05, -r * 0.9)
          c.closePath()
        }, line)
    }
  }
  blob(c, color, () => {
    if (kind === 0) {
      c.moveTo(-r, r * 0.75)
      c.bezierCurveTo(-r * 1.1, -r * 0.4, -r * 0.5, -r * 0.95, 0, -r * 0.95)
      c.bezierCurveTo(r * 0.5, -r * 0.95, r * 1.1, -r * 0.4, r, r * 0.75)
      c.closePath()
    } else if (kind === 2) {
      c.arc(0, -r * 0.1, r * 0.85, Math.PI, 0)
      for (let i = 0; i <= 6; i++) c.lineTo(r * 0.85 - (i * r * 1.7) / 6, r * (i % 2 ? 0.6 : 0.95))
      c.closePath()
    } else if (kind === 3) {
      c.moveTo(-r, r * 0.15)
      c.bezierCurveTo(-r, -r * 1.3, r, -r * 1.3, r, r * 0.15)
      c.closePath()
    } else c.ellipse(0, 0, r * (boss ? 1 : 0.8), r * (boss ? 0.95 : 0.8), 0, 0, Math.PI * 2)
  }, line)
  if (boss && biome(land) === 5)
    blob(c, SUN, () => {
      const k = r * 0.55
      c.moveTo(-k, -r * 0.75)
      for (const [px, py] of [[-k, -1.35], [-k / 2, -1.02], [0, -1.5], [k / 2, -1.02], [k, -1.35], [k, -0.75]]) c.lineTo(px, r * py)
      c.closePath()
    }, line)
  const eyeY = kind === 3 ? r * 0.38 : -r * 0.15
  const eye = r * (kind === 3 ? 0.13 : 0.22)
  for (const d of [-1, 1]) {
    blob(c, '#ffffff', () => c.arc(d * r * 0.32, eyeY, eye, 0, Math.PI * 2), line * 0.8)
    c.fillStyle = INK
    c.beginPath()
    c.arc(d * r * 0.32 - eye * 0.3, eyeY, eye * 0.5, 0, Math.PI * 2)
    c.fill()
    if (boss) {
      c.lineWidth = r * 0.08
      c.beginPath()
      c.moveTo(d * r * 0.62, -r * 0.52)
      c.lineTo(d * r * 0.14, -r * 0.36)
      c.stroke()
    }
  }
  if (kind !== 3) blob(c, INK, () => c.ellipse(0, r * 0.35, r * 0.2, r * (boss ? 0.16 : 0.09), 0, 0, Math.PI * 2), 1)
  c.restore()
}

function sprite(c: Ctx, img: HTMLImageElement, x: number, y: number, width: number) {
  if (!img.complete || !img.naturalWidth) return
  const h = (width * img.naturalHeight) / img.naturalWidth
  c.imageSmoothingEnabled = false
  c.drawImage(img, x - width / 2, y - h / 2, width, h)
}

function shadow(c: Ctx, x: number, y: number, r: number) {
  c.fillStyle = 'rgb(28 25 23 / 0.22)'
  c.beginPath()
  c.ellipse(x, y, r, r * 0.35, 0, 0, Math.PI * 2)
  c.fill()
}

function wall(c: Ctx, land: number, x: number, y: number, t: number, seed: number) {
  const look = LOOKS[biome(land)]
  const cx = x + t / 2
  const line = Math.max(1.5, t / 26)
  shadow(c, cx, y + t * 0.9, t * 0.42)
  switch (biome(land)) {
    case 0:
    case 2: // cây tán tròn
      blob(c, '#7a5230', () => c.rect(cx - t * 0.09, y + t * 0.55, t * 0.18, t * 0.35), line)
      blob(c, look.wall, () => c.arc(cx, y + t * 0.4, t * 0.42, 0, Math.PI * 2), line)
      c.fillStyle = look.top
      c.beginPath()
      c.arc(cx - t * 0.1, y + t * 0.3, t * (0.16 + (seed % 3) * 0.03), 0, Math.PI * 2)
      c.fill()
      break
    case 1: // xương rồng hoặc tảng đá
      if (seed % 3) {
        blob(c, '#c99a5b', () => c.ellipse(cx, y + t * 0.6, t * 0.42, t * 0.32, 0, 0, Math.PI * 2), line)
        break
      }
      blob(c, look.wall, () => {
        c.roundRect(cx - t * 0.12, y + t * 0.05, t * 0.24, t * 0.85, t * 0.12)
        c.roundRect(cx - t * 0.4, y + t * 0.3, t * 0.2, t * 0.3, t * 0.1)
        c.roundRect(cx + t * 0.2, y + t * 0.2, t * 0.2, t * 0.3, t * 0.1)
      }, line)
      break
    case 5: // tường gạch
      blob(c, look.wall, () => c.roundRect(x + 1, y + 1, t - 2, t - 2, 4), line)
      blob(c, look.top, () => c.roundRect(x + 1, y + 1, t - 2, t * 0.35, 4), line)
      break
    default: // núi
      blob(c, look.wall, () => {
        c.moveTo(x + t * 0.04, y + t * 0.92)
        c.lineTo(cx + ((seed % 5) - 2) * t * 0.04, y + t * 0.04)
        c.lineTo(x + t * 0.96, y + t * 0.92)
        c.closePath()
      }, line)
      c.fillStyle = look.top
      c.beginPath()
      c.moveTo(cx - t * 0.17, y + t * 0.36)
      c.lineTo(cx + ((seed % 5) - 2) * t * 0.04, y + t * 0.08)
      c.lineTo(cx + t * 0.17, y + t * 0.36)
      c.fill()
  }
}

function object(c: Ctx, s: Spot, x: number, y: number, t: number, time: number) {
  const line = Math.max(1.5, t / 26)
  if (s.kind === 'chest') {
    blob(c, '#b8743a', () => c.roundRect(x - t * 0.32, y - t * 0.05, t * 0.64, t * 0.36, 3), line)
    blob(c, '#d99a4e', () => c.roundRect(x - t * 0.35, y - t * 0.27, t * 0.7, t * 0.26, [t * 0.12, t * 0.12, 0, 0]), line)
    blob(c, SUN, () => c.rect(x - t * 0.07, y - t * 0.1, t * 0.14, t * 0.16), line)
  } else if (s.kind === 'spring') {
    blob(c, '#c9c3b8', () => c.ellipse(x, y + t * 0.1, t * 0.42, t * 0.28, 0, 0, Math.PI * 2), line)
    blob(c, '#6fc7f2', () => c.ellipse(x, y + t * 0.06, t * 0.31, t * 0.18, 0, 0, Math.PI * 2), line)
    const lift = Math.sin(time * 3) * t * 0.05
    c.fillStyle = SEAL
    c.beginPath()
    c.moveTo(x, y - t * 0.02 + lift)
    c.bezierCurveTo(x - t * 0.3, y - t * 0.2 + lift, x - t * 0.13, y - t * 0.42 + lift, x, y - t * 0.26 + lift)
    c.bezierCurveTo(x + t * 0.13, y - t * 0.42 + lift, x + t * 0.3, y - t * 0.2 + lift, x, y - t * 0.02 + lift)
    c.fill()
  } else {
    blob(c, '#d9a066', () => c.rect(x - t * 0.36, y, t * 0.72, t * 0.32), line)
    for (let i = 0; i < 4; i++) blob(c, i % 2 ? PAPER : SEAL, () => c.rect(x - t * 0.42 + i * t * 0.21, y - t * 0.36, t * 0.21, t * 0.26), line)
  }
}

export const tileSize = (w: number, h: number) => Math.max(38, Math.min(66, w / 8.5, h / 7))

/** Đổi chỗ bấm trên canvas thành ô trên bản đồ. */
export function tileAt(v: AdventureView, w: number, h: number, px: number, py: number) {
  const t = tileSize(w, h)
  return v.cam && { x: Math.floor((px + v.cam.x) / t), y: Math.floor((py + v.cam.y) / t) }
}

function drawMap(c: Ctx, a: Adventure, v: AdventureView, w: number, h: number, cat: HTMLImageElement) {
  const t = tileSize(w, h)
  const look = LOOKS[biome(a.land)]
  const me = v.pos.get(-1) ?? a.hero
  const clamp = (p: number, view: number, size: number) => (size <= view ? (size - view) / 2 : Math.max(0, Math.min(size - view, p)))
  const cam = { x: clamp((me.x + 0.5) * t - w / 2, w, COLS * t), y: clamp((me.y + 0.5) * t - h / 2, h, ROWS * t) }
  v.cam = cam
  const time = v.calm ? 0 : v.time
  c.fillStyle = look.fog
  c.fillRect(0, 0, w, h)
  c.save()
  c.translate(-cam.x, -cam.y)
  const x0 = Math.max(0, Math.floor(cam.x / t))
  const y0 = Math.max(0, Math.floor(cam.y / t))
  const x1 = Math.min(COLS - 1, Math.ceil((cam.x + w) / t))
  const y1 = Math.min(ROWS - 1, Math.ceil((cam.y + h) / t))
  for (let y = y0; y <= y1; y++)
    for (let x = x0; x <= x1; x++) {
      if (!isSeen(a.world, x, y)) continue
      c.fillStyle = (x + y) % 2 ? look.alt : look.ground
      c.fillRect(x * t, y * t, t + 1, t + 1)
    }
  for (const p of a.path) {
    c.fillStyle = 'rgb(28 25 23 / 0.35)'
    c.beginPath()
    c.arc((p.x + 0.5) * t, (p.y + 0.5) * t, t * 0.09, 0, Math.PI * 2)
    c.fill()
  }
  // Vẽ từng hàng từ trên xuống để vật ở dưới che vật ở trên
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) if (isWall(a.world, x, y) && isSeen(a.world, x, y)) wall(c, a.land, x * t, y * t, t, x * 7 + y * 13)
    for (const s of a.world.spots) {
      if (s.y !== y || !isSeen(a.world, s.x, s.y)) continue
      const p = v.pos.get(s.id) ?? s
      const cx = (p.x + 0.5) * t
      const cy = (p.y + 0.5) * t
      shadow(c, cx, cy + t * 0.36, t * 0.34)
      if (s.kind === 'mob') creature(c, s, a.land, cx, cy, t * 0.33, time, false)
      else if (s.kind === 'boss') {
        creature(c, s, a.land, cx, cy, t * 0.46, time, false)
        const left = sealsNeeded(a.land) - a.seals
        if (left > 0) {
          // Vòng ấn đang nhốt trùm
          c.strokeStyle = SUN
          c.lineWidth = 3
          c.setLineDash([6, 5])
          c.beginPath()
          c.arc(cx, cy, t * 0.62, time, time + Math.PI * 2)
          c.stroke()
          c.setLineDash([])
        }
      } else object(c, s, cx, cy, t, time)
    }
    if (a.hero.y === y) {
      const cx = (me.x + 0.5) * t
      const cy = (me.y + 0.5) * t
      shadow(c, cx, cy + t * 0.34, t * 0.34)
      sprite(c, cat, cx, cy - (v.calm ? 0 : Math.abs(Math.sin((me.x + me.y) * Math.PI)) * t * 0.14), t * 1.05)
    }
  }
  c.restore()
}

function drawFight(c: Ctx, a: Adventure, v: AdventureView, w: number, h: number, cat: HTMLImageElement, dizzy: HTMLImageElement) {
  const f = a.fight!
  const look = LOOKS[biome(a.land)]
  const time = v.calm ? 0 : v.time
  const g = c.createLinearGradient(0, 0, 0, h)
  g.addColorStop(0, look.sky[0])
  g.addColorStop(1, look.sky[1])
  c.fillStyle = g
  c.fillRect(-12, -12, w + 24, h + 24)
  const floor = h * 0.72
  const t = Math.min(70, h * 0.34)
  for (let i = 0; i * t * 0.9 < w + t; i++) wall(c, a.land, i * t * 0.9 - t * 0.3, floor - t * 0.95, t, i * 5 + 2)
  c.fillStyle = look.ground
  c.fillRect(-12, floor - 4, w + 24, h - floor + 16)
  c.fillStyle = look.alt
  for (let i = 0; i < 9; i++) c.fillRect(((i * 131) % w) - 10, floor + 8 + ((i * 37) % Math.max(10, h - floor - 14)), 34, 5)

  const boss = f.spot.kind === 'boss'
  const r = Math.min(h * (boss ? 0.27 : 0.2), w * 0.15)
  // Cung lao tới rồi lùi về
  const push = Math.sin(Math.min(1, v.lunge) * Math.PI) * w * 0.3
  const catX = w * 0.24 + (v.lungeBy === 'cat' ? push : 0)
  const mobX = w * 0.76 - (v.lungeBy === 'mob' ? push : 0)
  const ok = f.feedback?.ok
  shadow(c, catX, floor + r * 0.35, r * 0.9)
  shadow(c, mobX, floor + r * 0.35, r)
  if (f.hp > 0 || v.lunge > 0) creature(c, f.spot, a.land, mobX, floor - r * 0.6, r * (f.frozen ? 0.98 : 1 + f.charge * 0.08), f.frozen ? 0 : time, ok === true && v.lunge < 0.55)
  if (f.frozen) {
    c.fillStyle = 'rgb(111 199 242 / 0.45)'
    c.beginPath()
    c.roundRect(mobX - r * 1.25, floor - r * 2, r * 2.5, r * 2.5, 12)
    c.fill()
  }
  sprite(c, ok === false ? dizzy : cat, catX, floor - r * 0.45 + Math.sin(time * 4) * 3, Math.min(130, r * 2.2))
  if (ok && v.lunge > 0.15 && v.lunge < 0.75) {
    c.strokeStyle = SUN
    c.lineWidth = 7
    c.lineCap = 'round'
    for (const d of [-0.35, 0, 0.35]) {
      c.beginPath()
      c.arc(mobX - r * 0.8, floor - r * (0.6 + d), r * 1.1, -0.7, 0.5)
      c.stroke()
    }
  }
}

export function drawAdventure(c: Ctx, a: Adventure, v: AdventureView, w: number, h: number, cat: HTMLImageElement, dizzy: HTMLImageElement) {
  c.save()
  if (v.shake > 0 && !v.calm) c.translate(Math.sin(v.time * 70) * v.shake * 18, Math.cos(v.time * 55) * v.shake * 10)
  if (a.fight) drawFight(c, a, v, w, h, cat, dizzy)
  else drawMap(c, a, v, w, h, cat)
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  for (const f of v.floats) {
    c.globalAlpha = Math.min(1, f.life * 2)
    c.font = "800 26px 'Bricolage Grotesque', 'Be Vietnam Pro', sans-serif"
    c.lineWidth = 6
    c.lineJoin = 'round'
    c.strokeStyle = INK
    const y = f.y * h - (1 - f.life) * 34
    c.strokeText(f.text, f.x * w, y)
    c.fillStyle = f.color
    c.fillText(f.text, f.x * w, y)
  }
  c.globalAlpha = 1
  c.restore()
}
