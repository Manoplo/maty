import { at } from '../../../../lib/at'
import { SolidRow } from '../../../../componentes/solid-row/solid-row'
import '../bodies-scene/bodies-scene.css'

export function RoundScene() {
  return (
    <div className="solids-bodies-scene">
      <SolidRow solids={['cylinder', 'cone', 'sphere']} />
      <p className="pop" style={at(3.2)}>
        Una lata, un gorro de fiesta y una pelota. <b>Ruedan</b>.
      </p>
    </div>
  )
}
