/**
 * The strings. One set of lines, drawn from the inside of a grand piano, that
 * rearranges itself as the page moves on. Every string can be plucked.
 */
type Point = [number, number]

interface StringState { modes: number[]; age: number; energy: number; bass: boolean; pts: Float32Array }
interface Spark { i: number; at: number; dir: number; life: number }

const STEPS = 36
const mix = (a: number, b: number, k: number) => a + (b - a) * k
const ease = (k: number) => k * k * (3 - 2 * k)

export const SCENES = 5

export class Field {
  strings: StringState[] = []
  onPluck: (index: number, count: number, strength: number) => void = () => {}
  /** 0 to SCENES - 1, fractional while moving between scenes */
  scene = 0
  private w = 0
  private h = 0
  private sparks: Spark[] = []
  private pointer: Point | null = null

  constructor(private g: CanvasRenderingContext2D) {}

  resize(w: number, h: number, ratio: number) {
    this.w = w
    this.h = h
    this.g.canvas.width = w * ratio
    this.g.canvas.height = h * ratio
    this.g.setTransform(ratio, 0, 0, ratio, 0, 0)
    const count = w < 700 ? 20 : 34
    if (this.strings.length !== count) {
      this.strings = Array.from({ length: count }, (_, i) => ({
        modes: [0, 0, 0, 0], age: 0, energy: 0, bass: i < count * 0.26, pts: new Float32Array((STEPS + 1) * 2),
      }))
    }
  }

  /** Where string `i` rests at `t` along its length, in one arrangement. */
  private rest(scene: number, i: number, t: number, time: number): Point {
    const { w, h } = this
    const n = this.strings.length
    const basses = Math.ceil(n * 0.26)
    const narrow = w < 700
    switch (scene) {
      case 0: { // Under the lid: treble strings fan down, wound basses cross over them
        if (i < basses) {
          const u = i / (basses - 1)
          return [mix(w * mix(narrow ? 0.02 : 0.3, narrow ? 0.4 : 0.5, u), w * mix(0.86, 1.12, u), t), mix(-h * 0.06, h * mix(1.06, 0.86, u), t)]
        }
        const u = (i - basses) / (n - basses - 1)
        const top = w * mix(narrow ? 0.1 : 0.34, 1.05, u)
        const foot = w * mix(narrow ? -0.35 : 0.1, 1.02, u ** 0.86)
        return [mix(top, foot, t), mix(-h * 0.06, h * mix(1.08, 0.34, u ** 1.7), t)]
      }
      case 1: { // Staves
        const stave = Math.floor(i / 5)
        const staves = Math.ceil(n / 5)
        const y = h * ((stave + 0.5) / staves) + ((i % 5) - 2) * Math.min(13, h * 0.016)
        return [mix(-w * 0.03, w * 1.03, t), y + Math.sin(t * 5 + stave * 1.3 + time * 0.25) * 9]
      }
      case 2: { // Lifted out of the way, a bright horizon above the roll
        const u = i / (n - 1)
        return [mix(-w * 0.03, w * 1.03, t), h * mix(0.02, 0.17, u ** 2) + Math.sin(t * Math.PI) * h * 0.05 * u]
      }
      case 3: { // Rings: a bar bent round until it repeats
        const u = i / (n - 1)
        const a = t * Math.PI * 2 - Math.PI / 2 + u * 0.9 + time * 0.03 * (i % 2 ? 1 : -1)
        const r = Math.min(w, h) * mix(0.1, narrow ? 0.62 : 0.68, u)
        const wobble = 1 + 0.045 * Math.sin(a * (3 + (i % 5)) + time * 0.35)
        return [w * (narrow ? 0.75 : 0.72) + Math.cos(a) * r * wobble, h * 0.5 + Math.sin(a) * r * wobble]
      }
      default: { // One string
        const u = i / (n - 1) - 0.5
        const swell = Math.sin(t * Math.PI) ** 2
        return [mix(-w * 0.03, w * 1.03, t), h * 0.52 + u * (4 + h * 0.13 * swell * Math.sin(time * 0.4 + t * 5 + i * 0.7))]
      }
    }
  }

  pluck(i: number, at: number, strength: number) {
    const s = this.strings[i]
    if (!s) return
    s.modes = s.modes.map((old, k) => old * Math.exp(-s.age * (1.1 + k * 0.7)) * 0.35 + (strength * Math.sin((k + 1) * Math.PI * at)) / (k + 1))
    s.age = 0
    s.energy = Math.min(1, s.energy + strength)
    this.sparks.push({ i, at, dir: 1, life: 1 }, { i, at, dir: -1, life: 1 })
    if (this.sparks.length > 60) this.sparks.splice(0, this.sparks.length - 60)
  }

  /** Pluck every string the pointer has crossed since the last move. */
  move(x: number, y: number) {
    const from = this.pointer
    this.pointer = [x, y]
    if (!from) return
    const dx = x - from[0]
    const dy = y - from[1]
    const speed = Math.hypot(dx, dy)
    if (speed < 1 || speed > 500) return
    this.strings.forEach((s, i) => {
      if (s.age < 0.09) return
      for (let j = 0; j < STEPS; j += 2) {
        const ax = s.pts[j * 2], ay = s.pts[j * 2 + 1]
        const ex = s.pts[j * 2 + 4] - ax, ey = s.pts[j * 2 + 5] - ay
        const cross = dx * ey - dy * ex
        if (Math.abs(cross) < 1e-6) continue
        const p = ((ax - from[0]) * ey - (ay - from[1]) * ex) / cross
        const q = ((ax - from[0]) * dy - (ay - from[1]) * dx) / cross
        if (p >= 0 && p <= 1 && q >= 0 && q <= 1) {
          const strength = Math.min(1, 0.3 + speed / 70)
          this.pluck(i, (j + q * 2) / STEPS, strength)
          this.onPluck(i, this.strings.length, strength)
          return
        }
      }
    })
  }

  leave() { this.pointer = null }

  /** Vibration near a horizontal position, used to widen the letters of the name. */
  energyAt(x: number, y: number): number {
    let total = 0
    for (const s of this.strings) {
      if (s.energy < 0.02) continue
      const j = Math.max(0, Math.min(STEPS, Math.round((y / this.h) * STEPS)))
      const d = Math.abs(s.pts[j * 2] - x) / this.w
      total += s.energy * Math.exp(-d * d * 260)
    }
    return Math.min(1, total)
  }

  draw(time: number, dt: number, still: boolean) {
    const { g, w, h } = this
    g.clearRect(0, 0, w, h)
    g.globalCompositeOperation = 'lighter'
    g.lineCap = 'round'
    const base = Math.min(SCENES - 2, Math.floor(this.scene))
    const raw = this.scene - base
    const clock = still ? 0 : time
    const quiet = [1, 0.34, 0.42, 0.55, 0.32]
    const level = mix(quiet[base], quiet[base + 1], ease(raw))

    this.strings.forEach((s, i) => {
      s.age += dt
      s.energy *= Math.exp(-dt * 1.5)
      // Strings leave one after another rather than all at once
      const k = ease(Math.max(0, Math.min(1, raw * 1.5 - (i / this.strings.length) * 0.5)))
      const { pts } = s
      for (let j = 0; j <= STEPS; j++) {
        const t = j / STEPS
        const a = this.rest(base, i, t, clock)
        const b = k > 0 ? this.rest(base + 1, i, t, clock) : a
        pts[j * 2] = mix(a[0], b[0], k)
        pts[j * 2 + 1] = mix(a[1], b[1], k)
      }
      if (!still && s.energy > 0.004) {
        const nx = -(pts[STEPS * 2 + 1] - pts[1])
        const ny = pts[STEPS * 2] - pts[0]
        const len = Math.hypot(nx, ny) || 1
        const swing = s.bass ? 17 : 10
        for (let j = 1; j < STEPS; j++) {
          let d = 0
          for (let m = 0; m < 4; m++) d += s.modes[m] * Math.sin((m + 1) * Math.PI * (j / STEPS)) * Math.cos(s.age * (m + 1) * (s.bass ? 21 : 31)) * Math.exp(-s.age * (1.1 + m * 0.7))
          pts[j * 2] += (len > 60 ? nx / len : 1) * d * swing
          pts[j * 2 + 1] += (len > 60 ? ny / len : 0) * d * swing
        }
      }

      const path = new Path2D()
      path.moveTo(pts[0], pts[1])
      for (let j = 1; j < STEPS; j++) path.quadraticCurveTo(pts[j * 2], pts[j * 2 + 1], (pts[j * 2] + pts[j * 2 + 2]) / 2, (pts[j * 2 + 1] + pts[j * 2 + 3]) / 2)
      path.lineTo(pts[STEPS * 2], pts[STEPS * 2 + 1])

      const colour = s.bass ? '226, 128, 84' : i % 3 ? '232, 190, 132' : '243, 164, 152'
      const e = s.energy
      if (e > 0.02) {
        g.strokeStyle = `rgba(${colour}, ${0.1 * e * level})`
        g.lineWidth = (s.bass ? 22 : 15) * (0.4 + e)
        g.stroke(path)
      }
      g.strokeStyle = `rgba(${colour}, ${Math.min(1, ((s.bass ? 0.62 : 0.4) + e * 0.6) * level)})`
      g.lineWidth = s.bass ? 2.6 : 1 + (i / this.strings.length) * 0.3 + e * 0.8
      g.stroke(path)
    })

    this.sparks = this.sparks.filter((p) => {
      p.at += p.dir * dt * 0.95
      p.life -= dt * 1.25
      const s = this.strings[p.i]
      if (!s || p.life <= 0 || p.at < 0 || p.at > 1) return false
      const j = Math.min(STEPS - 1, Math.floor(p.at * STEPS))
      const f = p.at * STEPS - j
      const x = mix(s.pts[j * 2], s.pts[j * 2 + 2], f)
      const y = mix(s.pts[j * 2 + 1], s.pts[j * 2 + 3], f)
      const r = 20 * p.life + 5
      const glow = g.createRadialGradient(x, y, 0, x, y, r)
      glow.addColorStop(0, `rgba(255, 226, 190, ${0.85 * p.life * level})`)
      glow.addColorStop(0.18, `rgba(246, 170, 130, ${0.35 * p.life * level})`)
      glow.addColorStop(1, 'rgba(226, 100, 84, 0)')
      g.fillStyle = glow
      g.fillRect(x - r, y - r, r * 2, r * 2)
      return true
    })
    g.globalCompositeOperation = 'source-over'
  }
}
