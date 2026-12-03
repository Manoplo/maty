import {
  FRACTIONS_GUIDED,
  fractionsCheck,
  fractionsPrompt,
  fractionsSeries,
  fractionsSolve,
} from '../../data/generate-fractions'
import { FRACTIONS_SAY } from '../../data/fractions-lesson'
import { defineModule } from '../module-player/module-content'
import { FractionsExercise } from './fractions-exercise/fractions-exercise'
import { CompareScene } from './scenes/compare-scene/compare-scene'
import { HalvesScene } from './scenes/halves-scene/halves-scene'
import { NamesScene } from './scenes/names-scene/names-scene'
import { OperationScene } from './scenes/operation-scene/operation-scene'
import { QuantityScene } from './scenes/quantity-scene/quantity-scene'
import { TermsScene } from './scenes/terms-scene/terms-scene'
import { WholeScene } from './scenes/whole-scene/whole-scene'

/** Módulo 13 de 3.º: Mitades y fracciones. */
export const fractionsModule = defineModule({
  steps: [
    { say: FRACTIONS_SAY.halves, Scene: HalvesScene },
    { say: FRACTIONS_SAY.names, Scene: NamesScene },
    { say: FRACTIONS_SAY.terms, Scene: TermsScene },
    { say: FRACTIONS_SAY.whole, Scene: WholeScene },
    { say: FRACTIONS_SAY.compare, Scene: CompareScene },
    { say: FRACTIONS_SAY.quantity, Scene: QuantityScene },
    { say: FRACTIONS_SAY.operation, Scene: OperationScene },
  ],
  guided: FRACTIONS_GUIDED,
  series: fractionsSeries,
  prompt: fractionsPrompt,
  check: fractionsCheck,
  solve: fractionsSolve,
  Exercise: FractionsExercise,
})
