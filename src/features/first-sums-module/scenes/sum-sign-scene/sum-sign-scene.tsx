import { Counters } from '../../../../componentes/counters/counters'
import { at } from '../../../../lib/at'
import './sum-sign-scene.css'

const PARTS = [3, '+', 2, '=', 5]

export function SumSignScene() {
  return (
    <div className="sum-sign-scene">
      {PARTS.map((part, i) => (
        <span key={i} className="pop" style={at(0.3 + i * 0.7)}>
          <b>{part}</b>
          {typeof part === 'number' && <Counters thing="apple" count={part} />}
        </span>
      ))}
    </div>
  )
}
