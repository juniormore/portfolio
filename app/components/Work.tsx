'use client'

import { useState } from 'react'
import { PROJECTS } from '../lib/content'
import { play } from '../lib/sound'

const CHORD = [49, 56, 60, 63, 65, 72]

export default function Work() {
  const [open, setOpen] = useState(0)
  return (
    <ul className="projects">
      {PROJECTS.map((p, i) => (
        <li key={p.title} data-open={open === i}>
          <h3>
            <button
              aria-expanded={open === i}
              aria-controls={`project-${i}`}
              onClick={() => { setOpen(open === i ? -1 : i); play(CHORD[i % CHORD.length], 0.4, 2) }}
            >
              <span>{p.title}</span>
              <small>{p.line}</small>
            </button>
          </h3>
          <div className="fold" id={`project-${i}`} inert={open !== i}>
            <div>
              <p>{p.detail}</p>
              <p className="built">{p.built}</p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  )
}
