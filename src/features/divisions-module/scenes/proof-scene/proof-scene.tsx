import { at } from '../../../../lib/at'
import '../../../tables-module/scenes/groups-scene/groups-scene.css'

export function ProofScene() {
  return (
    <div className="groups-scene">
      <p className="pop">47 : 5 da 9 y sobran 2</p>
      <p className="drop" style={at(1.6)}>
        5 × 9 = 45
      </p>
      <p className="drop" style={at(3)}>
        45 + 2 = <b>47</b>
      </p>
      <p className="pop" style={at(4.4)}>
        Sale el dividendo: ¡está bien!
      </p>
    </div>
  )
}
