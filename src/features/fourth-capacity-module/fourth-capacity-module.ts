import { FOURTH_CAPACITY_SAY } from '../../data/fourth-capacity-lesson'
import {
  FOURTH_CAPACITY_GUIDED,
  fourthCapacityCheck,
  fourthCapacityPrompt,
  fourthCapacitySeries,
  fourthCapacitySolve,
} from '../../data/generate-fourth-capacity'
import { defineModule } from '../module-player/module-content'
import { FourthCapacityExercise } from './fourth-capacity-exercise/fourth-capacity-exercise'
import { AddScene } from './scenes/add-scene/add-scene'
import { ChooseScene } from './scenes/choose-scene/choose-scene'
import { ComplexScene } from './scenes/complex-scene/complex-scene'
import { ConvertScene } from './scenes/convert-scene/convert-scene'
import { EqualScene } from './scenes/equal-scene/equal-scene'
import { LadderScene } from './scenes/ladder-scene/ladder-scene'

/** Módulo 12 de 4.º: Capacidad y masa. */
export const fourthCapacityModule = defineModule({
  steps: [
    { say: FOURTH_CAPACITY_SAY.ladder, Scene: LadderScene },
    { say: FOURTH_CAPACITY_SAY.equal, Scene: EqualScene },
    { say: FOURTH_CAPACITY_SAY.convert, Scene: ConvertScene },
    { say: FOURTH_CAPACITY_SAY.complex, Scene: ComplexScene },
    { say: FOURTH_CAPACITY_SAY.choose, Scene: ChooseScene },
    { say: FOURTH_CAPACITY_SAY.add, Scene: AddScene },
  ],
  guided: FOURTH_CAPACITY_GUIDED,
  series: fourthCapacitySeries,
  prompt: fourthCapacityPrompt,
  check: fourthCapacityCheck,
  solve: fourthCapacitySolve,
  Exercise: FourthCapacityExercise,
})
