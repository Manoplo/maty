import {
  SUMS_GUIDED,
  sumsCheck,
  sumsPrompt,
  sumsSeries,
  sumsSolve,
  type SumsAnswer,
  type SumsExercise as Data,
} from '../../data/generate-sums'
import { SUMS_SAY } from '../../data/sums-lesson'
import type { SubtractionMethod } from '../../lib/account-session'
import { defineModule } from '../module-player/module-content'
import { AddScene } from './scenes/add-scene/add-scene'
import { CheckScene } from './scenes/check-scene/check-scene'
import { EstimateScene } from './scenes/estimate-scene/estimate-scene'
import { MentalScene } from './scenes/mental-scene/mental-scene'
import { ProblemScene } from './scenes/problem-scene/problem-scene'
import { RegroupScene } from './scenes/regroup-scene/regroup-scene'
import { SubtractScene } from './scenes/subtract-scene/subtract-scene'
import { SumsExercise } from './sums-exercise/sums-exercise'

const STEPS = [
  { say: SUMS_SAY.regroup, Scene: RegroupScene },
  { say: SUMS_SAY.add, Scene: AddScene },
  { say: SUMS_SAY.subtract, Scene: SubtractScene },
  { say: SUMS_SAY.proof, Scene: CheckScene },
  { say: SUMS_SAY.estimate, Scene: EstimateScene },
  { say: SUMS_SAY.mental, Scene: MentalScene },
  { say: SUMS_SAY.problem, Scene: ProblemScene },
]

/** Módulo 2 de 3.º: Sumas y restas. `method` es cómo resta el perfil. */
export function sumsModule(method: SubtractionMethod) {
  const withMethod = (exercise: Data) => ({ ...exercise, method })
  return defineModule<ReturnType<typeof withMethod>, SumsAnswer>({
    steps: STEPS,
    guided: SUMS_GUIDED.map(({ exercise, hint }) => ({ exercise: withMethod(exercise), hint })),
    series: (seed) => sumsSeries(seed).map(withMethod),
    prompt: sumsPrompt,
    check: sumsCheck,
    solve: (exercise) => sumsSolve(exercise, exercise.method),
    Exercise: SumsExercise,
    usesSubtractionMethod: true,
  })
}
