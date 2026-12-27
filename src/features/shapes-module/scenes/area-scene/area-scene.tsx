import { rectangle } from '../../../../data/generate-shapes'
import { at } from '../../../../lib/at'
import { GridShape } from '../../../../componentes/grid-shape/grid-shape'
import '../perimeter-scene/perimeter-scene.css'

// 12 cuadrados, uno cada 0,18 s.
export function AreaScene() {
  return (
    <div className="perimeter-scene">
      <GridShape footprint={rectangle(4, 3)} mode="count" delay={0.3} label="Un rectángulo de 4 por 3 con sus cuadrados numerados" />
      <p className="pop" style={at(2.8)}>
        3 filas de 4: 4 × 3 = <b>12</b>
      </p>
      <p className="pop" style={at(3.4)}>
        El área mide 12 cuadrados.
      </p>
    </div>
  )
}
