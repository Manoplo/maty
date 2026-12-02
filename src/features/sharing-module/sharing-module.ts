import {
  SHARING_GUIDED,
  sharingCheck,
  sharingPrompt,
  sharingSeries,
  sharingSolve,
} from '../../data/generate-sharing'
import { SHARING_SAY } from '../../data/sharing-lesson'
import { defineModule } from '../module-player/module-content'
import { BunchesScene } from './scenes/bunches-scene/bunches-scene'
import { DealScene } from './scenes/deal-scene/deal-scene'
import { InverseScene } from './scenes/inverse-scene/inverse-scene'
import { TermsScene } from './scenes/terms-scene/terms-scene'
import { WriteScene } from './scenes/write-scene/write-scene'
import { SharingExercise } from './sharing-exercise/sharing-exercise'

/** Módulo 6 de 3.º: Dividir es repartir. */
export const sharingModule = defineModule({
  steps: [
    { say: SHARING_SAY.deal, Scene: DealScene },
    { say: SHARING_SAY.write, Scene: WriteScene },
    { say: SHARING_SAY.terms, Scene: TermsScene },
    { say: SHARING_SAY.bunches, Scene: BunchesScene },
    { say: SHARING_SAY.inverse, Scene: InverseScene },
  ],
  guided: SHARING_GUIDED,
  series: sharingSeries,
  prompt: sharingPrompt,
  check: sharingCheck,
  solve: sharingSolve,
  Exercise: SharingExercise,
})
