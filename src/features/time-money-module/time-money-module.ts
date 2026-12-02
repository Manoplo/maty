import {
  TIME_MONEY_GUIDED,
  timeMoneyCheck,
  timeMoneyPrompt,
  timeMoneySeries,
  timeMoneySolve,
} from '../../data/generate-time-money'
import { TIME_MONEY_SAY } from '../../data/time-money-lesson'
import { defineModule } from '../module-player/module-content'
import { CalendarScene } from './scenes/calendar-scene/calendar-scene'
import { ChangeScene } from './scenes/change-scene/change-scene'
import { ClockScene } from './scenes/clock-scene/clock-scene'
import { CoinsScene } from './scenes/coins-scene/coins-scene'
import { HalfScene } from './scenes/half-scene/half-scene'
import { MinutesScene } from './scenes/minutes-scene/minutes-scene'
import { QuarterScene } from './scenes/quarter-scene/quarter-scene'
import { TimeMoneyExercise } from './time-money-exercise/time-money-exercise'

/** Módulo 11 de 3.º: El reloj y el dinero. */
export const timeMoneyModule = defineModule({
  steps: [
    { say: TIME_MONEY_SAY.clock, Scene: ClockScene },
    { say: TIME_MONEY_SAY.half, Scene: HalfScene },
    { say: TIME_MONEY_SAY.quarter, Scene: QuarterScene },
    { say: TIME_MONEY_SAY.minutes, Scene: MinutesScene },
    { say: TIME_MONEY_SAY.calendar, Scene: CalendarScene },
    { say: TIME_MONEY_SAY.coins, Scene: CoinsScene },
    { say: TIME_MONEY_SAY.change, Scene: ChangeScene },
  ],
  guided: TIME_MONEY_GUIDED,
  series: timeMoneySeries,
  prompt: timeMoneyPrompt,
  check: timeMoneyCheck,
  solve: timeMoneySolve,
  Exercise: TimeMoneyExercise,
})
