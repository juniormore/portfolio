/** A small, soft piano made with Web Audio. No samples, so nothing to download. */
export class Piano {
  readonly ctx: AudioContext
  private out: GainNode
  private wave: PeriodicWave
  private live = new Set<AudioScheduledSourceNode>()

  constructor() {
    this.ctx = new AudioContext()
    const { ctx } = this
    this.out = ctx.createGain()
    this.out.gain.value = 0.55
    const limiter = ctx.createDynamicsCompressor()
    limiter.threshold.value = -14

    // A synthetic room: decaying noise used as a reverb impulse
    const room = ctx.createConvolver()
    const length = Math.floor(ctx.sampleRate * 2.2)
    const impulse = ctx.createBuffer(2, length, ctx.sampleRate)
    for (let c = 0; c < 2; c++) {
      const data = impulse.getChannelData(c)
      for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 3.2
    }
    room.buffer = impulse
    const wet = ctx.createGain()
    wet.gain.value = 0.16
    this.out.connect(limiter)
    this.out.connect(room).connect(wet).connect(limiter)
    limiter.connect(ctx.destination)

    const partials = [0, 1, 0.42, 0.2, 0.12, 0.05, 0.04, 0.02, 0.015]
    this.wave = ctx.createPeriodicWave(new Float32Array(partials.length), new Float32Array(partials))
  }

  /** Start a note `at` seconds from now. */
  note(midi: number, at = 0, hold = 1.6, level = 0.5) {
    const { ctx } = this
    const start = ctx.currentTime + 0.03 + at
    const freq = 440 * 2 ** ((midi - 69) / 12)
    const ring = hold + Math.max(0.5, (90 - midi) / 28)

    const env = ctx.createGain()
    env.gain.setValueAtTime(0, start)
    env.gain.linearRampToValueAtTime(level * 0.34, start + 0.006)
    env.gain.exponentialRampToValueAtTime(level * 0.12, start + hold * 0.6)
    env.gain.exponentialRampToValueAtTime(0.0001, start + ring)

    // The hammer: bright for an instant, then felt
    const tone = ctx.createBiquadFilter()
    tone.type = 'lowpass'
    tone.frequency.setValueAtTime(Math.min(9000, freq * (4 + level * 5)), start)
    tone.frequency.exponentialRampToValueAtTime(Math.max(320, freq * 1.8), start + 0.7)
    tone.connect(env).connect(this.out)

    for (const cents of [-2.5, 2.5]) {
      const osc = ctx.createOscillator()
      osc.setPeriodicWave(this.wave)
      osc.frequency.value = freq
      osc.detune.value = cents
      osc.connect(tone)
      osc.start(start)
      osc.stop(start + ring + 0.05)
      this.live.add(osc)
      osc.onended = () => this.live.delete(osc)
    }
  }

  stop() {
    this.live.forEach((node) => { try { node.stop() } catch { /* already stopped */ } })
    this.live.clear()
  }
}
