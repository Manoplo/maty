import {
  TABLES_GUIDED,
  tablesCheck,
  tablesFact,
  tablesPrompt,
  tablesSeries,
  tablesSolve,
} from '../../data/generate-tables'
import { TABLES_SAY } from '../../data/tables-lesson'
import { defineModule } from '../module-player/module-content'
import { ArrayScene } from './scenes/array-scene/array-scene'
import { GroupsScene } from './scenes/groups-scene/groups-scene'
import { JumpsScene } from './scenes/jumps-scene/jumps-scene'
import { TableScene } from './scenes/table-scene/table-scene'
import { TimesScene } from './scenes/times-scene/times-scene'
import { TricksScene } from './scenes/tricks-scene/tricks-scene'
import { TurnScene } from './scenes/turn-scene/turn-scene'
import { TablesExercise } from './tables-exercise/tables-exercise'

/** Módulo 4 de 3.º: Las tablas de multiplicar. */
export const tablesModule = defineModule({
  steps: [
    { say: TABLES_SAY.groups, Scene: GroupsScene },
    { say: TABLES_SAY.array, Scene: ArrayScene },
    { say: TABLES_SAY.turn, Scene: TurnScene },
    { say: TABLES_SAY.jumps, Scene: JumpsScene },
    { say: TABLES_SAY.tricks, Scene: TricksScene },
    { say: TABLES_SAY.times, Scene: TimesScene },
    { say: TABLES_SAY.table, Scene: TableScene },
  ],
  guided: TABLES_GUIDED,
  series: tablesSeries,
  prompt: tablesPrompt,
  check: tablesCheck,
  solve: tablesSolve,
  fact: tablesFact,
  Exercise: TablesExercise,
})
