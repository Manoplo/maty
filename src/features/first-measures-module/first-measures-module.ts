import { FIRST_MEASURES_SAY } from '../../data/first-measures-lesson'
import {
  FIRST_MEASURES_GUIDED,
  firstMeasuresCheck,
  firstMeasuresPrompt,
  firstMeasuresSeries,
  firstMeasuresSolve,
} from '../../data/generate-first-measures'
import { defineModule } from '../module-player/module-content'
import { FirstMeasuresExercise } from './first-measures-exercise/first-measures-exercise'
import { CapacityScene } from './scenes/capacity-scene/capacity-scene'
import { HalfScene } from './scenes/half-scene/half-scene'
import { LengthsScene } from './scenes/lengths-scene/lengths-scene'
import { MeasureScene } from './scenes/measure-scene/measure-scene'
import { SizesScene } from './scenes/sizes-scene/sizes-scene'
import { WeightScene } from './scenes/weight-scene/weight-scene'

/** Módulo 6 de 1.º: Medir y comparar. */
export const firstMeasuresModule = defineModule({
  steps: [
    { say: FIRST_MEASURES_SAY.sizes, Scene: SizesScene },
    { say: FIRST_MEASURES_SAY.lengths, Scene: LengthsScene },
    { say: FIRST_MEASURES_SAY.half, Scene: HalfScene },
    { say: FIRST_MEASURES_SAY.measure, Scene: MeasureScene },
    { say: FIRST_MEASURES_SAY.capacity, Scene: CapacityScene },
    { say: FIRST_MEASURES_SAY.weight, Scene: WeightScene },
  ],
  guided: FIRST_MEASURES_GUIDED,
  series: firstMeasuresSeries,
  prompt: firstMeasuresPrompt,
  check: firstMeasuresCheck,
  solve: firstMeasuresSolve,
  Exercise: FirstMeasuresExercise,
})
