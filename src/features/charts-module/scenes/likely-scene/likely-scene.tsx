import { at } from '../../../../lib/at'
import { BallBag } from '../../ball-bag/ball-bag'
import '../table-scene/table-scene.css'

export function LikelyScene() {
  return (
    <div className="charts-scene">
      <BallBag balls={['red', 'red', 'blue', 'red', 'red', 'red', 'blue']} delay={0.3} />
      <p className="pop" style={at(1.8)}>
        Hay 5 rojas y 2 azules.
      </p>
      <p className="pop" style={at(2.8)}>
        Es <b>más probable</b> sacar una roja.
      </p>
    </div>
  )
}
