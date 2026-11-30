import {
  NUMBERS_GUIDED,
  numbersCheck,
  numbersPrompt,
  numbersSeries,
  numbersSolve,
} from '../../data/generate-numbers'
import { NUMBERS_SAY } from '../../data/numbers-lesson'
import { defineModule } from '../module-player/module-content'
import { NumbersExercise } from './numbers-exercise/numbers-exercise'
import { CompareScene } from './scenes/compare-scene/compare-scene'
import { GroupScene } from './scenes/group-scene/group-scene'
import { NeighborScene } from './scenes/neighbor-scene/neighbor-scene'
import { ParityScene } from './scenes/parity-scene/parity-scene'
import { PlaceScene } from './scenes/place-scene/place-scene'
import { ReadScene } from './scenes/read-scene/read-scene'
import { RoundScene } from './scenes/round-scene/round-scene'

/** Módulo 1 de 3.º: Números hasta el 9.999. */
export const numbersModule = defineModule({
  steps: [
    { say: NUMBERS_SAY.group, Scene: GroupScene },
    { say: NUMBERS_SAY.place, Scene: PlaceScene },
    { say: NUMBERS_SAY.read, Scene: ReadScene },
    { say: NUMBERS_SAY.neighbor, Scene: NeighborScene },
    { say: NUMBERS_SAY.parity, Scene: ParityScene },
    { say: NUMBERS_SAY.compare, Scene: CompareScene },
    { say: NUMBERS_SAY.round, Scene: RoundScene },
  ],
  guided: NUMBERS_GUIDED,
  series: numbersSeries,
  prompt: numbersPrompt,
  check: numbersCheck,
  solve: numbersSolve,
  Exercise: NumbersExercise,
})
