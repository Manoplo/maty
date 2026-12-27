import { FOURTH_SUMS_SAY } from '../../data/fourth-sums-lesson'
import {
  FOURTH_SUMS_GUIDED,
  fourthSumsCheck,
  fourthSumsPrompt,
  fourthSumsSeries,
  fourthSumsSolve,
  type FourthSumsAnswer,
  type FourthSumsExercise as Data,
} from '../../data/generate-fourth-sums'
import type { SubtractionMethod } from '../../lib/account-session'
import { defineModule } from '../module-player/module-content'
import { FourthSumsExercise } from './fourth-sums-exercise/fourth-sums-exercise'
import { AddScene } from './scenes/add-scene/add-scene'
import { EstimateScene } from './scenes/estimate-scene/estimate-scene'
import { MentalScene } from './scenes/mental-scene/mental-scene'
import { ParenScene } from './scenes/paren-scene/paren-scene'
import { ProblemScene } from './scenes/problem-scene/problem-scene'
import { ProofScene } from './scenes/proof-scene/proof-scene'
import { SubtractScene } from './scenes/subtract-scene/subtract-scene'

const STEPS = [
  { say: FOURTH_SUMS_SAY.add, Scene: AddScene },
  { say: FOURTH_SUMS_SAY.subtract, Scene: SubtractScene },
  { say: FOURTH_SUMS_SAY.proof, Scene: ProofScene },
  { say: FOURTH_SUMS_SAY.paren, Scene: ParenScene },
  { say: FOURTH_SUMS_SAY.estimate, Scene: EstimateScene },
  { say: FOURTH_SUMS_SAY.mental, Scene: MentalScene },
  { say: FOURTH_SUMS_SAY.problem, Scene: ProblemScene },
]

/** Módulo 2 de 4.º: Sumas y restas grandes. `method` es cómo resta el perfil. */
export function fourthSumsModule(method: SubtractionMethod) {
  const withMethod = (exercise: Data) => ({ ...exercise, method })
  return defineModule<ReturnType<typeof withMethod>, FourthSumsAnswer>({
    steps: STEPS,
    guided: FOURTH_SUMS_GUIDED.map(({ exercise, hint }) => ({ exercise: withMethod(exercise), hint })),
    series: (seed) => fourthSumsSeries(seed).map(withMethod),
    prompt: fourthSumsPrompt,
    check: fourthSumsCheck,
    solve: (exercise) => fourthSumsSolve(exercise, exercise.method),
    Exercise: FourthSumsExercise,
    usesSubtractionMethod: true,
  })
}
