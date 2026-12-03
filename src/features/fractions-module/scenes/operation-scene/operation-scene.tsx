import { Fraction } from '../../../../componentes/fraction/fraction'
import { at } from '../../../../lib/at'
import './operation-scene.css'

/** La fracción de una cantidad como cuenta: dividir entre el de abajo y multiplicar por el de arriba. */
export function OperationScene() {
  return (
    <div className="fractions-operation-scene">
      <p className="question pop" style={at(0.2)}>
        <Fraction value={{ top: 2, bottom: 3 }} /> de 9
      </p>
      <ol>
        <li className="pop" style={at(1.2)}>
          <span>Divide entre el de abajo</span>
          <b>9 : 3 = 3</b>
        </li>
        <li className="pop" style={at(2.8)}>
          <span>Multiplica por el de arriba</span>
          <b>3 × 2 = 6</b>
        </li>
      </ol>
      <p className="answer pop" style={at(4.4)}>
        <Fraction value={{ top: 2, bottom: 3 }} /> de 9 = <mark>6</mark>
      </p>
    </div>
  )
}
