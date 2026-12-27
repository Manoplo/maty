import { FOURTH_PRODUCTS_SAY } from '../../data/fourth-products-lesson'
import {
  FOURTH_PRODUCTS_GUIDED,
  fourthProductsCheck,
  fourthProductsPrompt,
  fourthProductsSeries,
  fourthProductsSolve,
} from '../../data/generate-fourth-products'
import { defineModule } from '../module-player/module-content'
import { FourthProductsExercise } from './fourth-products-exercise/fourth-products-exercise'
import { OneDigitScene } from './scenes/one-digit-scene/one-digit-scene'
import { ProblemScene } from './scenes/problem-scene/problem-scene'
import { PropertiesScene } from './scenes/properties-scene/properties-scene'
import { TermsScene } from './scenes/terms-scene/terms-scene'
import { TwoDigitsScene } from './scenes/two-digits-scene/two-digits-scene'
import { ZerosScene } from './scenes/zeros-scene/zeros-scene'

/** Módulo 3 de 4.º: La multiplicación. */
export const fourthProductsModule = defineModule({
  steps: [
    { say: FOURTH_PRODUCTS_SAY.terms, Scene: TermsScene },
    { say: FOURTH_PRODUCTS_SAY.oneDigit, Scene: OneDigitScene },
    { say: FOURTH_PRODUCTS_SAY.twoDigits, Scene: TwoDigitsScene },
    { say: FOURTH_PRODUCTS_SAY.zeros, Scene: ZerosScene },
    { say: FOURTH_PRODUCTS_SAY.properties, Scene: PropertiesScene },
    { say: FOURTH_PRODUCTS_SAY.problem, Scene: ProblemScene },
  ],
  guided: FOURTH_PRODUCTS_GUIDED,
  series: fourthProductsSeries,
  prompt: fourthProductsPrompt,
  check: fourthProductsCheck,
  solve: fourthProductsSolve,
  fact: (e) => {
    const exercise = e as { kind: string; a: number; b: number }
    return exercise.kind === 'table' ? [exercise.a, exercise.b] : null
  },
  Exercise: FourthProductsExercise,
})
