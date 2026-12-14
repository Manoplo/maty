import { useState } from 'react'
import { TensUnits } from '../../../componentes/tens-units/tens-units'

/** Construye un número poniendo y quitando barras y cubos. */
export function TensBuilder({ locked, onAnswer }: { locked: boolean; onAnswer: (digits: number[]) => void }) {
  const [counts, setCounts] = useState({ tens: 0, units: 0 })
  const change = (place: 'tens' | 'units', by: number) =>
    setCounts((current) => ({ ...current, [place]: Math.min(9, Math.max(0, current[place] + by)) }))
  const names = { tens: 'decenas', units: 'unidades' }

  return (
    <div className="tens-builder">
      <TensUnits
        tens={counts.tens}
        units={counts.units}
        showDigits
        controls={(place) => (
          <span className="steppers">
            <button
              type="button"
              className="ghost"
              aria-label={`Quitar de ${names[place]}`}
              disabled={locked || counts[place] === 0}
              onClick={() => change(place, -1)}
            >
              −
            </button>
            <button
              type="button"
              className="ghost"
              aria-label={`Poner en ${names[place]}`}
              disabled={locked || counts[place] === 9}
              onClick={() => change(place, 1)}
            >
              +
            </button>
          </span>
        )}
      />
      <button
        type="button"
        className="primary"
        disabled={locked || counts.tens + counts.units === 0}
        onClick={() => onAnswer([counts.tens, counts.units])}
      >
        Comprobar
      </button>
    </div>
  )
}
