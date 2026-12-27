import { GridShape } from '../../../../componentes/grid-shape/grid-shape'
import { rectangle } from '../../../../data/generate-shapes'
import { at } from '../../../../lib/at'
import './grid-scene.css'

export function GridScene() {
  return (
    <div className="fourth-area-grid-scene">
      <GridShape footprint={rectangle(4, 3)} mode="count" delay={0.3} label="Una figura de 12 cuadrados, contados uno a uno" />
      <p className="pop" style={at(3.2)}>
        Área = <mark>12</mark> cuadrados
      </p>
    </div>
  )
}
