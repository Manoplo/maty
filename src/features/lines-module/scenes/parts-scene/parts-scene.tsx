import { at } from '../../../../lib/at'
import { GeometryFigure } from '../../../../componentes/geometry-figure/geometry-figure'
import './parts-scene.css'

export function PartsScene() {
  return (
    <div className="parts-scene">
      <GeometryFigure figure={{ type: 'angle', degrees: 50 }} label="Un ángulo con sus dos lados y su vértice" delay={0.3} />
      <ul>
        <li className="pop" style={at(1.8)}>
          Dos <b>lados</b>: las líneas.
        </li>
        <li className="pop" style={at(2.8)}>
          Un <b>vértice</b>: el punto donde se juntan.
        </li>
        <li className="pop" style={at(3.8)}>
          El <b>ángulo</b>: la abertura, marcada con un arco.
        </li>
      </ul>
    </div>
  )
}
