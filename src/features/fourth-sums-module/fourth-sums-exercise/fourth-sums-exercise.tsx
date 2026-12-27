import { AnswerOptions } from '../../../componentes/answer-options/answer-options'
import { NumberPad } from '../../../componentes/number-pad/number-pad'
import { Statement } from '../../../componentes/statement/statement'
import {
  fourthSumsStatement,
  type FourthSumsAnswer,
  type FourthSumsExercise as Exercise,
} from '../../../data/generate-fourth-sums'
import type { SubtractionMethod } from '../../../lib/account-session'
import { formatNumber as f } from '../../../lib/format-number'
import type { ExerciseProps } from '../../module-player/module-content'
import { VerticalAccount } from '../../vertical-account/vertical-account'

export function FourthSumsExercise({
  exercise: e,
  locked,
  rejected,
  revealed,
  onAnswer,
}: ExerciseProps<Exercise & { method: SubtractionMethod }, FourthSumsAnswer>) {
  switch (e.kind) {
    case 'column':
      return (
        <VerticalAccount
          exercise={e}
          locked={locked}
          rejected={rejected as string[] | undefined}
          revealed={revealed}
          onAnswer={onAnswer}
        />
      )
    case 'proof':
      return (
        <AnswerOptions
          options={e.options.map(([x, y], value) => ({ value, label: `${f(x)} + ${f(y)}` }))}
          locked={locked}
          onPick={onAnswer}
        />
      )
    case 'estimate':
      return (
        <AnswerOptions
          options={e.options.map((n) => ({ value: n, label: f(n) }))}
          locked={locked}
          onPick={onAnswer}
        />
      )
    default:
      return (
        <>
          <Statement kind={e.kind === 'problem' ? 'problem-text' : 'shown'}>{fourthSumsStatement(e)}</Statement>
          <NumberPad maxDigits={5} locked={locked} onSubmit={onAnswer} />
        </>
      )
  }
}
