import { DotArray } from '../../../../componentes/dot-array/dot-array'
import { at } from '../../../../lib/at'
import '../groups-scene/groups-scene.css'

export function TurnScene() {
  return (
    <div className="groups-scene">
      <div className="pair">
        <figure>
          <DotArray rows={3} columns={5} delay={0.3} />
          <figcaption className="pop" style={at(1.8)}>
            3 × 5
          </figcaption>
        </figure>
        <figure>
          <DotArray rows={5} columns={3} delay={2.2} />
          <figcaption className="pop" style={at(4.6)}>
            5 × 3
          </figcaption>
        </figure>
      </div>
      <p className="drop" style={at(5.4)}>
        <b>Los dos son 15</b>
      </p>
    </div>
  )
}
