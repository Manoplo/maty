import { at } from '../../../../lib/at'
import { BarChart } from '../../../../componentes/bar-chart/bar-chart'
import '../table-scene/table-scene.css'

export function ReadingScene() {
  return (
    <div className="charts-scene">
      <BarChart survey={{ theme: 0, values: [6, 9, 4, 3] }} marked={[1, 2]} />
      <p className="pop" style={at(0.6)}>
        ¿Cuántos votos más tiene Plátano que Fresa?
      </p>
      <p className="pop" style={at(2.2)}>
        <b>9 − 4 = 5</b> votos más.
      </p>
    </div>
  )
}
