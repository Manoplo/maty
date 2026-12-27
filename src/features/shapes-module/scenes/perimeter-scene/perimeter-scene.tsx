import { rectangle } from '../../../../data/generate-shapes'
import { at } from '../../../../lib/at'
import { GridShape } from '../../../../componentes/grid-shape/grid-shape'
import './perimeter-scene.css'

// 16 lados de cuadrado, uno cada 0,15 s: el borde acaba hacia los 2,7 s.
export function PerimeterScene() {
  return (
    <div className="perimeter-scene">
      <GridShape footprint={rectangle(5, 3)} mode="outline" delay={0.3} label="Un rectángulo de 5 por 3 con su borde marcado" />
      <p className="pop" style={at(3.2)}>
        5 + 3 + 5 + 3 = <b>16</b>
      </p>
      <p className="pop" style={at(3.8)}>
        El perímetro mide 16 lados de cuadrado.
      </p>
    </div>
  )
}
