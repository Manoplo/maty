import { useState } from 'react'
import { PlaceTable } from '../place-table/place-table'
import { PLACES, PLACES_FIVE } from '../../lib/format-number'
import './place-builder.css'

/** Construye un número de cuatro o cinco cifras poniendo y quitando piezas en cada posición. */
export function PlaceBuilder({
  locked,
  size = 4,
  onAnswer,
}: {
  locked: boolean
  size?: 4 | 5
  onAnswer: (n: number) => void
}) {
  const names = size === 5 ? PLACES_FIVE : PLACES
  const [digits, setDigits] = useState(() => Array<number>(size).fill(0))
  const value = Number(digits.join(''))
  const change = (place: number, by: number) =>
    setDigits((current) => current.map((d, i) => (i === place ? Math.min(9, Math.max(0, d + by)) : d)))

  return (
    <div className="place-builder">
      <PlaceTable
        digits={digits}
        controls={(place) => (
          <span className="steppers">
            <button
              type="button"
              className="ghost"
              aria-label={`Quitar de ${names[place]}`}
              disabled={locked || digits[place] === 0}
              onClick={() => change(place, -1)}
            >
              −
            </button>
            <button
              type="button"
              className="ghost"
              aria-label={`Poner en ${names[place]}`}
              disabled={locked || digits[place] === 9}
              onClick={() => change(place, 1)}
            >
              +
            </button>
          </span>
        )}
      />
      <button type="button" className="primary" disabled={locked || value === 0} onClick={() => onAnswer(value)}>
        Comprobar
      </button>
    </div>
  )
}
