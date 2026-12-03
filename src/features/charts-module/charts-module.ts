import { CHARTS_GUIDED, chartsCheck, chartsPrompt, chartsSeries, chartsSolve } from '../../data/generate-charts'
import { CHARTS_SAY } from '../../data/charts-lesson'
import { defineModule } from '../module-player/module-content'
import { ChartsExercise } from './charts-exercise/charts-exercise'
import { BarsScene } from './scenes/bars-scene/bars-scene'
import { ChanceScene } from './scenes/chance-scene/chance-scene'
import { LikelyScene } from './scenes/likely-scene/likely-scene'
import { PictogramScene } from './scenes/pictogram-scene/pictogram-scene'
import { ReadingScene } from './scenes/reading-scene/reading-scene'
import { TableScene } from './scenes/table-scene/table-scene'

/** Módulo 14 de 3.º: Gráficos y azar. */
export const chartsModule = defineModule({
  steps: [
    { say: CHARTS_SAY.table, Scene: TableScene },
    { say: CHARTS_SAY.pictogram, Scene: PictogramScene },
    { say: CHARTS_SAY.bars, Scene: BarsScene },
    { say: CHARTS_SAY.reading, Scene: ReadingScene },
    { say: CHARTS_SAY.chance, Scene: ChanceScene },
    { say: CHARTS_SAY.likely, Scene: LikelyScene },
  ],
  guided: CHARTS_GUIDED,
  series: chartsSeries,
  prompt: chartsPrompt,
  check: chartsCheck,
  solve: chartsSolve,
  Exercise: ChartsExercise,
})
