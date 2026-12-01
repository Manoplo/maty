import { DotArray } from '../../../../componentes/dot-array/dot-array'
import { at } from '../../../../lib/at'
import './groups-scene.css'

export function GroupsScene() {
  return (
    <div className="groups-scene">
      <div className="groups">
        {[0, 1, 2].map((group) => (
          <div key={group}>
            <DotArray rows={1} columns={4} delay={0.3 + group * 0.8} />
          </div>
        ))}
      </div>
      <p className="pop" style={at(2.7)}>
        4 + 4 + 4 = 12
      </p>
      <p className="drop" style={at(3.8)}>
        <b>3 × 4 = 12</b>
      </p>
    </div>
  )
}
