import { Fraction } from '../../../../componentes/fraction/fraction'
import { Pizza } from '../../../../componentes/pizza/pizza'
import { at } from '../../../../lib/at'
import './unit-scene.css'

const slices = (top: number, bottom: number) => Array.from({ length: bottom }, (_, i) => i < top)

const ROWS = [
  { label: 'Menos que la unidad', fraction: { top: 3, bottom: 4 }, pizzas: [slices(3, 4)] },
  { label: 'La unidad entera', fraction: { top: 4, bottom: 4 }, pizzas: [slices(4, 4)] },
  { label: 'Más que la unidad', fraction: { top: 5, bottom: 4 }, pizzas: [slices(4, 4), slices(1, 4)] },
]

export function UnitScene() {
  return (
    <ul className="fourth-unit-scene">
      {ROWS.map((row, i) => (
        <li key={row.label} className="pop" style={at(i * 1.6)}>
          <span className="pizzas">
            {row.pizzas.map((painted, p) => (
              <Pizza key={p} painted={painted} label="" />
            ))}
          </span>
          <Fraction value={row.fraction} />
          <small>{row.label}</small>
        </li>
      ))}
    </ul>
  )
}
