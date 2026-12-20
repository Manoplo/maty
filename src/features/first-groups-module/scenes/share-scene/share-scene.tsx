import { SharePlates } from '../../../../componentes/share-plates/share-plates'
import { at } from '../../../../lib/at'
import './share-scene.css'

export function ShareScene() {
  return (
    <div className="first-share">
      <SharePlates plates={2} each={4} delay={0.3} />
      <b className="pop" style={at(3)}>
        8 entre 2: 4 en cada plato
      </b>
    </div>
  )
}
