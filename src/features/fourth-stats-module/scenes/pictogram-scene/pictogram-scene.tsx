import { Pictogram } from '../../../../componentes/pictogram/pictogram'
import { FREQUENCY_THEMES } from '../../../../data/generate-fourth-stats'

export function PictogramScene() {
  return (
    <Pictogram survey={{ theme: 0, values: [15, 25, 10, 20], custom: FREQUENCY_THEMES[0] }} value={5} delay={0.3} />
  )
}
