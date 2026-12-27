import { at } from '../../../../lib/at'
import { SolidRow } from '../../../../componentes/solid-row/solid-row'
import '../bodies-scene/bodies-scene.css'

export function PrismsScene() {
  return (
    <div className="solids-bodies-scene">
      <SolidRow solids={['triangular-prism', 'cuboid', 'pentagonal-prism']} base />
      <p className="pop" style={at(3.2)}>
        Dos bases iguales, marcadas en rosa.
      </p>
    </div>
  )
}
