import { FOURTH_FRACTIONS_SAY } from '../../data/fourth-fractions-lesson'
import {
  FOURTH_FRACTIONS_GUIDED,
  fourthFractionsCheck,
  fourthFractionsPrompt,
  fourthFractionsSeries,
  fourthFractionsSolve,
} from '../../data/generate-fourth-fractions'
import { defineModule } from '../module-player/module-content'
import { FourthFractionsExercise } from './fourth-fractions-exercise/fourth-fractions-exercise'
import { CompareScene } from './scenes/compare-scene/compare-scene'
import { MixedScene } from './scenes/mixed-scene/mixed-scene'
import { ProperScene } from './scenes/proper-scene/proper-scene'
import { ReadScene } from './scenes/read-scene/read-scene'
import { TermsScene } from './scenes/terms-scene/terms-scene'
import { UnitScene } from './scenes/unit-scene/unit-scene'

/** Módulo 6 de 4.º: Fracciones. */
export const fourthFractionsModule = defineModule({
  steps: [
    { say: FOURTH_FRACTIONS_SAY.terms, Scene: TermsScene },
    { say: FOURTH_FRACTIONS_SAY.read, Scene: ReadScene },
    { say: FOURTH_FRACTIONS_SAY.compare, Scene: CompareScene },
    { say: FOURTH_FRACTIONS_SAY.unit, Scene: UnitScene },
    { say: FOURTH_FRACTIONS_SAY.proper, Scene: ProperScene },
    { say: FOURTH_FRACTIONS_SAY.mixed, Scene: MixedScene },
  ],
  guided: FOURTH_FRACTIONS_GUIDED,
  series: fourthFractionsSeries,
  prompt: fourthFractionsPrompt,
  check: fourthFractionsCheck,
  solve: fourthFractionsSolve,
  Exercise: FourthFractionsExercise,
})
