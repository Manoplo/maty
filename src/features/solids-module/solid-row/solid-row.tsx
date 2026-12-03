import { SOLID_NAMES, type Solid } from '../../../data/solids'
import { at } from '../../../lib/at'
import { SolidFigure } from '../solid-figure/solid-figure'
import './solid-row.css'

/** Varios cuerpos en fila, cada uno con su nombre; entran de uno en uno. */
export function SolidRow({ solids, base = false }: { solids: Solid[]; base?: boolean }) {
  return (
    <ul className="solid-row">
      {solids.map((solid, i) => (
        <li key={solid}>
          <SolidFigure solid={solid} base={base} label={SOLID_NAMES[solid]} delay={0.2 + i * 0.9} />
          <b className="pop" style={at(0.6 + i * 0.9)}>
            {SOLID_NAMES[solid]}
          </b>
        </li>
      ))}
    </ul>
  )
}
