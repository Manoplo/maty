import { AnswerOptions } from '../../../componentes/answer-options/answer-options'
import { NumberPad } from '../../../componentes/number-pad/number-pad'
import { PROBLEMS, type SumsAnswer, type SumsExercise as Exercise } from '../../../data/generate-sums'
import type { SubtractionMethod } from '../../../lib/account-session'
import { formatNumber as f } from '../../../lib/format-number'
import type { ExerciseProps } from '../../module-player/module-content'
import { VerticalAccount } from '../../vertical-account/vertical-account'
import './sums-exercise.css'

export function SumsExercise({
  exercise: e,
  locked,
  rejected,
  revealed,
  onAnswer,
}: ExerciseProps<Exercise & { method: SubtractionMethod }, SumsAnswer>) {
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
          {e.kind === 'mental' ? (
            <p className="shown">
              {f(e.a)} {e.op === 'sum' ? '+' : '−'} {f(e.b)}
            </p>
          ) : (
            <p className="problem-text">{PROBLEMS[e.template].text(f(e.a), f(e.b))}</p>
          )}
          <NumberPad locked={locked} onSubmit={onAnswer} />
        </>
      )
  }
}
