'use client'

import { useSyncExternalStore } from 'react'
import { onSoundChange, pluckNote, setSound, soundOn } from '../lib/sound'

export default function SoundToggle() {
  const on = useSyncExternalStore(onSoundChange, soundOn, () => false)
  return (
    <button
      className="sound"
      aria-pressed={on}
      onClick={() => {
        setSound(!on)
        if (!on) [2, 12, 18, 25].forEach((i) => pluckNote(i, 34, 0.5))
      }}
    >
      <span className="bars" aria-hidden="true"><i /><i /><i /><i /></span>
      {on ? 'Sound on' : 'Turn sound on'}
    </button>
  )
}
