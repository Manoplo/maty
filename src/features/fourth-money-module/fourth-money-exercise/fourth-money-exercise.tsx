import { AnswerOptions } from '../../../componentes/answer-options/answer-options'
import { DecimalPad } from '../../../componentes/decimal-pad/decimal-pad'
import { Fraction } from '../../../componentes/fraction/fraction'
import { MoneyPieces } from '../../../componentes/money-pieces/money-pieces'
import { NumberPad } from '../../../componentes/number-pad/number-pad'
import { Statement } from '../../../componentes/statement/statement'
import {
  fourthMoneyStatement,
  money,
  moneyWords,
  type FourthMoneyAnswer,
  type FourthMoneyExercise as Exercise,
} from '../../../data/generate-fourth-money'
import type { ExerciseProps } from '../../module-player/module-content'
import './fourth-money-exercise.css'

export function FourthMoneyExercise({ exercise: e, locked, onAnswer }: ExerciseProps<Exercise, FourthMoneyAnswer>) {
  const decimalPad = <DecimalPad maxWhole={2} locked={locked} onSubmit={onAnswer} />
  switch (e.kind) {
    case 'cents-to-euros':
      return (
        <div className="fourth-money-exercise">
          <Statement kind="shown">{fourthMoneyStatement(e)}</Statement>
          <AnswerOptions options={e.options.map((c) => ({ value: c, label: money(c) }))} locked={locked} onPick={onAnswer} />
        </div>
      )
    case 'euros-to-cents':
      return (
        <div className="fourth-money-exercise">
          <Statement kind="shown">{fourthMoneyStatement(e)}</Statement>
          <NumberPad maxDigits={3} locked={locked} onSubmit={onAnswer} />
        </div>
      )
    case 'read-price':
      return (
        <div className="fourth-money-exercise">
          <Statement kind="shown">{fourthMoneyStatement(e)}</Statement>
          <AnswerOptions
            options={e.options.map((c) => ({ value: c, label: moneyWords(c) }))}
            locked={locked}
            onPick={onAnswer}
          />
        </div>
      )
    case 'total':
      return (
        <div className="fourth-money-exercise">
          <MoneyPieces pieces={e.pieces} unit="mixed" label="Monedas y billetes sobre la mesa" />
          {decimalPad}
        </div>
      )
    case 'change':
    case 'buy-sum':
    case 'buy-sub':
      return (
        <div className="fourth-money-exercise">
          <Statement kind="problem-text">{fourthMoneyStatement(e)}</Statement>
          {decimalPad}
        </div>
      )
    case 'pay':
      return (
        <div className="fourth-money-exercise pay">
          <AnswerOptions
            options={e.options.map((pieces, value) => ({
              value,
              label: <MoneyPieces pieces={pieces} unit="mixed" label="Un montón de monedas y billetes" />,
            }))}
            locked={locked}
            onPick={onAnswer}
          />
        </div>
      )
    case 'compare':
      return (
        <div className="fourth-money-exercise">
          <AnswerOptions
            options={[e.a, e.b].map((c) => ({ value: c, label: money(c) }))}
            locked={locked}
            onPick={onAnswer}
          />
        </div>
      )
    case 'fraction':
      return (
        <div className="fourth-money-exercise">
          <Statement kind="shown">{fourthMoneyStatement(e)}</Statement>
          <AnswerOptions
            options={e.options.map((value) => {
              const [top, bottom] = value.split('/').map(Number)
              return { value, label: <Fraction value={{ top, bottom }} /> }
            })}
            locked={locked}
            onPick={onAnswer}
          />
        </div>
      )
  }
}
