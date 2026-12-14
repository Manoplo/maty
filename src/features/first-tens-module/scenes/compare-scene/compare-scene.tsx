import { TensUnits } from '../../../../componentes/tens-units/tens-units'
import { at } from '../../../../lib/at'
import './compare-scene.css'

export function CompareScene() {
  return (
    <div className="first-tens-compare">
      <TensUnits tens={4} units={7} showDigits />
      <TensUnits tens={5} units={2} showDigits />
      <p className="pop" style={at(1.2)}>
        5 decenas son más que 4: <b>52 es mayor que 47</b>
      </p>
    </div>
  )
}
