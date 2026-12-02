import {
  DIVISIONS_GUIDED,
  divisionsCheck,
  divisionsPrompt,
  divisionsSeries,
  divisionsSolve,
} from '../../data/generate-divisions'
import { DIVISIONS_SAY } from '../../data/divisions-lesson'
import { defineModule } from '../module-player/module-content'
import { DivisionsExercise } from './divisions-exercise/divisions-exercise'
import { ExactScene } from './scenes/exact-scene/exact-scene'
import { HalfScene } from './scenes/half-scene/half-scene'
import { LongScene } from './scenes/long-scene/long-scene'
import { PartsScene } from './scenes/parts-scene/parts-scene'
import { ProofScene } from './scenes/proof-scene/proof-scene'
import { RemainderScene } from './scenes/remainder-scene/remainder-scene'
import { ShortScene } from './scenes/short-scene/short-scene'

/** Módulo 7 de 3.º: Practicar la división. */
export const divisionsModule = defineModule({
  steps: [
    { say: DIVISIONS_SAY.remainder, Scene: RemainderScene },
    { say: DIVISIONS_SAY.exact, Scene: ExactScene },
    { say: DIVISIONS_SAY.parts, Scene: PartsScene },
    { say: DIVISIONS_SAY.short, Scene: ShortScene },
    { say: DIVISIONS_SAY.long, Scene: LongScene },
    { say: DIVISIONS_SAY.proof, Scene: ProofScene },
    { say: DIVISIONS_SAY.half, Scene: HalfScene },
  ],
  guided: DIVISIONS_GUIDED,
  series: divisionsSeries,
  prompt: divisionsPrompt,
  check: divisionsCheck,
  solve: divisionsSolve,
  Exercise: DivisionsExercise,
})
