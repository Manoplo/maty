import { FIRST_TENS_SAY } from '../../data/first-tens-lesson'
import {
  FIRST_TENS_GUIDED,
  firstTensCheck,
  firstTensPrompt,
  firstTensSeries,
  firstTensSolve,
} from '../../data/generate-first-tens'
import { defineModule } from '../module-player/module-content'
import { FirstTensExercise } from './first-tens-exercise/first-tens-exercise'
import { CompareScene } from './scenes/compare-scene/compare-scene'
import { DecomposeScene } from './scenes/decompose-scene/decompose-scene'
import { GroupScene } from './scenes/group-scene/group-scene'
import { NeighborScene } from './scenes/neighbor-scene/neighbor-scene'
import { ParityScene } from './scenes/parity-scene/parity-scene'
import { PlaceScene } from './scenes/place-scene/place-scene'
import { TensScene } from './scenes/tens-scene/tens-scene'

/** Módulo 3 de 1.º: Los números hasta el 99. */
export const firstTensModule = defineModule({
  steps: [
    { say: FIRST_TENS_SAY.group, Scene: GroupScene },
    { say: FIRST_TENS_SAY.place, Scene: PlaceScene },
    { say: FIRST_TENS_SAY.decompose, Scene: DecomposeScene },
    { say: FIRST_TENS_SAY.tens, Scene: TensScene },
    { say: FIRST_TENS_SAY.neighbor, Scene: NeighborScene },
    { say: FIRST_TENS_SAY.compare, Scene: CompareScene },
    { say: FIRST_TENS_SAY.parity, Scene: ParityScene },
  ],
  guided: FIRST_TENS_GUIDED,
  series: firstTensSeries,
  prompt: firstTensPrompt,
  check: firstTensCheck,
  solve: firstTensSolve,
  Exercise: FirstTensExercise,
})
