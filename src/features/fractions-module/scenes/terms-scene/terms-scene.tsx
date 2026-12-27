import { Fraction } from '../../../../componentes/fraction/fraction'
import { at } from '../../../../lib/at'
import { Pizza } from '../../../../componentes/pizza/pizza'
import './terms-scene.css'

export function TermsScene() {
  return (
    <div className="fractions-terms-scene">
      <Pizza painted={[true, true, true, false]} label="Una pizza partida en cuatro con tres trozos pintados" delay={1.6} />
      <p className="big pop" style={at(3)}>
        <Fraction value={{ top: 3, bottom: 4 }} />
      </p>
      <ul>
        <li className="pop" style={at(0.4)}>
          Abajo, <b>4</b>: partes iguales.
        </li>
        <li className="pop" style={at(2.2)}>
          Arriba, <b>3</b>: las que coges.
        </li>
        <li className="pop" style={at(3.6)}>
          Se lee <b>tres cuartos</b>.
        </li>
      </ul>
    </div>
  )
}
