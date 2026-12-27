import { FOURTH_SOLIDS_SAY } from '../../data/fourth-solids-lesson'
import {
  FOURTH_SOLIDS_GUIDED,
  fourthSolidsCheck,
  fourthSolidsPrompt,
  fourthSolidsSeries,
  fourthSolidsSolve,
} from '../../data/generate-fourth-solids'
import { defineModule } from '../module-player/module-content'
import { FourthSolidsExercise } from './fourth-solids-exercise/fourth-solids-exercise'
import { FoldScene } from './scenes/fold-scene/fold-scene'
import { GeneralScene } from './scenes/general-scene/general-scene'
import { PartsScene } from './scenes/parts-scene/parts-scene'
import { PolygonsScene } from './scenes/polygons-scene/polygons-scene'
import { PrismsScene } from './scenes/prisms-scene/prisms-scene'
import { PyramidsScene } from './scenes/pyramids-scene/pyramids-scene'
import { RoundScene } from './scenes/round-scene/round-scene'

/** Módulo 14 de 4.º: Cuerpos geométricos. */
export const fourthSolidsModule = defineModule({
  steps: [
    { say: FOURTH_SOLIDS_SAY.parts, Scene: PartsScene },
    { say: FOURTH_SOLIDS_SAY.prisms, Scene: PrismsScene },
    { say: FOURTH_SOLIDS_SAY.pyramids, Scene: PyramidsScene },
    { say: FOURTH_SOLIDS_SAY.round, Scene: RoundScene },
    { say: FOURTH_SOLIDS_SAY.polygons, Scene: PolygonsScene },
    { say: FOURTH_SOLIDS_SAY.general, Scene: GeneralScene },
    { say: FOURTH_SOLIDS_SAY.fold, Scene: FoldScene },
  ],
  guided: FOURTH_SOLIDS_GUIDED,
  series: fourthSolidsSeries,
  prompt: fourthSolidsPrompt,
  check: fourthSolidsCheck,
  solve: fourthSolidsSolve,
  Exercise: FourthSolidsExercise,
})
