import { FIRST_SPACE_SAY } from '../../data/first-space-lesson'
import {
  FIRST_SPACE_GUIDED,
  firstSpaceCheck,
  firstSpacePrompt,
  firstSpaceSeries,
  firstSpaceSolve,
} from '../../data/generate-first-space'
import { defineModule } from '../module-player/module-content'
import { FirstSpaceExercise } from './first-space-exercise/first-space-exercise'
import { DepthScene } from './scenes/depth-scene/depth-scene'
import { DistanceScene } from './scenes/distance-scene/distance-scene'
import { RegionScene } from './scenes/region-scene/region-scene'
import { RouteScene } from './scenes/route-scene/route-scene'
import { SideScene } from './scenes/side-scene/side-scene'
import { VerticalScene } from './scenes/vertical-scene/vertical-scene'

/** Módulo 7 de 1.º: Delante, detrás, cerca y lejos. */
export const firstSpaceModule = defineModule({
  steps: [
    { say: FIRST_SPACE_SAY.vertical, Scene: VerticalScene },
    { say: FIRST_SPACE_SAY.depth, Scene: DepthScene },
    { say: FIRST_SPACE_SAY.side, Scene: SideScene },
    { say: FIRST_SPACE_SAY.distance, Scene: DistanceScene },
    { say: FIRST_SPACE_SAY.region, Scene: RegionScene },
    { say: FIRST_SPACE_SAY.route, Scene: RouteScene },
  ],
  guided: FIRST_SPACE_GUIDED,
  series: firstSpaceSeries,
  prompt: firstSpacePrompt,
  check: firstSpaceCheck,
  solve: firstSpaceSolve,
  Exercise: FirstSpaceExercise,
})
