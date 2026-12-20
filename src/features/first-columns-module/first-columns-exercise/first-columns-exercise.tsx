import { AnswerOptions } from '../../../componentes/answer-options/answer-options'
import { NumberPad } from '../../../componentes/number-pad/number-pad'
import {
  problemText,
  type FirstColumnsAnswer,
  type FirstColumnsExercise as Exercise,
} from '../../../data/generate-first-columns'
import type { SubtractionMethod } from '../../../lib/account-session'
import type { ExerciseProps } from '../../module-player/module-content'
import { VerticalAccount } from '../../vertical-account/vertical-account'
import '../../sums-module/sums-exercise/sums-exercise.css'

export function FirstColumnsExercise({
  exercise: e,
  locked,
  rejected,
  revealed,
  onAnswer,
}: ExerciseProps<Exercise & { method: SubtractionMethod }, FirstColumnsAnswer>) {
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
    case 'swap':
      return (
        <AnswerOptions
          options={e.options.map(([x, y], value) => ({ value, label: `${x} + ${y}` }))}
          locked={locked}
          onPick={onAnswer}
        />
      )
    default:
      return (
        <>
          {e.kind === 'mental' && (
            <p className="shown">
              {e.a} {e.op === 'sum' ? '+' : '−'} {e.b}
            </p>
          )}
          {e.kind === 'complete' && (
            <p className="shown">
              {e.n} + <span className="blank" aria-label="hueco" /> = {Math.ceil(e.n / 10) * 10}
            </p>
          )}
          {e.kind === 'problem' && <p className="problem-text">{problemText(e)}</p>}
          <NumberPad locked={locked} onSubmit={onAnswer} />
        </>
      )
  }
}
