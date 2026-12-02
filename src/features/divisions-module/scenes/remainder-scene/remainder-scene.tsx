import { SharePlates } from '../../../../componentes/share-plates/share-plates'
import { at } from '../../../../lib/at'
import '../../../tables-module/scenes/groups-scene/groups-scene.css'

export function RemainderScene() {
  return (
    <div className="groups-scene">
      <p className="pop">14 entre 4 platos</p>
      <SharePlates plates={4} each={3} left={2} delay={0.8} />
      <p className="drop" style={at(5)}>
        <b>3 en cada plato y sobran 2</b>
      </p>
    </div>
  )
}
