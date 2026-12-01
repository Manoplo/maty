import { at } from '../../../lib/at'
import { GeometryFigure } from '../geometry-figure/geometry-figure'
import type { Figure } from '../geometry-figure/geometry-figure.utils'
import './figure-row.css'

const PACE = 1.8

/** Varias figuras que se trazan una tras otra, cada una con su nombre. */
export function FigureRow({ items }: { items: { name: string; figure: Figure; rotation?: number }[] }) {
  return (
    <ul className="figure-row">
      {items.map(({ name, figure, rotation }, i) => (
        <li key={name}>
          <GeometryFigure figure={figure} rotation={rotation} label={name} delay={0.2 + i * PACE} />
          <b className="pop" style={at(1.4 + i * PACE)}>
            {name}
          </b>
        </li>
      ))}
    </ul>
  )
}
