import { at } from '../../../../lib/at'
import '../groups-scene/groups-scene.css'

export function TricksScene() {
  return (
    <div className="groups-scene">
      <p className="pop">7 × 1 = 7</p>
      <p className="pop" style={at(1.2)}>
        7 es igual: <b>no cambia</b>
      </p>
      <p className="drop" style={at(2.6)}>
        7 × 10 = 70
      </p>
      <p className="pop" style={at(3.8)}>
        7 decenas: <b>aparece un 0</b>
      </p>
    </div>
  )
}
