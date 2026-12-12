import { Counters } from '../../../../componentes/counters/counters'
import { at } from '../../../../lib/at'
import './count-scene.css'

export function CountScene() {
  return (
    <div className="count-scene">
      <Counters thing="fish" count={5} delay={0.3} numbered />
      <b className="pop" style={at(2.2)}>
        Hay 5
      </b>
    </div>
  )
}
