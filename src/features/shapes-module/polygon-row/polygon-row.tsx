import { at } from '../../../lib/at'
import { PolygonFigure } from '../../../componentes/polygon-figure/polygon-figure'
import './polygon-row.css'

const PACE = 1.8

/** Varias figuras que se trazan una tras otra, cada una con su nombre y una nota. */
export function PolygonRow({
  items,
}: {
  items: { name: string; note?: string; sides: number; variant?: number; rotation?: number }[]
}) {
  return (
    <ul className="polygon-row">
      {items.map(({ name, note, sides, variant, rotation }, i) => (
        <li key={`${name} ${i}`}>
          <PolygonFigure sides={sides} variant={variant} rotation={rotation} label={name} delay={0.2 + i * PACE} />
          <b className="pop" style={at(1.4 + i * PACE)}>
            {name}
          </b>
          {note && (
            <small className="pop" style={at(1.7 + i * PACE)}>
              {note}
            </small>
          )}
        </li>
      ))}
    </ul>
  )
}
