import { DotArray } from '../../../../componentes/dot-array/dot-array'
import { at } from '../../../../lib/at'
import '../../../tables-module/scenes/groups-scene/groups-scene.css'

export function BunchesScene() {
  return (
    <div className="groups-scene">
      <p className="pop">15 en grupos de 5</p>
      <div className="groups">
        {[0, 1, 2].map((group) => (
          <div key={group} className="pop" style={at(0.9 + group)}>
            <DotArray rows={1} columns={5} delay={0.9 + group} />
          </div>
        ))}
      </div>
      <p className="drop" style={at(4)}>
        Salen 3 grupos: <b>15 : 5 = 3</b>
      </p>
    </div>
  )
}
