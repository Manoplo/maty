import { FOURTH_NUMBERS_SAY } from '../../data/fourth-numbers-lesson'
import {
  FOURTH_NUMBERS_GUIDED,
  fourthNumbersCheck,
  fourthNumbersPrompt,
  fourthNumbersSeries,
  fourthNumbersSolve,
} from '../../data/generate-fourth-numbers'
import { defineModule } from '../module-player/module-content'
import { FourthNumbersExercise } from './fourth-numbers-exercise/fourth-numbers-exercise'
import { CompareScene } from './scenes/compare-scene/compare-scene'
import { GroupScene } from './scenes/group-scene/group-scene'
import { NeighborScene } from './scenes/neighbor-scene/neighbor-scene'
import { OrdinalScene } from './scenes/ordinal-scene/ordinal-scene'
import { PlaceScene } from './scenes/place-scene/place-scene'
import { ReadScene } from './scenes/read-scene/read-scene'
import { RoundScene } from './scenes/round-scene/round-scene'

/** Módulo 1 de 4.º: Números de cinco cifras. */
export const fourthNumbersModule = defineModule({
  steps: [
    { say: FOURTH_NUMBERS_SAY.group, Scene: GroupScene },
    { say: FOURTH_NUMBERS_SAY.place, Scene: PlaceScene },
    { say: FOURTH_NUMBERS_SAY.read, Scene: ReadScene },
    { say: FOURTH_NUMBERS_SAY.neighbor, Scene: NeighborScene },
    { say: FOURTH_NUMBERS_SAY.compare, Scene: CompareScene },
    { say: FOURTH_NUMBERS_SAY.round, Scene: RoundScene },
    { say: FOURTH_NUMBERS_SAY.ordinal, Scene: OrdinalScene },
  ],
  guided: FOURTH_NUMBERS_GUIDED,
  series: fourthNumbersSeries,
  prompt: fourthNumbersPrompt,
  check: fourthNumbersCheck,
  solve: fourthNumbersSolve,
  Exercise: FourthNumbersExercise,
})
