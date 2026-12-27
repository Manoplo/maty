import { FlatShape } from '../../../../componentes/flat-shape/flat-shape'
import { areaDrawing } from '../../../../data/generate-fourth-areas'
import { at } from '../../../../lib/at'
import '../grid-scene/grid-scene.css'

export function TriangleScene() {
  return (
    <div className="fourth-area-grid-scene">
      <FlatShape drawing={areaDrawing({ kind: 'area-triangle', base: 8, height: 5, apex: 3 })!} label="Un triángulo de base 8 y altura 5 centímetros" delay={0.3} />
      <p className="pop" style={at(2)}>
        8 × 5 = 40, y 40 : 2 = <mark>20 cm²</mark>
      </p>
    </div>
  )
}
