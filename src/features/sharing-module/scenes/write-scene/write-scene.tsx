import { SharePlates } from '../../../../componentes/share-plates/share-plates'
import { at } from '../../../../lib/at'
import '../../../tables-module/scenes/groups-scene/groups-scene.css'

export function WriteScene() {
  return (
    <div className="groups-scene">
      <SharePlates plates={3} each={4} />
      <p className="drop" style={at(0.8)}>
        <b>12 : 3 = 4</b>
      </p>
      <p className="pop" style={at(2.2)}>
        «Doce entre tres, igual a cuatro»
      </p>
    </div>
  )
}
