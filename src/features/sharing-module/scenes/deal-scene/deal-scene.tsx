import { SharePlates } from '../../../../componentes/share-plates/share-plates'
import { at } from '../../../../lib/at'
import '../../../tables-module/scenes/groups-scene/groups-scene.css'

export function DealScene() {
  return (
    <div className="groups-scene">
      <p className="pop">12 entre 3 platos</p>
      <SharePlates plates={3} each={4} delay={0.8} />
      <p className="drop" style={at(4.4)}>
        <b>4 en cada plato</b>
      </p>
    </div>
  )
}
