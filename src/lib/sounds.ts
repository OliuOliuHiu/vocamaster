/** Âm thanh phản hồi nhẹ (tạo bằng Web Audio, không cần file). */
let ctx: AudioContext | null = null

function tone(freqs: number[], duration = 0.12, type: OscillatorType = 'sine', gain = 0.08) {
  try {
    ctx ??= new AudioContext()
    const start = ctx.currentTime
    freqs.forEach((f, i) => {
      const osc = ctx!.createOscillator()
      const g = ctx!.createGain()
      osc.type = type
      osc.frequency.value = f
      const t = start + i * duration
      g.gain.setValueAtTime(0, t)
      g.gain.linearRampToValueAtTime(gain, t + 0.01)
      g.gain.exponentialRampToValueAtTime(0.0001, t + duration)
      osc.connect(g).connect(ctx!.destination)
      osc.start(t)
      osc.stop(t + duration + 0.02)
    })
  } catch {
    // Không có âm thanh cũng không sao
  }
}

export const playCorrect = () => tone([660, 880], 0.1)
export const playWrong = () => tone([300, 220], 0.14, 'triangle', 0.06)
export const playLevelUp = () => tone([523, 659, 784, 1047], 0.09)
export const playShoot = () => tone([880, 520], 0.045, 'square', 0.025)
export const playBoom = () => tone([180, 90], 0.09, 'sawtooth', 0.05)
