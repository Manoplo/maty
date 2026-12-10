import { Counters } from '../../../../componentes/counters/counters'
import { at } from '../../../../lib/at'
import './swap-scene.css'

const ROWS: [number, number][] = [
  [4, 1],
  [1, 4],
]

export function SwapScene() {
  return (
    <div className="swap-scene">
      {ROWS.map(([a, b], i) => (
        <p key={a} className="drop" style={at(0.3 + i * 1.6)}>
          <Counters thing="fish" count={a} />
          <Counters thing="star" count={b} />
          <b>
            {a} + {b} = {a + b}
          </b>
        </p>
      ))}
    </div>
  )
}
