import { FlatShape } from '../../../../componentes/flat-shape/flat-shape'
import { areaDrawing } from '../../../../data/generate-fourth-areas'
import { at } from '../../../../lib/at'
import './others-scene.css'

export function OthersScene() {
  return (
    <div className="fourth-others-scene">
      <figure>
        <FlatShape drawing={areaDrawing({ kind: 'area-rhombus', big: 8, small: 6 })!} label="Un rombo con sus diagonales de 8 y 6 centímetros" delay={0.3} />
        <figcaption className="pop" style={at(1.8)}>
          8 × 6 : 2 = <mark>24 cm²</mark>
        </figcaption>
      </figure>
      <figure>
        <FlatShape drawing={areaDrawing({ kind: 'area-trapezoid', major: 8, minor: 4, height: 3 })!} label="Un trapecio de bases 8 y 4 y altura 3 centímetros" delay={2.8} />
        <figcaption className="pop" style={at(4.3)}>
          (8 + 4) × 3 : 2 = <mark>18 cm²</mark>
        </figcaption>
      </figure>
    </div>
  )
}
