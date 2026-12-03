import { at } from '../../../../lib/at'
import { SolidRow } from '../../solid-row/solid-row'
import '../bodies-scene/bodies-scene.css'

export function PyramidsScene() {
  return (
    <div className="solids-bodies-scene">
      <SolidRow solids={['triangular-pyramid', 'square-pyramid', 'pentagonal-pyramid']} base />
      <p className="pop" style={at(3.2)}>
        Una sola base, marcada en rosa, y una punta.
      </p>
    </div>
  )
}
