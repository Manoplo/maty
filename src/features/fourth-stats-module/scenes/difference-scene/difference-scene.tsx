import { BarChart } from '../../../../componentes/bar-chart/bar-chart'
import { FREQUENCY_THEMES } from '../../../../data/generate-fourth-stats'
import { at } from '../../../../lib/at'
import './difference-scene.css'

export function DifferenceScene() {
  return (
    <div className="fourth-difference-scene">
      <BarChart
        survey={{ theme: 0, values: [8, 12, 4, 10], custom: FREQUENCY_THEMES[0] }}
        max={20}
        step={2}
        values
        marked={[1, 2]}
      />
      <p className="pop" style={at(1)}>
        12 − 4 = <mark>8</mark> votos más
      </p>
    </div>
  )
}
