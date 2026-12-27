import { AnswerOptions } from '../../../componentes/answer-options/answer-options'
import { NumberPad } from '../../../componentes/number-pad/number-pad'
import { Statement } from '../../../componentes/statement/statement'
import {
  choiceOptions,
  fourthCapacityStatement,
  MEASURES,
  type FourthCapacityAnswer,
  type FourthCapacityExercise as Exercise,
} from '../../../data/generate-fourth-capacity'
import { formatNumber } from '../../../lib/format-number'
import type { ExerciseProps } from '../../module-player/module-content'
import './fourth-capacity-exercise.css'

const words = (values: string[]) => values.map((value) => ({ value, label: value }))

export function FourthCapacityExercise({ exercise: e, locked, onAnswer }: ExerciseProps<Exercise, FourthCapacityAnswer>) {
  switch (e.kind) {
    case 'name':
    case 'to-complex':
      return (
        <div className="fourth-capacity-exercise">
          <Statement kind="shown">{fourthCapacityStatement(e)}</Statement>
          <AnswerOptions options={words(e.options)} locked={locked} onPick={onAnswer} />
        </div>
      )
    case 'choose':
      return (
        <div className="fourth-capacity-exercise">
          <AnswerOptions options={words(choiceOptions(e.m))} locked={locked} onPick={onAnswer} />
        </div>
      )
    case 'compare': {
      const label = (m: { amount: number; unit: number }) =>
        `${formatNumber(m.amount)} ${MEASURES[e.m].units[m.unit].abbr}`
      return (
        <div className="fourth-capacity-exercise">
          <AnswerOptions options={words([label(e.first), label(e.second)])} locked={locked} onPick={onAnswer} />
        </div>
      )
    }
    case 'problem':
      return (
        <div className="fourth-capacity-exercise">
          <Statement kind="problem-text">{fourthCapacityStatement(e)}</Statement>
          <NumberPad maxDigits={5} locked={locked} onSubmit={onAnswer} />
        </div>
      )
    case 'equals':
      return (
        <div className="fourth-capacity-exercise">
          <NumberPad maxDigits={4} locked={locked} onSubmit={onAnswer} />
        </div>
      )
    default:
      return (
        <div className="fourth-capacity-exercise">
          <Statement kind="shown">{fourthCapacityStatement(e)}</Statement>
          <NumberPad maxDigits={5} locked={locked} onSubmit={onAnswer} />
        </div>
      )
  }
}
