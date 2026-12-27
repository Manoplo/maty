import { Balance } from '../../../../componentes/balance/balance'
import { Jug } from '../../../../componentes/jug/jug'
import { at } from '../../../../lib/at'
import './equal-scene.css'

export function EqualScene() {
  return (
    <div className="fourth-equal-scene">
      <figure>
        <Jug ml={1000} delay={0.3} label="Una jarra llena hasta 1 litro" />
        <figcaption className="pop" style={at(1.6)}>
          1 l = 1.000 ml
        </figcaption>
      </figure>
      <figure>
        <Balance left="1 kg" right="1.000 g" tilt={0} delay={2.4} label="Una balanza en equilibrio: 1 kilo y 1.000 gramos" />
        <figcaption className="pop" style={at(3.6)}>
          1 kg = 1.000 g
        </figcaption>
      </figure>
    </div>
  )
}
