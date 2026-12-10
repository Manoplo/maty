import { FIRST_SUMS_SAY } from '../../data/first-sums-lesson'
import {
  FIRST_SUMS_GUIDED,
  firstSumsCheck,
  firstSumsPrompt,
  firstSumsSeries,
  firstSumsSolve,
} from '../../data/generate-first-sums'
import { defineModule } from '../module-player/module-content'
import { FirstSumsExercise } from './first-sums-exercise/first-sums-exercise'
import { JoinScene } from './scenes/join-scene/join-scene'
import { LineScene } from './scenes/line-scene/line-scene'
import { MinusSignScene } from './scenes/minus-sign-scene/minus-sign-scene'
import { ProblemScene } from './scenes/problem-scene/problem-scene'
import { RemoveScene } from './scenes/remove-scene/remove-scene'
import { SumSignScene } from './scenes/sum-sign-scene/sum-sign-scene'
import { SwapScene } from './scenes/swap-scene/swap-scene'

/** Módulo 2 de 1.º: Sumar y restar hasta 9. */
export const firstSumsModule = defineModule({
  steps: [
    { say: FIRST_SUMS_SAY.join, Scene: JoinScene },
    { say: FIRST_SUMS_SAY.sumSign, Scene: SumSignScene },
    { say: FIRST_SUMS_SAY.remove, Scene: RemoveScene },
    { say: FIRST_SUMS_SAY.minusSign, Scene: MinusSignScene },
    { say: FIRST_SUMS_SAY.swap, Scene: SwapScene },
    { say: FIRST_SUMS_SAY.line, Scene: LineScene },
    { say: FIRST_SUMS_SAY.problem, Scene: ProblemScene },
  ],
  guided: FIRST_SUMS_GUIDED,
  series: firstSumsSeries,
  prompt: firstSumsPrompt,
  check: firstSumsCheck,
  solve: firstSumsSolve,
  Exercise: FirstSumsExercise,
})
