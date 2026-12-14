import { Block } from '../../../../componentes/block/block'
import { at } from '../../../../lib/at'
import './parity-scene.css'

const ROWS = [
  { n: 8, label: '8 es par: no sobra ninguno' },
  { n: 7, label: '7 es impar: sobra uno' },
]

export function ParityScene() {
  return (
    <ul className="first-parity">
      {ROWS.map(({ n, label }, row) => (
        <li key={n} className="drop" style={at(row * 1.8)}>
          <span className="pairs">
            {Array.from({ length: Math.ceil(n / 2) }, (_, pair) => (
              <span key={pair} className={n - pair * 2 === 1 ? 'pair alone' : 'pair'}>
                {Array.from({ length: Math.min(2, n - pair * 2) }, (_, i) => (
                  <Block key={i} place={3} />
                ))}
              </span>
            ))}
          </span>
          <b className="pop" style={at(row * 1.8 + 0.8)}>
            {label}
          </b>
        </li>
      ))}
    </ul>
  )
}
