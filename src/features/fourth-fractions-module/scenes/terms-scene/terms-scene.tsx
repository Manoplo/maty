import { Fraction } from '../../../../componentes/fraction/fraction'
import { Pizza } from '../../../../componentes/pizza/pizza'
import { at } from '../../../../lib/at'
import './terms-scene.css'

const PAINTED = [true, true, true, false, false, false, false, false]

export function TermsScene() {
  return (
    <div className="fourth-terms-scene">
      <Pizza painted={PAINTED} label="Una pizza partida en 8 trozos con 3 pintados" delay={0.4} />
      <div className="parts">
        <p className="big">
          <Fraction value={{ top: 3, bottom: 8 }} />
        </p>
        <p className="pop" style={at(1.6)}>
          <b>Numerador</b>: 3 trozos pintados
        </p>
        <p className="pop" style={at(2.6)}>
          <b>Denominador</b>: 8 trozos iguales
        </p>
      </div>
    </div>
  )
}
