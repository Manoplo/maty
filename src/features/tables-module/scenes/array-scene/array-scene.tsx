import { DotArray } from '../../../../componentes/dot-array/dot-array'
import { at } from '../../../../lib/at'
import '../groups-scene/groups-scene.css'

export function ArrayScene() {
  return (
    <div className="groups-scene">
      <DotArray rows={4} columns={6} delay={0.3} />
      <p className="pop" style={at(2.6)}>
        4 filas de 6
      </p>
      <p className="drop" style={at(3.6)}>
        <b>4 × 6 = 24</b>
      </p>
    </div>
  )
}
