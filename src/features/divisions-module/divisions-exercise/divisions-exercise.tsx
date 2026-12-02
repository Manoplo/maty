import { AnswerOptions } from '../../../componentes/answer-options/answer-options'
import { NumberPad } from '../../../componentes/number-pad/number-pad'
import type { DivisionAnswer } from '../../../data/divide'
import {
  DIVISION_PROBLEMS,
  type DivisionsAnswer,
  type DivisionsExercise as Exercise,
} from '../../../data/generate-divisions'
import { BoxDivision } from '../../box-division/box-division'
import type { ExerciseProps } from '../../module-player/module-content'
import '../../sums-module/sums-exercise/sums-exercise.css'
import './divisions-exercise.css'

export function DivisionsExercise({
  exercise: e,
  locked,
  rejected,
  revealed,
  onAnswer,
}: ExerciseProps<Exercise, DivisionsAnswer>) {
  switch (e.kind) {
    case 'box':
      return (
        <BoxDivision
          // El método solo cambia las restas.
          exercise={{ op: 'division', a: e.a, b: e.b, method: 'add-to-subtrahend' }}
          locked={locked}
          rejected={rejected as DivisionAnswer | undefined}
          revealed={revealed}
          onAnswer={onAnswer}
        />
      )
    case 'which-exact':
      return (
        <AnswerOptions
          options={e.options.map(([a, b], value) => ({ value, label: `${a} : ${b}` }))}
          locked={locked}
          onPick={onAnswer}
        />
      )
    case 'proof':
      return (
        <AnswerOptions
          options={e.options.map((label, value) => ({ value, label }))}
          locked={locked}
          onPick={onAnswer}
        />
      )
    default:
      return (
        <div className="divisions-exercise">
          {e.kind === 'dividend' && (
            <dl>
              <div>
                <dt>Divisor</dt>
                <dd>{e.b}</dd>
              </div>
              <div>
                <dt>Cociente</dt>
                <dd>{e.quotient}</dd>
              </div>
              <div>
                <dt>Resto</dt>
                <dd>{e.remainder}</dd>
              </div>
            </dl>
          )}
          {e.kind === 'problem' && <p className="problem-text">{DIVISION_PROBLEMS[e.template].text(e.a, e.b)}</p>}
          <NumberPad locked={locked} onSubmit={onAnswer} />
        </div>
      )
  }
}
