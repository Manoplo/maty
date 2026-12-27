import { FOURTH_TIME_SAY } from '../../data/fourth-time-lesson'
import {
  FOURTH_TIME_GUIDED,
  fourthTimeCheck,
  fourthTimePrompt,
  fourthTimeSeries,
  fourthTimeSolve,
} from '../../data/generate-fourth-time'
import { defineModule } from '../module-player/module-content'
import { FourthTimeExercise } from './fourth-time-exercise/fourth-time-exercise'
import { AgesScene } from './scenes/ages-scene/ages-scene'
import { AmPmScene } from './scenes/am-pm-scene/am-pm-scene'
import { CalendarScene } from './scenes/calendar-scene/calendar-scene'
import { ClockScene } from './scenes/clock-scene/clock-scene'
import { ComplexScene } from './scenes/complex-scene/complex-scene'
import { IntervalScene } from './scenes/interval-scene/interval-scene'
import { UnitsScene } from './scenes/units-scene/units-scene'

/** Módulo 10 de 4.º: La medida del tiempo. */
export const fourthTimeModule = defineModule({
  steps: [
    { say: FOURTH_TIME_SAY.clock, Scene: ClockScene },
    { say: FOURTH_TIME_SAY.ampm, Scene: AmPmScene },
    { say: FOURTH_TIME_SAY.units, Scene: UnitsScene },
    { say: FOURTH_TIME_SAY.complex, Scene: ComplexScene },
    { say: FOURTH_TIME_SAY.interval, Scene: IntervalScene },
    { say: FOURTH_TIME_SAY.calendar, Scene: CalendarScene },
    { say: FOURTH_TIME_SAY.ages, Scene: AgesScene },
  ],
  guided: FOURTH_TIME_GUIDED,
  series: fourthTimeSeries,
  prompt: fourthTimePrompt,
  check: fourthTimeCheck,
  solve: fourthTimeSolve,
  Exercise: FourthTimeExercise,
})
