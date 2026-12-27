import { FOURTH_AREAS_SAY } from '../../data/fourth-areas-lesson'
import {
  FOURTH_AREAS_GUIDED,
  fourthAreasCheck,
  fourthAreasPrompt,
  fourthAreasSeries,
  fourthAreasSolve,
} from '../../data/generate-fourth-areas'
import { defineModule } from '../module-player/module-content'
import { FourthAreasExercise } from './fourth-areas-exercise/fourth-areas-exercise'
import { AnglesScene } from './scenes/angles-scene/angles-scene'
import { GridScene } from './scenes/grid-scene/grid-scene'
import { OthersScene } from './scenes/others-scene/others-scene'
import { QuadsScene } from './scenes/quads-scene/quads-scene'
import { RectScene } from './scenes/rect-scene/rect-scene'
import { SidesScene } from './scenes/sides-scene/sides-scene'
import { TriangleScene } from './scenes/triangle-scene/triangle-scene'

/** Módulo 13 de 4.º: Triángulos, cuadriláteros y áreas. */
export const fourthAreasModule = defineModule({
  steps: [
    { say: FOURTH_AREAS_SAY.sides, Scene: SidesScene },
    { say: FOURTH_AREAS_SAY.angles, Scene: AnglesScene },
    { say: FOURTH_AREAS_SAY.quads, Scene: QuadsScene },
    { say: FOURTH_AREAS_SAY.grid, Scene: GridScene },
    { say: FOURTH_AREAS_SAY.rect, Scene: RectScene },
    { say: FOURTH_AREAS_SAY.triangle, Scene: TriangleScene },
    { say: FOURTH_AREAS_SAY.others, Scene: OthersScene },
  ],
  guided: FOURTH_AREAS_GUIDED,
  series: fourthAreasSeries,
  prompt: fourthAreasPrompt,
  check: fourthAreasCheck,
  solve: fourthAreasSolve,
  Exercise: FourthAreasExercise,
})
