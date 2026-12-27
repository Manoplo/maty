import { at } from '../../../../lib/at'
import { Pictogram } from '../../../../componentes/pictogram/pictogram'
import '../table-scene/table-scene.css'

export function PictogramScene() {
  return (
    <div className="charts-scene">
      <Pictogram survey={{ theme: 0, values: [6, 10, 4, 2] }} value={2} delay={0.3} />
      <p className="pop" style={at(3.4)}>
        Plátano tiene 5 dibujos: <b>5 × 2 = 10 votos</b>.
      </p>
    </div>
  )
}
