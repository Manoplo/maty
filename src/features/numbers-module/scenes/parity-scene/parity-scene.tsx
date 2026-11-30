import { Block } from '../../../../componentes/block/block'
import { at } from '../../../../lib/at'
import './parity-scene.css'

const EXAMPLES = [
  { number: '3.425', last: 5, verdict: 'sobra una: es impar' },
  { number: '3.426', last: 6, verdict: 'no sobra ninguna: es par' },
]

export function ParityScene() {
  return (
    <ul className="parity-scene">
      {EXAMPLES.map((e, row) => {
        const start = row * 2.4
        return (
          <li key={e.number}>
            <b className="pop" style={at(start)}>
              {e.number.slice(0, -1)}
              <mark>{e.last}</mark>
            </b>
            <span className="pairs">
              {Array.from({ length: Math.ceil(e.last / 2) }, (_, pair) => (
                <span key={pair} className="pair pop" style={at(start + 0.5 + pair * 0.3)}>
                  <Block place={3} />
                  {pair * 2 + 1 < e.last && <Block place={3} />}
                </span>
              ))}
            </span>
            <p className="pop" style={at(start + 1.7)}>
              {e.verdict}
            </p>
          </li>
        )
      })}
    </ul>
  )
}
