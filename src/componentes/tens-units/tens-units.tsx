import type { ReactNode } from 'react'
import { at } from '../../lib/at'
import { Block } from '../block/block'
import './tens-units.css'

type Place = 'tens' | 'units'

/** Un número de dos cifras con barras de diez y cubos sueltos. */
export function TensUnits({
  tens,
  units,
  animated = false,
  showDigits = false,
  secret = false,
  controls,
}: {
  tens: number
  units: number
  /** Las piezas entran una a una. */
  animated?: boolean
  /** Debajo de cada columna, su cifra. */
  showDigits?: boolean
  /** El lector de pantalla no dice cuántas hay: es la pregunta. */
  secret?: boolean
  controls?: (place: Place) => ReactNode
}) {
  const columns: { place: Place; name: string; count: number; block: number }[] = [
    { place: 'tens', name: 'decenas', count: tens, block: 2 },
    { place: 'units', name: 'unidades', count: units, block: 3 },
  ]
  return (
    <ol className="tens-units">
      {columns.map(({ place, name, count, block }, column) => (
        <li key={place} className={place} aria-label={secret ? name : `${count} ${name}`}>
          <span className="name">{name}</span>
          <span className="pieces">
            {Array.from({ length: count }, (_, i) => (
              <span key={i} className={animated ? 'pop' : ''} style={at(animated ? column * 1.2 + i * 0.12 : 0)}>
                <Block place={block} />
              </span>
            ))}
          </span>
          {showDigits && <b>{count}</b>}
          {controls?.(place)}
        </li>
      ))}
    </ol>
  )
}
