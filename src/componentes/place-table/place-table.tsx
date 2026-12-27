import type { ReactNode } from 'react'
import { at } from '../../lib/at'
import { PLACES, PLACES_FIVE } from '../../lib/format-number'
import { Block } from '../block/block'
import { TenThousand } from '../ten-thousand/ten-thousand'
import './place-table.css'

/** Tabla de posiciones de cuatro o cinco cifras: en cada columna, sus piezas y su cifra. */
export function PlaceTable({
  digits,
  animated = false,
  controls,
}: {
  digits: number[]
  /** Las columnas entran de izquierda a derecha. */
  animated?: boolean
  controls?: (place: number) => ReactNode
}) {
  const names = digits.length === 5 ? PLACES_FIVE : PLACES
  // Con cinco cifras, la primera columna son las decenas de millar y no tiene bloque de base diez.
  const shift = digits.length - 4
  return (
    <ol className="place-table" style={{ gridTemplateColumns: `repeat(${digits.length}, minmax(0, 1fr))` }}>
      {names.map((name, place) => {
        const start = animated ? place * 0.7 : 0
        return (
          <li
            key={name}
            className={`column-${place} ${animated ? 'pop' : ''}`}
            style={at(start)}
            aria-label={`${digits[place]} ${name}`}
          >
            <span className="name">{name}</span>
            <span className="pile">
              {Array.from({ length: digits[place] }, (_, i) => (
                <span key={i} className="pop" style={at(animated ? start + 0.2 + i * 0.06 : 0)}>
                  {place < shift ? <TenThousand /> : <Block place={place - shift} />}
                </span>
              ))}
            </span>
            <b>{digits[place]}</b>
            {controls?.(place)}
          </li>
        )
      })}
    </ol>
  )
}
