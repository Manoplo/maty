import { FIRST_NUMBERS_SAY } from '../../data/first-numbers-lesson'
import {
  FIRST_NUMBERS_GUIDED,
  firstNumbersCheck,
  firstNumbersPrompt,
  firstNumbersSeries,
  firstNumbersSolve,
} from '../../data/generate-first-numbers'
import { defineModule } from '../module-player/module-content'
import { FirstNumbersExercise } from './first-numbers-exercise/first-numbers-exercise'
import { CompareScene } from './scenes/compare-scene/compare-scene'
import { CountScene } from './scenes/count-scene/count-scene'
import { DigitsScene } from './scenes/digits-scene/digits-scene'
import { NeighborScene } from './scenes/neighbor-scene/neighbor-scene'
import { OrderScene } from './scenes/order-scene/order-scene'
import { OrdinalScene } from './scenes/ordinal-scene/ordinal-scene'

/** Módulo 1 de 1.º: Los números hasta el 9. */
export const firstNumbersModule = defineModule({
  steps: [
    { say: FIRST_NUMBERS_SAY.count, Scene: CountScene },
    { say: FIRST_NUMBERS_SAY.digits, Scene: DigitsScene },
    { say: FIRST_NUMBERS_SAY.neighbor, Scene: NeighborScene },
    { say: FIRST_NUMBERS_SAY.compare, Scene: CompareScene },
    { say: FIRST_NUMBERS_SAY.order, Scene: OrderScene },
    { say: FIRST_NUMBERS_SAY.ordinal, Scene: OrdinalScene },
  ],
  guided: FIRST_NUMBERS_GUIDED,
  series: firstNumbersSeries,
  prompt: firstNumbersPrompt,
  check: firstNumbersCheck,
  solve: firstNumbersSolve,
  Exercise: FirstNumbersExercise,
})
