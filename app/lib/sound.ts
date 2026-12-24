import { Piano } from './piano'

let piano: Piano | null = null
let on = false
const listeners = new Set<() => void>()

/** Must be called from a click: browsers only allow sound after one. */
export function setSound(next: boolean) {
  on = next
  if (on) {
    piano ??= new Piano()
    void piano.ctx.resume()
  } else piano?.stop()
  listeners.forEach((run) => run())
}

export const soundOn = () => on
export function onSoundChange(run: () => void) {
  listeners.add(run)
  return () => { listeners.delete(run) }
}

export function play(midi: number, level = 0.35, hold = 1.4, at = 0) {
  if (on) piano?.note(midi, at, hold, level)
}
export const hush = () => piano?.stop()

// D flat Lydian, spread out: any handful of these sounds good together
const SCALE = [0, 7, 11, 14, 16, 18, 21, 23]
export function pluckNote(index: number, count: number, strength: number) {
  const step = Math.floor((index / count) * SCALE.length * 1.9)
  play(37 + SCALE[step % SCALE.length] + 12 * Math.floor(step / SCALE.length), 0.14 + strength * 0.24)
}
