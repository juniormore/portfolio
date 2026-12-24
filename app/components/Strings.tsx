'use client'

import { useEffect, useRef } from 'react'
import { Field } from '../lib/field'
import { pluckNote } from '../lib/sound'

/** The canvas behind the page, plus the letters of the name that move with it. */
export default function Strings() {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const el = canvas.current
    const g = el?.getContext('2d')
    if (!el || !g) return
    const field = new Field(g)
    field.onPluck = pluckNote
    const still = matchMedia('(prefers-reduced-motion: reduce)')
    const scenes = [...document.querySelectorAll<HTMLElement>('[data-scene]')]
    const letters = [...document.querySelectorAll<HTMLElement>('[data-letter]')]
    const lines = [...new Set(letters.map((l) => l.parentElement))].map((line) => letters.filter((l) => l.parentElement === line))
    const widths = new Map(letters.map((l) => [l, 0]))
    let boxes = new Map<HTMLElement, DOMRect>()
    let frame = 0
    let last = 0
    let nextIdle = 5
    let shown = -1

    const measure = () => {
      field.resize(innerWidth, innerHeight, Math.min(devicePixelRatio, 1.75))
      boxes = new Map(letters.map((l) => [l, l.getBoundingClientRect()]))
    }

    const locate = () => {
      const middle = innerHeight * 0.55
      let scene = 0
      scenes.forEach((s, i) => {
        const { top } = s.getBoundingClientRect()
        // Each scene arrives over the half screen before its section reaches the middle
        if (i > 0) scene += Math.max(0, Math.min(1, (middle - top) / (innerHeight * 0.55) + 0.5))
      })
      field.scene = Math.min(scenes.length - 1, scene)
      const nearest = Math.round(field.scene)
      if (nearest !== shown) {
        shown = nearest
        document.documentElement.dataset.scene = String(nearest)
      }
    }

    const letterWidths = (dt: number) => {
      if (scrollY > innerHeight) return
      for (const line of lines) {
        const goal = line.map((l) => {
          const box = boxes.get(l)
          return box ? field.energyAt(box.x + box.width / 2, box.y + box.height / 2) : 0
        })
        const mean = goal.reduce((a, b) => a + b, 0) / goal.length
        line.forEach((l, i) => {
          const now = (widths.get(l) ?? 0) + (goal[i] - mean - (widths.get(l) ?? 0)) * Math.min(1, dt * 7)
          widths.set(l, now)
          // Share the width out, so the line keeps its length as letters swell
          l.style.setProperty('--swell', now.toFixed(3))
        })
      }
    }

    const tick = (ms: number) => {
      const time = ms / 1000
      const dt = Math.min(0.05, time - last || 0.016)
      last = time
      locate()
      if (time > nextIdle) {
        nextIdle = time + 1.6 + Math.random() * 2.4
        field.pluck(Math.floor(Math.random() * field.strings.length), 0.2 + Math.random() * 0.6, 0.42)
      }
      field.draw(time, dt, false)
      letterWidths(dt)
      frame = requestAnimationFrame(tick)
    }

    const drawStill = () => { locate(); field.draw(0, 0, true) }
    const start = () => {
      cancelAnimationFrame(frame)
      if (still.matches) drawStill()
      else frame = requestAnimationFrame(tick)
    }

    measure()
    start()

    // Opening gesture: one hand drawn across the strings
    const opening = still.matches ? [] : field.strings.map((_, i) => window.setTimeout(() => field.pluck(i, 0.62, 0.85), 350 + i * 48))

    const onMove = (e: PointerEvent) => { if (!still.matches) field.move(e.clientX, e.clientY) }
    const onLeave = () => field.leave()
    const onResize = () => { measure(); if (still.matches) drawStill() }
    const onScroll = () => { if (still.matches) drawStill() }
    const onVisible = () => { if (document.hidden) cancelAnimationFrame(frame); else start() }
    addEventListener('pointermove', onMove, { passive: true })
    addEventListener('pointerup', onLeave)
    addEventListener('pointercancel', onLeave)
    document.documentElement.addEventListener('pointerleave', onLeave)
    addEventListener('resize', onResize)
    addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('visibilitychange', onVisible)
    still.addEventListener('change', start)
    void document.fonts?.ready.then(onResize)

    return () => {
      cancelAnimationFrame(frame)
      opening.forEach(clearTimeout)
      removeEventListener('pointermove', onMove)
      removeEventListener('pointerup', onLeave)
      removeEventListener('pointercancel', onLeave)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      removeEventListener('resize', onResize)
      removeEventListener('scroll', onScroll)
      document.removeEventListener('visibilitychange', onVisible)
      still.removeEventListener('change', start)
    }
  }, [])

  return <canvas ref={canvas} className="strings" aria-hidden="true" />
}
