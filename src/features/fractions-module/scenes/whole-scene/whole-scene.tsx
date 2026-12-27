import { Fraction } from '../../../../componentes/fraction/fraction'
import { at } from '../../../../lib/at'
import { Pizza } from '../../../../componentes/pizza/pizza'
import '../terms-scene/terms-scene.css'

export function WholeScene() {
  return (
    <div className="fractions-terms-scene">
      <Pizza painted={[true, true, true, true]} label="Una pizza con sus cuatro cuartos pintados" delay={0.4} />
      <p className="big pop" style={at(2.2)}>
        <Fraction value={{ top: 4, bottom: 4 }} /> = 1
      </p>
      <p className="pop" style={at(3.2)}>
        Todas las partes: <b>la pizza entera</b>.
      </p>
    </div>
  )
}
