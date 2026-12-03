import type { CSSProperties } from 'react'
import { SWATCHES } from '../../../../data/swatches'
import './confetti.css'

// Reparto fijo pero desordenado: no hace falta azar.
const PIECES = Array.from(
  { length: 70 },
  (_, i) =>
    ({
      left: `${(i * 37) % 100}%`,
      background: SWATCHES[i % SWATCHES.length],
      animationDelay: `${((i * 13) % 20) / 10}s`,
      animationDuration: `${2.6 + ((i * 7) % 15) / 10}s`,
      '--drift': `${((i * 29) % 17) - 8}rem`,
    }) as CSSProperties,
)

export function Confetti() {
  return (
    <div className="confetti" aria-hidden="true">
      {PIECES.map((style, i) => (
        <i key={i} style={style} />
      ))}
    </div>
  )
}
