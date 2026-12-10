import { at } from '../../../../lib/at'
import './order-scene.css'

const STEPS = [2, 4, 6, 9]

export function OrderScene() {
  return (
    <div className="first-order" role="img" aria-label="Escalera de menor a mayor: 2, 4, 6 y 9">
      {STEPS.map((n, i) => (
        <span key={n} className="drop" style={at(0.3 + i * 0.8)}>
          <i style={{ height: `${n * 1.2}rem` }} />
          <b>{n}</b>
        </span>
      ))}
    </div>
  )
}
