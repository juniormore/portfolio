'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { NOTES, ROLL_END, ROLL_START, type Note, type Track } from '../lib/content'
import { hush, play, setSound } from '../lib/sound'

const SECONDS = 15
const TRACKS: Track[] = ['Work', 'Learning', 'Community']
const YEARS = [2021, 2022, 2023, 2024, 2025, 2026]

const start = (n: Note) => n.from[0] + (n.from[1] - 1) / 12
const end = (n: Note) => n.to[0] + n.to[1] / 12
const place = (year: number) => ((year - ROLL_START) / (ROLL_END - ROLL_START)) * 100
const rows = (track: Track) => Math.max(...NOTES.filter((n) => n.track === track).map((n) => n.row)) + 1
/** The spoken name keeps the words shown on the note, so voice control can find it. */
const label = (n: Note) =>
  `${n.title.startsWith(n.short) ? '' : `${n.short}: `}${n.title}, ${n.place}, ${n.when}`
const IN_ORDER = [...NOTES].sort((a, b) => start(a) - start(b))

/** A career as a piano roll: position is when, length is how long. */
export default function Roll() {
  const [chosen, setChosen] = useState('lead')
  const [head, setHead] = useState<number | null>(null)
  const frame = useRef(0)
  const scroller = useRef<HTMLDivElement>(null)
  const note = NOTES.find((n) => n.id === chosen) ?? NOTES[0]

  const stop = useCallback(() => {
    cancelAnimationFrame(frame.current)
    hush()
    setHead(null)
  }, [])

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  function perform() {
    if (head !== null) return stop()
    setSound(true)
    const began = performance.now()
    const span = ROLL_END - ROLL_START
    let next = 0
    const step = (now: number) => {
      const year = ROLL_START + ((now - began) / 1000 / SECONDS) * span
      while (next < IN_ORDER.length && start(IN_ORDER[next]) <= year) {
        const n = IN_ORDER[next++]
        const length = ((end(n) - start(n)) / span) * SECONDS
        play(n.pitch, n.track === 'Learning' && length < 1 ? 0.3 : 0.5, Math.max(0.8, Math.min(4, length)))
        setChosen(n.id)
      }
      const box = scroller.current
      if (box && box.scrollWidth > box.clientWidth) box.scrollLeft = (place(year) / 100) * box.scrollWidth - box.clientWidth * 0.6
      if (year >= ROLL_END) {
        ;[49, 56, 60, 65, 68, 72].forEach((m, i) => play(m, 0.42, 4, i * 0.05))
        setChosen('lead')
        return setHead(null)
      }
      setHead(year)
      frame.current = requestAnimationFrame(step)
    }
    frame.current = requestAnimationFrame(step)
  }

  return (
    <div className="roll">
      <div className="roll-bar">
        <button className="play" onClick={perform}>{head === null ? 'Play it' : 'Stop'}</button>
        <p>Position is when. Length is how long. Choose any note to read it.</p>
      </div>

      <div className="roll-scroll" ref={scroller} tabIndex={0} role="group" aria-label="Career timeline">
        <div className="roll-sheet">
          <div className="years" aria-hidden="true">
            {YEARS.map((y) => <span key={y} style={{ left: `${place(y)}%` }}>{y}</span>)}
          </div>
          {TRACKS.map((track) => (
            <div key={track} className="track" data-track={track} style={{ '--rows': rows(track) } as React.CSSProperties}>
              <span className="track-name">{track}</span>
              {NOTES.filter((n) => n.track === track).map((n) => {
                const playing = head !== null && head >= start(n) && head <= end(n)
                return (
                  <button
                    key={n.id}
                    className="note"
                    data-faint={n.yearOnly}
                    data-tiny={end(n) - start(n) < 0.55}
                    data-late={place(start(n)) > 84}
                    data-playing={playing}
                    aria-pressed={n.id === chosen}
                    aria-label={label(n)}
                    style={{ left: `${place(start(n))}%`, width: `${place(end(n)) - place(start(n))}%`, '--row': n.row } as React.CSSProperties}
                    onClick={() => { setChosen(n.id); play(n.pitch, 0.5, 1.8) }}
                  >
                    <span>{n.short}</span>
                  </button>
                )
              })}
            </div>
          ))}
          {head !== null && <i className="head" style={{ left: `${place(head)}%` }} />}
        </div>
      </div>

      <div className="readout" aria-live={head === null ? 'polite' : 'off'}>
        <h3>{note.title}</h3>
        <p className="where">{note.place}<br />{note.when}</p>
        <p>{note.text}</p>
      </div>

      <details className="as-list">
        <summary>Read it as a list</summary>
        {TRACKS.map((track) => (
          <section key={track}>
            <h3>{track}</h3>
            <ul>
              {NOTES.filter((n) => n.track === track).sort((a, b) => start(b) - start(a)).map((n) => (
                <li key={n.id}><strong>{n.title}</strong><span>{n.place}</span><span>{n.when}</span><p>{n.text}</p></li>
              ))}
            </ul>
          </section>
        ))}
      </details>
    </div>
  )
}
