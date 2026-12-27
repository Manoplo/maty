import { FOURTH_STATS_SAY } from '../../data/fourth-stats-lesson'
import {
  FOURTH_STATS_GUIDED,
  fourthStatsCheck,
  fourthStatsPrompt,
  fourthStatsSeries,
  fourthStatsSolve,
} from '../../data/generate-fourth-stats'
import { defineModule } from '../module-player/module-content'
import { FourthStatsExercise } from './fourth-stats-exercise/fourth-stats-exercise'
import { BarsScene } from './scenes/bars-scene/bars-scene'
import { DifferenceScene } from './scenes/difference-scene/difference-scene'
import { DoubleScene } from './scenes/double-scene/double-scene'
import { PictogramScene } from './scenes/pictogram-scene/pictogram-scene'
import { TallyScene } from './scenes/tally-scene/tally-scene'
import { TypesScene } from './scenes/types-scene/types-scene'

/** Módulo 4 de 4.º: Tablas y gráficos. */
export const fourthStatsModule = defineModule({
  steps: [
    { say: FOURTH_STATS_SAY.tally, Scene: TallyScene },
    { say: FOURTH_STATS_SAY.types, Scene: TypesScene },
    { say: FOURTH_STATS_SAY.pictogram, Scene: PictogramScene },
    { say: FOURTH_STATS_SAY.bars, Scene: BarsScene },
    { say: FOURTH_STATS_SAY.difference, Scene: DifferenceScene },
    { say: FOURTH_STATS_SAY.double, Scene: DoubleScene },
  ],
  guided: FOURTH_STATS_GUIDED,
  series: fourthStatsSeries,
  prompt: fourthStatsPrompt,
  check: fourthStatsCheck,
  solve: fourthStatsSolve,
  Exercise: FourthStatsExercise,
})
