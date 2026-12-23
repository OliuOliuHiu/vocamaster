/** Vẽ một khung hình của game "Mèo đấu Quái Quên" lên canvas. Chỉ đọc trạng thái, không đổi luật chơi. */
import { BOSS_X, LANES, type GameState } from './boss'

const INK = '#1c1917'
const PAPER = '#fdf8ec'
const SUN = '#ffd23f'
const JADE = '#2fbf8f'
const SEAL = '#e5482d'
const SKIES = [
  { top: '#8fc4ff', bottom: '#dff0ff', cloud: '#ffffff', hill: '#7cc9a3' },
  { top: '#f58a5b', bottom: '#ffdf9e', cloud: '#fff0d6', hill: '#a8577e' },
  { top: '#1b1f52', bottom: '#4a4aa8', cloud: '#6f70cf', hill: '#121538' },
]
const BOSS_COLORS = ['#8f6ff0', '#e5482d', '#2f9e8f']
export const BOSS_NAMES = ['Bạch tuộc Đãng Trí', 'Quỷ Sừng Nhầm Lẫn', 'Vua Quên']

export interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  color: string
}

/** Phần chỉ để nhìn: vị trí mèo đang lướt giữa hai làn, rung màn hình, mảnh vỡ. */
export interface View {
  time: number
  catY: number
  shake: number
  bossHurt: number
  particles: Particle[]
  calm: boolean
}

export const newView = (calm: boolean): View => ({ time: 0, catY: 0.5, shake: 0, bossHurt: 0, particles: [], calm })

export const playerX = (w: number) => (w < 500 ? 46 : 100)
export const toX = (x: number, w: number) => playerX(w) + x * (w - playerX(w))
export const laneY = (lane: number, h: number) => ((lane + 0.5) / LANES) * h

export function burst(v: View, x: number, y: number, color: string, n = 14) {
  if (v.calm) return
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2
    const p = 60 + Math.random() * 180
    v.particles.push({ x, y, vx: Math.cos(a) * p, vy: Math.sin(a) * p, life: 0.6, color })
  }
}

export function stepView(v: View, s: GameState, dt: number) {
  v.time += dt
  v.catY += ((s.lane + 0.5) / LANES - v.catY) * Math.min(1, dt * 16)
  v.shake = Math.max(0, v.shake - dt)
  v.bossHurt = Math.max(0, v.bossHurt - dt)
  for (const p of v.particles) {
    p.x += p.vx * dt
    p.y += p.vy * dt
    p.vy += 300 * dt
    p.life -= dt
  }
  v.particles = v.particles.filter((p) => p.life > 0)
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

/** Chia chữ thành tối đa 2 dòng vừa bề ngang; chưa vừa thì giảm cỡ chữ. */
function fitText(c: Ctx, text: string, width: number, zh: boolean): { lines: string[]; size: number } {
  const font = (size: number) => {
    c.font = `700 ${size}px ${zh ? "'Noto Sans SC', 'PingFang SC', sans-serif" : "'Be Vietnam Pro', system-ui, sans-serif"}`
  }
  const words = text.split(' ')
  for (let size = zh ? 28 : 18; size > 10; size--) {
    font(size)
    if (c.measureText(text).width <= width) return { lines: [text], size }
    if (size > 15) continue
    for (let i = words.length - 1; i > 0; i--) {
      const lines = [words.slice(0, i).join(' '), words.slice(i).join(' ')]
      if (lines.every((l) => c.measureText(l).width <= width)) return { lines, size }
    }
  }
  let cut = text
  while (cut.length > 1 && c.measureText(`${cut}…`).width > width) cut = cut.slice(0, -1)
  return { lines: [`${cut}…`], size: 11 }
}

function plate(c: Ctx, text: string, x: number, y: number, w: number, h: number, fill: string, color: string) {
  const zh = /\p{Script=Han}/u.test(text)
  c.fillStyle = INK
  c.beginPath()
  c.roundRect(x, y - h / 2 + 4, w, h, 14)
  c.fill()
  blob(c, fill, () => c.roundRect(x, y - h / 2, w, h, 14))
  const { lines, size } = fitText(c, text, w - 16, zh)
  c.fillStyle = color
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  lines.forEach((l, i) => c.fillText(l, x + w / 2, y + (i - (lines.length - 1) / 2) * size * 1.2 + 1))
}

function drawSky(c: Ctx, s: GameState, v: View, w: number, h: number) {
  const sky = SKIES[s.stage]
  const g = c.createLinearGradient(0, 0, 0, h)
  g.addColorStop(0, sky.top)
  g.addColorStop(1, sky.bottom)
  c.fillStyle = g
  c.fillRect(-10, -10, w + 20, h + 20)
  const drift = v.calm ? 0 : v.time
  if (s.stage === 2) {
    c.fillStyle = PAPER
    for (let i = 0; i < 40; i++) {
      const x = (((i * 137 - drift * (6 + (i % 3) * 5)) % w) + w) % w
      c.fillRect(x, (i * 71) % h, 1 + (i % 3), 1 + (i % 3))
    }
  }
  c.fillStyle = sky.cloud
  c.globalAlpha = 0.7
  for (let i = 0; i < 5; i++) {
    const span = w + 160
    const x = (((i * 230 - drift * (18 + i * 6)) % span) + span) % span - 80
    const y = 30 + ((i * 97) % (h * 0.75))
    c.beginPath()
    c.roundRect(x, y, 70, 16, 8)
    c.roundRect(x + 14, y - 11, 36, 20, 10)
    c.fill()
  }
  c.globalAlpha = 1
  c.fillStyle = sky.hill
  c.beginPath()
  c.moveTo(-10, h + 10)
  for (let x = -10; x <= w + 10; x += 10) c.lineTo(x, h - 16 - Math.sin((x + drift * 45) / 55) * 8 - Math.sin((x + drift * 45) / 23) * 4)
  c.lineTo(w + 10, h + 10)
  c.fill()
  // Vạch ngăn làn
  c.strokeStyle = s.stage === 2 ? 'rgb(255 255 255 / 0.18)' : 'rgb(28 25 23 / 0.16)'
  c.lineWidth = 2
  c.setLineDash([8, 12])
  for (let l = 1; l < LANES; l++) {
    c.beginPath()
    c.moveTo(0, (h * l) / LANES)
    c.lineTo(w, (h * l) / LANES)
    c.stroke()
  }
  c.setLineDash([])
}

function drawBoss(c: Ctx, s: GameState, v: View, w: number, h: number) {
  const small = w < 500
  const r = small ? 44 : 66
  const t = v.calm ? 0 : v.time
  const x = Math.min(toX(BOSS_X, w), w - r - 6) + (v.bossHurt > 0 && !v.calm ? Math.sin(v.time * 60) * 6 : 0)
  const y = h / 2 + Math.sin(t * 1.4) * h * 0.1
  const color = v.bossHurt > 0 ? '#ffffff' : BOSS_COLORS[s.stage]
  c.save()
  c.translate(x, y)
  if (s.stage === 0) {
    for (let i = -2; i <= 2; i++) {
      const sway = Math.sin(t * 3 + i) * 7
      blob(c, color, () => c.roundRect(i * r * 0.36 - r * 0.15 + sway * 0.4, r * 0.35, r * 0.3, r * 0.95 + sway, r * 0.15))
    }
  } else if (s.stage === 1) {
    for (const d of [-1, 1]) {
      blob(c, PAPER, () => {
        c.moveTo(d * r * 0.4, -r * 0.7)
        c.quadraticCurveTo(d * r * 1.1, -r * 0.9, d * r * 0.95, -r * 1.55)
        c.quadraticCurveTo(d * r * 0.6, -r * 1.1, d * r * 0.05, -r * 0.9)
        c.closePath()
      })
    }
  } else {
    blob(c, color, () => {
      for (let i = 0; i < 28; i++) {
        const a = (i / 28) * Math.PI * 2 + t * 0.4
        const q = i % 2 ? r * 0.95 : r * 1.25
        c.lineTo(Math.cos(a) * q, Math.sin(a) * q)
      }
      c.closePath()
    })
  }
  blob(c, color, () => c.ellipse(0, 0, r, r * 0.92, 0, 0, Math.PI * 2), 3)
  if (s.stage === 2) {
    blob(c, SUN, () => {
      const k = r * 0.6
      c.moveTo(-k, -r * 0.72)
      for (const [px, py] of [[-k, -1.35], [-k / 2, -1], [0, -1.5], [k / 2, -1], [k, -1.35], [k, -0.72]]) c.lineTo(px, r * py)
      c.closePath()
    })
  }
  // Mắt dõi theo làn của mèo
  const look = (v.catY - 0.5) * r * 0.3
  for (const d of [-1, 1]) {
    blob(c, '#ffffff', () => c.arc(d * r * 0.36 - r * 0.1, -r * 0.15, r * 0.25, 0, Math.PI * 2))
    c.fillStyle = INK
    c.beginPath()
    c.arc(d * r * 0.36 - r * 0.18, -r * 0.15 + look, r * 0.11, 0, Math.PI * 2)
    c.fill()
    c.lineWidth = 5
    c.beginPath()
    c.moveTo(d * r * 0.62 - r * 0.1, -r * 0.55)
    c.lineTo(d * r * 0.12 - r * 0.1, -r * 0.38)
    c.stroke()
  }
  const open = s.boss?.aim !== null ? r * 0.28 : r * 0.12
  blob(c, INK, () => c.ellipse(-r * 0.1, r * 0.4, r * 0.3, open, 0, 0, Math.PI * 2))
  c.restore()
}

export function drawScene(c: Ctx, s: GameState, v: View, w: number, h: number, cat: HTMLImageElement) {
  c.save()
  if (v.shake > 0 && !v.calm) c.translate(Math.sin(v.time * 70) * v.shake * 16, Math.cos(v.time * 55) * v.shake * 10)
  drawSky(c, s, v, w, h)

  const { boss } = s
  if (boss) {
    if (boss.aim !== null) {
      c.fillStyle = 'rgb(229 72 45 / 0.28)'
      c.fillRect(0, (h * boss.aim) / LANES, w, h / LANES)
    }
    drawBoss(c, s, v, w, h)
  }

  const q = s.question
  if (q) {
    const plateW = Math.min(170, w * 0.33)
    const plateH = Math.min(66, h / LANES - 34)
    const x = toX(s.targetX, w)
    if (s.phase === 'run') {
      // Tường đá có ba cửa, mỗi cửa một bảng chữ
      for (let l = 0; l <= LANES; l++) {
        const y = (h * l) / LANES
        blob(c, '#8b7f76', () => c.roundRect(x + 8, y - 11, plateW - 16, 22, 6))
      }
    }
    q.options.forEach((text, i) => {
      const fb = s.feedback
      const isAnswer = fb && i === q.answer
      const isWrong = fb && !fb.ok && i === fb.picked
      if (fb && !isAnswer && !isWrong) c.globalAlpha = 0.35
      plate(c, text, x, laneY(i, h), plateW, plateH, isAnswer ? JADE : isWrong ? SEAL : PAPER, isAnswer || isWrong ? '#ffffff' : INK)
      c.globalAlpha = 1
    })
  }

  for (const t of s.things) {
    const x = toX(t.x, w)
    const y = laneY(t.lane, h)
    if (t.kind === 'bullet') {
      c.fillStyle = 'rgb(229 72 45 / 0.35)'
      c.beginPath()
      c.ellipse(x + 16, y, 26, 9, 0, 0, Math.PI * 2)
      c.fill()
      blob(c, SEAL, () => c.arc(x, y, 12, 0, Math.PI * 2))
    } else if (t.kind === 'rock') {
      blob(c, '#b39b84', () => {
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2 + (v.calm ? 0 : v.time)
          const r = i % 2 ? 22 : 28
          c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r)
        }
        c.closePath()
      })
    } else {
      blob(c, '#4b4b57', () => {
        for (let i = 0; i < 20; i++) {
          const a = (i / 20) * Math.PI * 2
          const r = i % 2 ? 17 : 31
          c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r)
        }
        c.closePath()
      })
      c.fillStyle = SEAL
      c.beginPath()
      c.arc(x, y, 7, 0, Math.PI * 2)
      c.fill()
    }
  }

  for (const shot of s.shots) blob(c, SUN, () => c.roundRect(toX(shot.x, w), laneY(shot.lane, h) - 5, 24, 10, 5), 2)

  // Nhấp nháy khi vừa trúng đòn
  const blink = s.invulnerable > 0 && s.freeze <= 0 && Math.floor(v.time * 10) % 2 === 0
  if (cat.complete && cat.naturalWidth && !(blink && !v.calm)) {
    const cw = w < 500 ? 76 : 112
    const ch = (cw * cat.naturalHeight) / cat.naturalWidth
    const bob = v.calm ? 0 : Math.sin(v.time * 4) * 4
    c.imageSmoothingEnabled = false
    c.drawImage(cat, playerX(w) - cw * 0.55, v.catY * h - ch / 2 + bob, cw, ch)
  }

  for (const p of v.particles) {
    c.globalAlpha = Math.min(1, p.life * 2.5)
    c.fillStyle = p.color
    c.fillRect(p.x - 4, p.y - 4, 8, 8)
  }
  c.globalAlpha = 1
  c.restore()
}
