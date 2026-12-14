import { DotArray } from '../../../../componentes/dot-array/dot-array'
import { at } from '../../../../lib/at'
import './groups-of-scene.css'

export function GroupsOfScene() {
  return (
    <div className="first-groups-of">
      <DotArray rows={4} columns={2} delay={0.3} />
      <p className="pop" style={at(2.4)}>
        8 en grupos de 2 son <b>4 grupos</b>
      </p>
      <p className="pop" style={at(3.2)}>
        4 grupos de 2 son <b>8</b>
      </p>
    </div>
  )
}
