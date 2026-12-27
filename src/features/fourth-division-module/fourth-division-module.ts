import { FOURTH_DIVISION_SAY } from '../../data/fourth-division-lesson'
import {
  FOURTH_DIVISION_GUIDED,
  fourthDivisionCheck,
  fourthDivisionPrompt,
  fourthDivisionSeries,
  fourthDivisionSolve,
} from '../../data/generate-fourth-division'
import { defineModule } from '../module-player/module-content'
import { FourthDivisionExercise } from './fourth-division-exercise/fourth-division-exercise'
import { InverseScene } from './scenes/inverse-scene/inverse-scene'
import { OneDigitScene } from './scenes/one-digit-scene/one-digit-scene'
import { ProofScene } from './scenes/proof-scene/proof-scene'
import { TensScene } from './scenes/tens-scene/tens-scene'
import { TermsScene } from './scenes/terms-scene/terms-scene'
import { TwoDigitsScene } from './scenes/two-digits-scene/two-digits-scene'
import { ZerosScene } from './scenes/zeros-scene/zeros-scene'

/** Módulo 5 de 4.º: La división. */
export const fourthDivisionModule = defineModule({
  steps: [
    { say: FOURTH_DIVISION_SAY.terms, Scene: TermsScene },
    { say: FOURTH_DIVISION_SAY.inverse, Scene: InverseScene },
    { say: FOURTH_DIVISION_SAY.oneDigit, Scene: OneDigitScene },
    { say: FOURTH_DIVISION_SAY.twoDigits, Scene: TwoDigitsScene },
    { say: FOURTH_DIVISION_SAY.zeros, Scene: ZerosScene },
    { say: FOURTH_DIVISION_SAY.tens, Scene: TensScene },
    { say: FOURTH_DIVISION_SAY.proof, Scene: ProofScene },
  ],
  guided: FOURTH_DIVISION_GUIDED,
  series: fourthDivisionSeries,
  prompt: fourthDivisionPrompt,
  check: fourthDivisionCheck,
  solve: fourthDivisionSolve,
  Exercise: FourthDivisionExercise,
})
