import { AnswerOptions } from '../../../componentes/answer-options/answer-options'
import { NumberPad } from '../../../componentes/number-pad/number-pad'
import { Statement } from '../../../componentes/statement/statement'
import {
  fourthLengthsStatement,
  type FourthLengthsAnswer,
  type FourthLengthsExercise as Exercise,
} from '../../../data/generate-fourth-lengths'
import { formatNumber } from '../../../lib/format-number'
import type { ExerciseProps } from '../../module-player/module-content'
import './fourth-lengths-exercise.css'

const UNIT_NAMES = ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm']
const words = (values: string[]) => values.map((value) => ({ value, label: value }))

export function FourthLengthsExercise({ exercise: e, locked, onAnswer }: ExerciseProps<Exercise, FourthLengthsAnswer>) {
  switch (e.kind) {
    case 'name':
    case 'to-complex':
      return (
        <div className="fourth-lengths-exercise">
          <Statement kind="shown">{fourthLengthsStatement(e)}</Statement>
          <AnswerOptions options={words(e.options)} locked={locked} onPick={onAnswer} />
        </div>
      )
    case 'choose':
      return (
        <div className="fourth-lengths-exercise">
          <AnswerOptions options={words(e.options)} locked={locked} onPick={onAnswer} />
        </div>
      )
    case 'compare': {
      const label = (m: { amount: number; unit: number }) => `${formatNumber(m.amount)} ${UNIT_NAMES[m.unit]}`
      return (
        <div className="fourth-lengths-exercise">
          <AnswerOptions options={words([label(e.first), label(e.second)])} locked={locked} onPick={onAnswer} />
        </div>
      )
    }
    case 'problem':
      return (
        <div className="fourth-lengths-exercise">
          <Statement kind="problem-text">{fourthLengthsStatement(e)}</Statement>
          <NumberPad maxDigits={5} locked={locked} onSubmit={onAnswer} />
        </div>
      )
    case 'equals':
      return (
        <div className="fourth-lengths-exercise">
          <NumberPad maxDigits={4} locked={locked} onSubmit={onAnswer} />
        </div>
      )
    default:
      return (
        <div className="fourth-lengths-exercise">
          <Statement kind="shown">{fourthLengthsStatement(e)}</Statement>
          <NumberPad maxDigits={5} locked={locked} onSubmit={onAnswer} />
        </div>
      )
  }
}
