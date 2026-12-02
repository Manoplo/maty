import { CAPACITY_SAY } from '../../data/capacity-lesson'
import {
  CAPACITY_GUIDED,
  capacityCheck,
  capacityPrompt,
  capacitySeries,
  capacitySolve,
} from '../../data/generate-capacity'
import { defineModule } from '../module-player/module-content'
import { CapacityExercise } from './capacity-exercise/capacity-exercise'
import { CompareScene } from './scenes/compare-scene/compare-scene'
import { ConvertScene } from './scenes/convert-scene/convert-scene'
import { JugScene } from './scenes/jug-scene/jug-scene'
import { MillilitersScene } from './scenes/milliliters-scene/milliliters-scene'
import { UnitsScene } from './scenes/units-scene/units-scene'
import { WeightScene } from './scenes/weight-scene/weight-scene'

/** Módulo 10 de 3.º: Capacidad y peso. */
export const capacityModule = defineModule({
  steps: [
    { say: CAPACITY_SAY.jug, Scene: JugScene },
    { say: CAPACITY_SAY.milliliters, Scene: MillilitersScene },
    { say: CAPACITY_SAY.weight, Scene: WeightScene },
    { say: CAPACITY_SAY.convert, Scene: ConvertScene },
    { say: CAPACITY_SAY.units, Scene: UnitsScene },
    { say: CAPACITY_SAY.compare, Scene: CompareScene },
  ],
  guided: CAPACITY_GUIDED,
  series: capacitySeries,
  prompt: capacityPrompt,
  check: capacityCheck,
  solve: capacitySolve,
  Exercise: CapacityExercise,
})
