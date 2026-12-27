import { TallyTable } from '../../../../componentes/tally-table/tally-table'
import { FREQUENCY_THEMES } from '../../../../data/generate-fourth-stats'

export function TallyScene() {
  return (
    <TallyTable
      survey={{ theme: 0, values: [7, 12, 4, 9], custom: FREQUENCY_THEMES[0] }}
      delay={0.3}
      showFrequency
    />
  )
}
