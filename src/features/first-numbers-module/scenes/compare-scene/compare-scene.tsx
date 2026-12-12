import { Counters } from '../../../../componentes/counters/counters'
import { at } from '../../../../lib/at'
import './compare-scene.css'

const ROWS = [
  { left: 7, right: 3, says: '7 es más que 3' },
  { left: 2, right: 6, says: '2 es menos que 6' },
  { left: 4, right: 4, says: '4 y 4 son iguales' },
]

export function CompareScene() {
  return (
    <ol className="first-compare">
      {ROWS.map((row, i) => (
        <li key={row.says} className="drop" style={at(0.3 + i * 1.5)}>
          <Counters thing="star" count={row.left} />
          <Counters thing="star" count={row.right} />
          <b className="pop" style={at(1.1 + i * 1.5)}>
            {row.says}
          </b>
        </li>
      ))}
    </ol>
  )
}
