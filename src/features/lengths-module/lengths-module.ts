import {
  LENGTHS_GUIDED,
  lengthsCheck,
  lengthsPrompt,
  lengthsSeries,
  lengthsSolve,
} from '../../data/generate-lengths'
import { LENGTHS_SAY } from '../../data/lengths-lesson'
import { defineModule } from '../module-player/module-content'
import { LengthsExercise } from './lengths-exercise/lengths-exercise'
import { CompareScene } from './scenes/compare-scene/compare-scene'
import { ConvertScene } from './scenes/convert-scene/convert-scene'
import { KilometerScene } from './scenes/kilometer-scene/kilometer-scene'
import { MeterScene } from './scenes/meter-scene/meter-scene'
import { MillimetersScene } from './scenes/millimeters-scene/millimeters-scene'
import { RulerScene } from './scenes/ruler-scene/ruler-scene'
import { UnitsScene } from './scenes/units-scene/units-scene'

/** Módulo 9 de 3.º: Medir longitudes. */
export const lengthsModule = defineModule({
  steps: [
    { say: LENGTHS_SAY.ruler, Scene: RulerScene },
    { say: LENGTHS_SAY.millimeters, Scene: MillimetersScene },
    { say: LENGTHS_SAY.meter, Scene: MeterScene },
    { say: LENGTHS_SAY.kilometer, Scene: KilometerScene },
    { say: LENGTHS_SAY.convert, Scene: ConvertScene },
    { say: LENGTHS_SAY.units, Scene: UnitsScene },
    { say: LENGTHS_SAY.compare, Scene: CompareScene },
  ],
  guided: LENGTHS_GUIDED,
  series: lengthsSeries,
  prompt: lengthsPrompt,
  check: lengthsCheck,
  solve: lengthsSolve,
  Exercise: LengthsExercise,
})
