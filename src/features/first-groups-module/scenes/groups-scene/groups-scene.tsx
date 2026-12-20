import { Counters } from '../../../../componentes/counters/counters'
import { at } from '../../../../lib/at'
import './groups-scene.css'

export function GroupsScene() {
  return (
    <div className="first-groups-scene">
      <div className="plates">
        {[0, 1, 2].map((i) => (
          <span key={i} className="plate drop" style={at(0.2 + i * 0.7)}>
            <Counters thing="apple" count={2} />
          </span>
        ))}
      </div>
      <b className="pop" style={at(2.6)}>
        2 + 2 + 2 = 6
      </b>
    </div>
  )
}
