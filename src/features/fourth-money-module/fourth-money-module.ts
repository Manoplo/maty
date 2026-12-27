import { FOURTH_MONEY_SAY } from '../../data/fourth-money-lesson'
import {
  FOURTH_MONEY_GUIDED,
  fourthMoneyCheck,
  fourthMoneyPrompt,
  fourthMoneySeries,
  fourthMoneySolve,
} from '../../data/generate-fourth-money'
import { defineModule } from '../module-player/module-content'
import { FourthMoneyExercise } from './fourth-money-exercise/fourth-money-exercise'
import { BuyScene } from './scenes/buy-scene/buy-scene'
import { ChangeScene } from './scenes/change-scene/change-scene'
import { EquivalenceScene } from './scenes/equivalence-scene/equivalence-scene'
import { PiecesScene } from './scenes/pieces-scene/pieces-scene'
import { ReadScene } from './scenes/read-scene/read-scene'
import { TotalScene } from './scenes/total-scene/total-scene'

/** Módulo 8 de 4.º: Euros y céntimos. */
export const fourthMoneyModule = defineModule({
  steps: [
    { say: FOURTH_MONEY_SAY.equivalence, Scene: EquivalenceScene },
    { say: FOURTH_MONEY_SAY.read, Scene: ReadScene },
    { say: FOURTH_MONEY_SAY.pieces, Scene: PiecesScene },
    { say: FOURTH_MONEY_SAY.total, Scene: TotalScene },
    { say: FOURTH_MONEY_SAY.buy, Scene: BuyScene },
    { say: FOURTH_MONEY_SAY.change, Scene: ChangeScene },
  ],
  guided: FOURTH_MONEY_GUIDED,
  series: fourthMoneySeries,
  prompt: fourthMoneyPrompt,
  check: fourthMoneyCheck,
  solve: fourthMoneySolve,
  Exercise: FourthMoneyExercise,
})
