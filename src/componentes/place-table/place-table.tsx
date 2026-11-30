import type { ReactNode } from 'react'
import { at } from '../../lib/at'
import { PLACES } from '../../lib/format-number'
import { Block } from '../block/block'
import './place-table.css'

/** Tabla de posiciones: en cada columna, sus piezas y su cifra. */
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
  return (
    <ol className="place-table">
      {PLACES.map((name, place) => {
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
                  <Block place={place} />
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
