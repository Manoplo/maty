import { SharePlates } from '../../../../componentes/share-plates/share-plates'
import { at } from '../../../../lib/at'
import '../../../tables-module/scenes/groups-scene/groups-scene.css'

export function HalfScene() {
  return (
    <div className="groups-scene">
      <p className="pop">La mitad de 12</p>
      <SharePlates plates={2} each={6} delay={0.8} />
      <p className="drop" style={at(4.2)}>
        <b>12 : 2 = 6</b>
      </p>
    </div>
  )
}
