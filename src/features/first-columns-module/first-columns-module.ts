import { FIRST_COLUMNS_SAY } from '../../data/first-columns-lesson'
import {
  FIRST_COLUMNS_GUIDED,
  firstColumnsCheck,
  firstColumnsPrompt,
  firstColumnsSeries,
  firstColumnsSolve,
  type FirstColumnsAnswer,
  type FirstColumnsExercise as Data,
} from '../../data/generate-first-columns'
import type { SubtractionMethod } from '../../lib/account-session'
import { defineModule } from '../module-player/module-content'
import { FirstColumnsExercise } from './first-columns-exercise/first-columns-exercise'
import { AddScene } from './scenes/add-scene/add-scene'
import { BorrowScene } from './scenes/borrow-scene/borrow-scene'
import { CarryScene } from './scenes/carry-scene/carry-scene'
import { ColumnScene } from './scenes/column-scene/column-scene'
import { MentalScene } from './scenes/mental-scene/mental-scene'
import { ProblemScene } from './scenes/problem-scene/problem-scene'
import { SubtractScene } from './scenes/subtract-scene/subtract-scene'

const STEPS = [
  { say: FIRST_COLUMNS_SAY.add, Scene: AddScene },
  { say: FIRST_COLUMNS_SAY.column, Scene: ColumnScene },
  { say: FIRST_COLUMNS_SAY.carry, Scene: CarryScene },
  { say: FIRST_COLUMNS_SAY.subtract, Scene: SubtractScene },
  { say: FIRST_COLUMNS_SAY.borrow, Scene: BorrowScene },
  { say: FIRST_COLUMNS_SAY.mental, Scene: MentalScene },
  { say: FIRST_COLUMNS_SAY.problem, Scene: ProblemScene },
]

/** Módulo 4 de 1.º: Sumas y restas hasta 99. `method` es cómo resta el perfil. */
export function firstColumnsModule(method: SubtractionMethod) {
  const withMethod = (exercise: Data) => ({ ...exercise, method })
  return defineModule<ReturnType<typeof withMethod>, FirstColumnsAnswer>({
    steps: STEPS,
    guided: FIRST_COLUMNS_GUIDED.map(({ exercise, hint }) => ({ exercise: withMethod(exercise), hint })),
    series: (seed) => firstColumnsSeries(seed).map(withMethod),
    prompt: firstColumnsPrompt,
    check: firstColumnsCheck,
    solve: (exercise) => firstColumnsSolve(exercise, exercise.method),
    Exercise: FirstColumnsExercise,
    usesSubtractionMethod: true,
  })
}
