import { at } from '../../../../lib/at'
import '../../../tables-module/scenes/groups-scene/groups-scene.css'

export function OrderScene() {
  return (
    <div className="groups-scene">
      <p className="pop">4 × 25 = 25 × 4</p>
      <p className="drop" style={at(1.6)}>
        (7 × 2) × 5 = 14 × 5
      </p>
      <p className="drop" style={at(3)}>
        7 × (2 × 5) = 7 × 10
      </p>
      <p className="pop" style={at(4.4)}>
        Las dos dan <b>70</b>
      </p>
    </div>
  )
}
