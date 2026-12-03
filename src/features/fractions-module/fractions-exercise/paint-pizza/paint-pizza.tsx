import { useState } from 'react'
import { Pizza } from '../../pizza/pizza'
import './paint-pizza.css'

/** Una pizza en blanco: se tocan los trozos y se confirma cuántos van pintados. */
export function PaintPizza({
  parts,
  solution,
  locked,
  onSubmit,
}: {
  parts: number
  /** Cuántos trozos pintar para mostrar la solución. */
  solution?: number
  locked: boolean
  onSubmit: (painted: number) => void
}) {
  const [painted, setPainted] = useState<boolean[]>(() => Array(parts).fill(false))
  const shown = solution === undefined ? painted : painted.map((_, i) => i < solution)
  const count = painted.filter(Boolean).length

  return (
    <div className="paint-pizza">
      <Pizza
        painted={shown}
        label="Una pizza para pintar"
        onToggle={locked ? undefined : (index) => setPainted(painted.map((on, i) => (i === index ? !on : on)))}
      />
      <button type="button" className="primary" disabled={locked || count === 0} onClick={() => onSubmit(count)}>
        Listo
      </button>
    </div>
  )
}
