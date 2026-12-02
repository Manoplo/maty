import { DotArray } from '../../../../componentes/dot-array/dot-array'
import { at } from '../../../../lib/at'
import '../../../tables-module/scenes/groups-scene/groups-scene.css'

export function InverseScene() {
  return (
    <div className="groups-scene">
      <DotArray rows={3} columns={4} delay={0.3} />
      <p className="pop" style={at(2)}>
        3 filas de 4: 3 × 4 = 12
      </p>
      <p className="drop" style={at(3.4)}>
        12 en 3 filas: <b>12 : 3 = 4</b>
      </p>
    </div>
  )
}
