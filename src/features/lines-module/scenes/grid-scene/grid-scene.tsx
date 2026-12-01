import { at } from '../../../../lib/at'
import { CoordinateGrid } from '../../coordinate-grid/coordinate-grid'
import './grid-scene.css'

export function GridScene() {
  return (
    <div className="grid-scene">
      <div className="pop">
        <CoordinateGrid star="C4" />
      </div>
      <p className="pop" style={at(1.2)}>
        Columna <b>C</b>…
      </p>
      <p className="pop" style={at(2.4)}>
        …y fila <b>4</b>. La estrella está en <b>C4</b>.
      </p>
    </div>
  )
}
