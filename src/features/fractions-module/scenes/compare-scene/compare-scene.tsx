import { Fraction } from '../../../../componentes/fraction/fraction'
import { at } from '../../../../lib/at'
import { Pizza } from '../../../../componentes/pizza/pizza'
import '../terms-scene/terms-scene.css'

export function CompareScene() {
  return (
    <div className="fractions-terms-scene">
      <Pizza painted={[true, false]} label="Una pizza con un medio pintado" delay={0.4} />
      <p className="big pop" style={at(2.4)}>
        <Fraction value={{ top: 1, bottom: 2 }} /> &gt; <Fraction value={{ top: 1, bottom: 4 }} />
      </p>
      <Pizza painted={[true, false, false, false]} label="Una pizza con un cuarto pintado" delay={1.4} />
      <p className="pop" style={at(3.4)}>
        Un trozo de dos es <b>más grande</b> que un trozo de cuatro.
      </p>
    </div>
  )
}
