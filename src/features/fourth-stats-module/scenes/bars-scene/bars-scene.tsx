import { BarChart } from '../../../../componentes/bar-chart/bar-chart'
import { FREQUENCY_THEMES } from '../../../../data/generate-fourth-stats'

export function BarsScene() {
  return (
    <BarChart
      survey={{ theme: 0, values: [8, 12, 4, 10], custom: FREQUENCY_THEMES[0] }}
      max={20}
      step={2}
      delay={0.3}
      values
    />
  )
}
