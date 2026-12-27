import { FlatShape } from '../../../../componentes/flat-shape/flat-shape'
import { areaDrawing } from '../../../../data/generate-fourth-areas'
import { at } from '../../../../lib/at'
import '../grid-scene/grid-scene.css'

export function RectScene() {
  return (
    <div className="fourth-area-grid-scene">
      <FlatShape drawing={areaDrawing({ kind: 'area-rect', w: 8, h: 5 })!} label="Un rectángulo de 8 por 5 centímetros" delay={0.3} />
      <p className="pop" style={at(2)}>
        8 × 5 = <mark>40 cm²</mark>
      </p>
    </div>
  )
}
