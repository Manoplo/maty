import { FOURTH_LENGTHS_SAY } from '../../data/fourth-lengths-lesson'
import {
  FOURTH_LENGTHS_GUIDED,
  fourthLengthsCheck,
  fourthLengthsPrompt,
  fourthLengthsSeries,
  fourthLengthsSolve,
} from '../../data/generate-fourth-lengths'
import { defineModule } from '../module-player/module-content'
import { FourthLengthsExercise } from './fourth-lengths-exercise/fourth-lengths-exercise'
import { AddScene } from './scenes/add-scene/add-scene'
import { ChooseScene } from './scenes/choose-scene/choose-scene'
import { CompareScene } from './scenes/compare-scene/compare-scene'
import { ComplexScene } from './scenes/complex-scene/complex-scene'
import { ConvertScene } from './scenes/convert-scene/convert-scene'
import { LadderScene } from './scenes/ladder-scene/ladder-scene'

/** Módulo 11 de 4.º: Medir longitudes. */
export const fourthLengthsModule = defineModule({
  steps: [
    { say: FOURTH_LENGTHS_SAY.ladder, Scene: LadderScene },
    { say: FOURTH_LENGTHS_SAY.convert, Scene: ConvertScene },
    { say: FOURTH_LENGTHS_SAY.complex, Scene: ComplexScene },
    { say: FOURTH_LENGTHS_SAY.add, Scene: AddScene },
    { say: FOURTH_LENGTHS_SAY.choose, Scene: ChooseScene },
    { say: FOURTH_LENGTHS_SAY.compare, Scene: CompareScene },
  ],
  guided: FOURTH_LENGTHS_GUIDED,
  series: fourthLengthsSeries,
  prompt: fourthLengthsPrompt,
  check: fourthLengthsCheck,
  solve: fourthLengthsSolve,
  Exercise: FourthLengthsExercise,
})
