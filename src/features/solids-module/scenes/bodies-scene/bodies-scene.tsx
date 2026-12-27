import { at } from '../../../../lib/at'
import { SolidRow } from '../../../../componentes/solid-row/solid-row'
import './bodies-scene.css'

export function BodiesScene() {
  return (
    <div className="solids-bodies-scene">
      <SolidRow solids={['cube', 'square-pyramid', 'sphere']} />
      <p className="pop" style={at(3.2)}>
        Tienen <b>largo, ancho y alto</b>. Se pueden coger con la mano.
      </p>
    </div>
  )
}
