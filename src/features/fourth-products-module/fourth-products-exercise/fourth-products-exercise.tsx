import { AnswerOptions } from '../../../componentes/answer-options/answer-options'
import { NumberPad } from '../../../componentes/number-pad/number-pad'
import { Statement } from '../../../componentes/statement/statement'
import {
  fourthProductsStatement,
  PROPERTIES,
  TERMS,
  type FourthProductsAnswer,
  type FourthProductsExercise as Exercise,
} from '../../../data/generate-fourth-products'
import type { ExerciseProps } from '../../module-player/module-content'
import { VerticalAccount } from '../../vertical-account/vertical-account'

export function FourthProductsExercise({
  exercise: e,
  locked,
  rejected,
  revealed,
  onAnswer,
}: ExerciseProps<Exercise, FourthProductsAnswer>) {
  switch (e.kind) {
    case 'column':
      return (
        <VerticalAccount
          exercise={{ op: 'multiplication', a: e.a, b: e.b, method: 'add-to-subtrahend' }}
          locked={locked}
          rejected={rejected as string[] | undefined}
          revealed={revealed}
          onAnswer={onAnswer}
        />
      )
    case 'terms':
      return (
        <>
          <Statement kind="shown">{fourthProductsStatement(e)}</Statement>
          <AnswerOptions options={TERMS.map((t) => ({ value: t, label: t }))} locked={locked} onPick={onAnswer} />
        </>
      )
    case 'property':
      return (
        <>
          <Statement kind="shown">{fourthProductsStatement(e)}</Statement>
          <AnswerOptions options={PROPERTIES.map((p) => ({ value: p, label: p }))} locked={locked} onPick={onAnswer} />
        </>
      )
    case 'table':
      return <NumberPad maxDigits={3} locked={locked} onSubmit={onAnswer} />
    default:
      return (
        <>
          <Statement kind={e.kind === 'problem' ? 'problem-text' : 'shown'}>
            {fourthProductsStatement(e)}
            {e.kind === 'split' && <span className="blank" aria-label="hueco" />}
          </Statement>
          <NumberPad maxDigits={5} locked={locked} onSubmit={onAnswer} />
        </>
      )
  }
}
