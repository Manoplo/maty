import { FIRST_GROUPS_SAY } from '../../data/first-groups-lesson'
import {
  FIRST_GROUPS_GUIDED,
  firstGroupsCheck,
  firstGroupsPrompt,
  firstGroupsSeries,
  firstGroupsSolve,
} from '../../data/generate-first-groups'
import { defineModule } from '../module-player/module-content'
import { FirstGroupsExercise } from './first-groups-exercise/first-groups-exercise'
import { ArrayScene } from './scenes/array-scene/array-scene'
import { FivesScene } from './scenes/fives-scene/fives-scene'
import { GroupsOfScene } from './scenes/groups-of-scene/groups-of-scene'
import { GroupsScene } from './scenes/groups-scene/groups-scene'
import { ShareScene } from './scenes/share-scene/share-scene'
import { TimesScene } from './scenes/times-scene/times-scene'
import { TwosScene } from './scenes/twos-scene/twos-scene'

/** Módulo 5 de 1.º: Sumar igual y repartir. */
export const firstGroupsModule = defineModule({
  steps: [
    { say: FIRST_GROUPS_SAY.groups, Scene: GroupsScene },
    { say: FIRST_GROUPS_SAY.times, Scene: TimesScene },
    { say: FIRST_GROUPS_SAY.array, Scene: ArrayScene },
    { say: FIRST_GROUPS_SAY.twos, Scene: TwosScene },
    { say: FIRST_GROUPS_SAY.fives, Scene: FivesScene },
    { say: FIRST_GROUPS_SAY.share, Scene: ShareScene },
    { say: FIRST_GROUPS_SAY.groups2, Scene: GroupsOfScene },
  ],
  guided: FIRST_GROUPS_GUIDED,
  series: firstGroupsSeries,
  prompt: firstGroupsPrompt,
  check: firstGroupsCheck,
  solve: firstGroupsSolve,
  Exercise: FirstGroupsExercise,
})
