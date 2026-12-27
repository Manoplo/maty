import { FOURTH_GEOMETRY_SAY } from '../../data/fourth-geometry-lesson'
import {
  FOURTH_GEOMETRY_GUIDED,
  fourthGeometryCheck,
  fourthGeometryPrompt,
  fourthGeometrySeries,
  fourthGeometrySolve,
} from '../../data/generate-fourth-geometry'
import { defineModule } from '../module-player/module-content'
import { FourthGeometryExercise } from './fourth-geometry-exercise/fourth-geometry-exercise'
import { CircleScene } from './scenes/circle-scene/circle-scene'
import { PartsScene } from './scenes/parts-scene/parts-scene'
import { ProtractorScene } from './scenes/protractor-scene/protractor-scene'
import { RadiusScene } from './scenes/radius-scene/radius-scene'
import { RegularScene } from './scenes/regular-scene/regular-scene'
import { RelationScene } from './scenes/relation-scene/relation-scene'

/** Módulo 9 de 4.º: Rectas, polígonos y circunferencia. */
export const fourthGeometryModule = defineModule({
  steps: [
    { say: FOURTH_GEOMETRY_SAY.relation, Scene: RelationScene },
    { say: FOURTH_GEOMETRY_SAY.protractor, Scene: ProtractorScene },
    { say: FOURTH_GEOMETRY_SAY.regular, Scene: RegularScene },
    { say: FOURTH_GEOMETRY_SAY.circle, Scene: CircleScene },
    { say: FOURTH_GEOMETRY_SAY.radius, Scene: RadiusScene },
    { say: FOURTH_GEOMETRY_SAY.parts, Scene: PartsScene },
  ],
  guided: FOURTH_GEOMETRY_GUIDED,
  series: fourthGeometrySeries,
  prompt: fourthGeometryPrompt,
  check: fourthGeometryCheck,
  solve: fourthGeometrySolve,
  Exercise: FourthGeometryExercise,
})
