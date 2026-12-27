import { at } from '../../../../lib/at'
import { BarChart } from '../../../../componentes/bar-chart/bar-chart'
import '../table-scene/table-scene.css'

export function BarsScene() {
  return (
    <div className="charts-scene">
      <BarChart survey={{ theme: 0, values: [6, 9, 4, 3] }} delay={0.4} values />
      <p className="pop" style={at(3.2)}>
        La barra más alta es <b>Plátano</b>.
      </p>
    </div>
  )
}
