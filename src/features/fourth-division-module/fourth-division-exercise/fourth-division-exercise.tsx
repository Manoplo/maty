import { AnswerOptions } from '../../../componentes/answer-options/answer-options'
import { NumberPad } from '../../../componentes/number-pad/number-pad'
import { Statement } from '../../../componentes/statement/statement'
import type { DivisionAnswer } from '../../../data/divide'
import {
  fourthDivisionStatement,
  TERMS,
  type FourthDivisionAnswer,
  type FourthDivisionExercise as Exercise,
} from '../../../data/generate-fourth-division'
import { BoxDivision } from '../../box-division/box-division'
import type { ExerciseProps } from '../../module-player/module-content'

export function FourthDivisionExercise({
  exercise: e,
  locked,
  rejected,
  revealed,
  onAnswer,
}: ExerciseProps<Exercise, FourthDivisionAnswer>) {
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
    case 'exact':
      return (
        <AnswerOptions
          options={e.options.map(([a, b], value) => ({ value, label: `${a} : ${b}` }))}
          locked={locked}
          onPick={onAnswer}
        />
      )
    case 'proof':
      return (
        <>
          <Statement kind="shown">
            {e.a} : {e.b}
          </Statement>
          <AnswerOptions
            options={e.options.map((label, value) => ({ value, label }))}
            locked={locked}
            onPick={onAnswer}
          />
        </>
      )
    case 'term':
      return (
        <>
          <Statement kind="shown">{fourthDivisionStatement(e)}</Statement>
          <AnswerOptions options={TERMS.map((t) => ({ value: t, label: t }))} locked={locked} onPick={onAnswer} />
        </>
      )
    case 'inverse':
      return <NumberPad maxDigits={2} locked={locked} onSubmit={onAnswer} />
    default:
      return (
        <>
          <Statement kind={e.kind === 'problem' ? 'problem-text' : 'shown'}>{fourthDivisionStatement(e)}</Statement>
          <NumberPad maxDigits={4} locked={locked} onSubmit={onAnswer} />
        </>
      )
  }
}
