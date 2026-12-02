import {
  SHAPES_GUIDED,
  shapesCheck,
  shapesPrompt,
  shapesSeries,
  shapesSolve,
} from '../../data/generate-shapes'
import { SHAPES_SAY } from '../../data/shapes-lesson'
import { defineModule } from '../module-player/module-content'
import { AreaScene } from './scenes/area-scene/area-scene'
import { NamesScene } from './scenes/names-scene/names-scene'
import { PartsScene } from './scenes/parts-scene/parts-scene'
import { PerimeterScene } from './scenes/perimeter-scene/perimeter-scene'
import { PolygonsScene } from './scenes/polygons-scene/polygons-scene'
import { RectanglesScene } from './scenes/rectangles-scene/rectangles-scene'
import { ShapesExercise } from './shapes-exercise/shapes-exercise'

/** Módulo 8 de 3.º: Figuras planas. */
export const shapesModule = defineModule({
  steps: [
    { say: SHAPES_SAY.polygons, Scene: PolygonsScene },
    { say: SHAPES_SAY.names, Scene: NamesScene },
    { say: SHAPES_SAY.parts, Scene: PartsScene },
    { say: SHAPES_SAY.rectangles, Scene: RectanglesScene },
    { say: SHAPES_SAY.perimeter, Scene: PerimeterScene },
    { say: SHAPES_SAY.area, Scene: AreaScene },
  ],
  guided: SHAPES_GUIDED,
  series: shapesSeries,
  prompt: shapesPrompt,
  check: shapesCheck,
  solve: shapesSolve,
  Exercise: ShapesExercise,
})
