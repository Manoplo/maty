import {
  GEOMETRY_GUIDED,
  geometryCheck,
  geometryPrompt,
  geometrySeries,
  geometrySolve,
} from '../../data/generate-geometry'
import { GEOMETRY_SAY } from '../../data/geometry-lesson'
import { defineModule } from '../module-player/module-content'
import { LinesExercise } from './lines-exercise/lines-exercise'
import { AnglesScene } from './scenes/angles-scene/angles-scene'
import { GridScene } from './scenes/grid-scene/grid-scene'
import { LinesScene } from './scenes/lines-scene/lines-scene'
import { PartsScene } from './scenes/parts-scene/parts-scene'
import { RelationsScene } from './scenes/relations-scene/relations-scene'
import { ShapesScene } from './scenes/shapes-scene/shapes-scene'
import { SymmetryScene } from './scenes/symmetry-scene/symmetry-scene'

/** Módulo 3 de 3.º: Rectas y ángulos. */
export const linesModule = defineModule({
  steps: [
    { say: GEOMETRY_SAY.shapes, Scene: ShapesScene },
    { say: GEOMETRY_SAY.lines, Scene: LinesScene },
    { say: GEOMETRY_SAY.relations, Scene: RelationsScene },
    { say: GEOMETRY_SAY.parts, Scene: PartsScene },
    { say: GEOMETRY_SAY.angles, Scene: AnglesScene },
    { say: GEOMETRY_SAY.grid, Scene: GridScene },
    { say: GEOMETRY_SAY.symmetry, Scene: SymmetryScene },
  ],
  guided: GEOMETRY_GUIDED,
  series: geometrySeries,
  prompt: geometryPrompt,
  check: geometryCheck,
  solve: geometrySolve,
  Exercise: LinesExercise,
})
