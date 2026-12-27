import { FOURTH_DECIMALS_SAY } from '../../data/fourth-decimals-lesson'
import {
  FOURTH_DECIMALS_GUIDED,
  fourthDecimalsCheck,
  fourthDecimalsPrompt,
  fourthDecimalsSeries,
  fourthDecimalsSolve,
} from '../../data/generate-fourth-decimals'
import { defineModule } from '../module-player/module-content'
import { FourthDecimalsExercise } from './fourth-decimals-exercise/fourth-decimals-exercise'
import { AddScene } from './scenes/add-scene/add-scene'
import { CompareScene } from './scenes/compare-scene/compare-scene'
import { FractionScene } from './scenes/fraction-scene/fraction-scene'
import { GridScene } from './scenes/grid-scene/grid-scene'
import { LineScene } from './scenes/line-scene/line-scene'
import { ReadScene } from './scenes/read-scene/read-scene'
import { RoundScene } from './scenes/round-scene/round-scene'

/** Módulo 7 de 4.º: Décimas y centésimas. */
export const fourthDecimalsModule = defineModule({
  steps: [
    { say: FOURTH_DECIMALS_SAY.grid, Scene: GridScene },
    { say: FOURTH_DECIMALS_SAY.read, Scene: ReadScene },
    { say: FOURTH_DECIMALS_SAY.fraction, Scene: FractionScene },
    { say: FOURTH_DECIMALS_SAY.line, Scene: LineScene },
    { say: FOURTH_DECIMALS_SAY.compare, Scene: CompareScene },
    { say: FOURTH_DECIMALS_SAY.round, Scene: RoundScene },
    { say: FOURTH_DECIMALS_SAY.add, Scene: AddScene },
  ],
  guided: FOURTH_DECIMALS_GUIDED,
  series: fourthDecimalsSeries,
  prompt: fourthDecimalsPrompt,
  check: fourthDecimalsCheck,
  solve: fourthDecimalsSolve,
  Exercise: FourthDecimalsExercise,
})
