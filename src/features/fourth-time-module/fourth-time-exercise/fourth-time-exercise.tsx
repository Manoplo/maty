import { AnswerOptions } from '../../../componentes/answer-options/answer-options'
import { Clock } from '../../../componentes/clock/clock'
import { NumberPad } from '../../../componentes/number-pad/number-pad'
import { Statement } from '../../../componentes/statement/statement'
import {
  CONVERSIONS,
  fourthTimeStatement,
  type FourthTimeAnswer,
  type FourthTimeExercise as Exercise,
} from '../../../data/generate-fourth-time'
import type { ExerciseProps } from '../../module-player/module-content'
import './fourth-time-exercise.css'

const words = (values: string[]) => values.map((value) => ({ value, label: value }))

export function FourthTimeExercise({ exercise: e, locked, onAnswer }: ExerciseProps<Exercise, FourthTimeAnswer>) {
  switch (e.kind) {
    case 'read-clock':
      return (
        <div className="fourth-time-exercise">
          <Clock time={e.time} label="Un reloj de agujas" />
          <AnswerOptions options={words(e.options)} locked={locked} onPick={onAnswer} />
        </div>
      )
    case 'am-pm':
    case 'century':
      return (
        <div className="fourth-time-exercise">
          <Statement kind="shown">{fourthTimeStatement(e)}</Statement>
          <AnswerOptions options={words(e.options)} locked={locked} onPick={onAnswer} />
        </div>
      )
    case 'to-complex':
      return (
        <div className="fourth-time-exercise">
          <Statement kind="shown">{fourthTimeStatement(e)}</Statement>
          <AnswerOptions options={words(e.options)} locked={locked} onPick={onAnswer} />
        </div>
      )
    case 'convert': {
      const c = CONVERSIONS[e.conversion]
      return (
        <div className="fourth-time-exercise">
          <Statement kind="shown">
            {e.amount} {c.from} = <span className="blank" aria-label="hueco" /> {c.to}
          </Statement>
          <NumberPad maxDigits={4} locked={locked} onSubmit={onAnswer} />
        </div>
      )
    }
    case 'to-simple':
      return (
        <div className="fourth-time-exercise">
          <Statement kind="shown">
            {fourthTimeStatement(e)} = <span className="blank" aria-label="hueco" /> min
          </Statement>
          <NumberPad maxDigits={3} locked={locked} onSubmit={onAnswer} />
        </div>
      )
    case 'interval':
      return (
        <div className="fourth-time-exercise">
          <NumberPad maxDigits={3} locked={locked} onSubmit={onAnswer} />
        </div>
      )
    case 'leap':
      return (
        <div className="fourth-time-exercise">
          <Statement kind="shown">{e.year}</Statement>
          <AnswerOptions options={words(['sí', 'no']).map((o) => ({ ...o, label: o.label === 'sí' ? 'Sí' : 'No' }))} locked={locked} onPick={onAnswer} />
        </div>
      )
    case 'month':
      return (
        <div className="fourth-time-exercise">
          <AnswerOptions
            options={[28, 29, 30, 31].map((n) => ({ value: n, label: n }))}
            locked={locked}
            onPick={onAnswer}
          />
        </div>
      )
    case 'long-unit':
      return (
        <div className="fourth-time-exercise">
          <AnswerOptions options={e.options.map((n) => ({ value: n, label: n }))} locked={locked} onPick={onAnswer} />
        </div>
      )
  }
}
