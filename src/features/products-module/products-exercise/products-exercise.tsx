import { AnswerOptions } from '../../../componentes/answer-options/answer-options'
import { NumberPad } from '../../../componentes/number-pad/number-pad'
import { PRODUCT_PROBLEMS, type ProductsAnswer, type ProductsExercise as Exercise } from '../../../data/generate-products'
import { formatNumber as f } from '../../../lib/format-number'
import type { ExerciseProps } from '../../module-player/module-content'
import { VerticalAccount } from '../../vertical-account/vertical-account'
import '../../sums-module/sums-exercise/sums-exercise.css'

export function ProductsExercise({
  exercise: e,
  locked,
  rejected,
  revealed,
  onAnswer,
}: ExerciseProps<Exercise, ProductsAnswer>) {
  switch (e.kind) {
    case 'column':
      return (
        <VerticalAccount
          // El método solo cambia las restas.
          exercise={{ ...e, method: 'add-to-subtrahend' }}
          locked={locked}
          rejected={rejected as string[] | undefined}
          revealed={revealed}
          onAnswer={onAnswer}
        />
      )
    case 'property':
      return (
        <AnswerOptions
          options={e.options.map(({ text }, value) => ({ value, label: text }))}
          locked={locked}
          onPick={onAnswer}
        />
      )
    default:
      return (
        <>
          {e.kind === 'zeros' ? (
            <p className="shown">
              {f(e.a)} × {f(e.b)}
            </p>
          ) : (
            <p className="problem-text">{PRODUCT_PROBLEMS[e.template](e.a, e.b)}</p>
          )}
          <NumberPad locked={locked} onSubmit={onAnswer} />
        </>
      )
  }
}
