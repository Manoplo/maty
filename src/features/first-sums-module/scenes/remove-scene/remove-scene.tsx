import { Counters } from '../../../../componentes/counters/counters'
import { at } from '../../../../lib/at'
import './remove-scene.css'

export function RemoveScene() {
  return (
    <div className="remove-scene">
      <Counters thing="star" count={6} crossed={2} delay={0.2} />
      <b className="pop" style={at(2.6)}>
        Quedan 4
      </b>
    </div>
  )
}
