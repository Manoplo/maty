import { Fraction } from '../../../../componentes/fraction/fraction'
import { MixedNumber } from '../../../../componentes/mixed-number/mixed-number'
import { Pizza } from '../../../../componentes/pizza/pizza'
import { at } from '../../../../lib/at'
import './mixed-scene.css'

const slices = (top: number) => Array.from({ length: 3 }, (_, i) => i < top)

export function MixedScene() {
  return (
    <div className="fourth-mixed-scene">
      <span className="pizzas">
        {[3, 3, 1].map((top, i) => (
          <span key={i} className="pop" style={at(i * 0.7)}>
            <Pizza painted={slices(top)} label="" />
          </span>
        ))}
      </span>
      <p className="pop" style={at(2.2)}>
        <Fraction value={{ top: 7, bottom: 3 }} /> = <MixedNumber whole={2} rest={{ top: 1, bottom: 3 }} />
      </p>
      <p className="note pop" style={at(3.2)}>
        7 : 3 = 2, y sobra 1
      </p>
    </div>
  )
}
