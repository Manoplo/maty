import { at } from '../../../../lib/at'
import { PolygonFigure } from '../../../../componentes/polygon-figure/polygon-figure'
import './parts-scene.css'

export function PartsScene() {
  return (
    <div className="shapes-parts-scene">
      <PolygonFigure sides={5} rotation={90} label="Un pentágono con sus vértices marcados" delay={0.2} vertices />
      <ul>
        <li className="pop" style={at(1.2)}>
          <b>5 lados</b>: las líneas rectas.
        </li>
        <li className="pop" style={at(2.8)}>
          <b>5 vértices</b>: las esquinas.
        </li>
      </ul>
    </div>
  )
}
