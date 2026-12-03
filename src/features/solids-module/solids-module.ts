import { SOLIDS_GUIDED, solidsCheck, solidsPrompt, solidsSeries, solidsSolve } from '../../data/generate-solids'
import { SOLIDS_SAY } from '../../data/solids-lesson'
import { defineModule } from '../module-player/module-content'
import { BodiesScene } from './scenes/bodies-scene/bodies-scene'
import { FoldScene } from './scenes/fold-scene/fold-scene'
import { PartsScene } from './scenes/parts-scene/parts-scene'
import { PrismsScene } from './scenes/prisms-scene/prisms-scene'
import { PyramidsScene } from './scenes/pyramids-scene/pyramids-scene'
import { RoundScene } from './scenes/round-scene/round-scene'
import { SolidsExercise } from './solids-exercise/solids-exercise'

/** Módulo 12 de 3.º: Cuerpos geométricos. */
export const solidsModule = defineModule({
  steps: [
    { say: SOLIDS_SAY.bodies, Scene: BodiesScene },
    { say: SOLIDS_SAY.parts, Scene: PartsScene },
    { say: SOLIDS_SAY.prisms, Scene: PrismsScene },
    { say: SOLIDS_SAY.pyramids, Scene: PyramidsScene },
    { say: SOLIDS_SAY.round, Scene: RoundScene },
    { say: SOLIDS_SAY.fold, Scene: FoldScene },
  ],
  guided: SOLIDS_GUIDED,
  series: solidsSeries,
  prompt: solidsPrompt,
  check: solidsCheck,
  solve: solidsSolve,
  Exercise: SolidsExercise,
})
