import { rectangle } from '../../../../data/generate-shapes'
import { at } from '../../../../lib/at'
import { GridShape } from '../../../../componentes/grid-shape/grid-shape'
import './rectangles-scene.css'

export function RectanglesScene() {
  return (
    <ul className="rectangles-scene">
      <li>
        <GridShape footprint={rectangle(3, 3)} label="Un cuadrado de 3 por 3" />
        <b className="pop" style={at(0.6)}>
          Cuadrado
        </b>
        <small className="pop" style={at(1.2)}>
          4 lados iguales
        </small>
      </li>
      <li>
        <GridShape footprint={rectangle(5, 3)} label="Un rectángulo de 5 por 3" />
        <b className="pop" style={at(2.2)}>
          Rectángulo
        </b>
        <small className="pop" style={at(2.8)}>
          Lados iguales de dos en dos
        </small>
      </li>
    </ul>
  )
}
