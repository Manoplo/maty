import { AnswerOptions } from '../../../componentes/answer-options/answer-options'
import { FlatShape } from '../../../componentes/flat-shape/flat-shape'
import { GridShape } from '../../../componentes/grid-shape/grid-shape'
import { NumberPad } from '../../../componentes/number-pad/number-pad'
import { Statement } from '../../../componentes/statement/statement'
import {
  areaDrawing,
  optionsOf,
  quadDrawing,
  QUAD_PROPERTIES,
  triangleByAngles,
  triangleBySides,
  type FourthAreasAnswer,
  type FourthAreasExercise as Exercise,
} from '../../../data/generate-fourth-areas'
import type { ExerciseProps } from '../../module-player/module-content'
import './fourth-areas-exercise.css'

export function FourthAreasExercise({ exercise: e, locked, onAnswer }: ExerciseProps<Exercise, FourthAreasAnswer>) {
  const options = <AnswerOptions options={optionsOf(e)} locked={locked} onPick={onAnswer} />
  switch (e.kind) {
    case 'triangle-sides':
      return (
        <div className="fourth-areas-exercise">
          <FlatShape drawing={triangleBySides(e.sides)} label="Un triángulo con la medida de sus lados" />
          {options}
        </div>
      )
    case 'triangle-angles':
      return (
        <div className="fourth-areas-exercise">
          <FlatShape drawing={triangleByAngles(e.angles)} label="Un triángulo con la medida de sus ángulos" />
          {options}
        </div>
      )
    case 'quad-name':
      return (
        <div className="fourth-areas-exercise">
          <FlatShape drawing={quadDrawing(e.quad)} label="Un cuadrilátero" />
          {options}
        </div>
      )
    case 'quad-property':
      return (
        <div className="fourth-areas-exercise">
          <Statement kind="words">{QUAD_PROPERTIES[e.quad]}</Statement>
          {options}
        </div>
      )
    case 'area-grid':
      return (
        <div className="fourth-areas-exercise">
          <GridShape footprint={e.footprint} label="Una figura hecha de cuadrados" />
          <NumberPad maxDigits={2} locked={locked} onSubmit={onAnswer} />
        </div>
      )
    case 'compare-area':
      return (
        <div className="fourth-areas-exercise">
          <div className="pair">
            <figure>
              <GridShape footprint={e.first} label="La figura A, hecha de cuadrados" />
              <figcaption>A</figcaption>
            </figure>
            <figure>
              <GridShape footprint={e.second} label="La figura B, hecha de cuadrados" />
              <figcaption>B</figcaption>
            </figure>
          </div>
          {options}
        </div>
      )
    default: {
      const drawing = areaDrawing(e)
      return (
        <div className="fourth-areas-exercise">
          {drawing && <FlatShape drawing={drawing} label="Una figura con sus medidas" />}
          <NumberPad maxDigits={3} locked={locked} onSubmit={onAnswer} />
        </div>
      )
    }
  }
}
