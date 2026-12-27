import { AnswerOptions } from '../../../componentes/answer-options/answer-options'
import { DecimalPad } from '../../../componentes/decimal-pad/decimal-pad'
import { DigitOptions } from '../../../componentes/digit-options/digit-options'
import { Fraction } from '../../../componentes/fraction/fraction'
import { HundredGrid } from '../../../componentes/hundred-grid/hundred-grid'
import { NumberLine } from '../../../componentes/number-line/number-line'
import { OrderPicker } from '../../../componentes/order-picker/order-picker'
import { Statement } from '../../../componentes/statement/statement'
import {
  fourthDecimalsStatement,
  type FourthDecimalsAnswer,
  type FourthDecimalsExercise as Exercise,
} from '../../../data/generate-fourth-decimals'
import type { Sign } from '../../../data/generate-numbers'
import { decimalWords, formatDecimal, formatShort } from '../../../lib/format-decimal'
import type { ExerciseProps } from '../../module-player/module-content'
import './fourth-decimals-exercise.css'

const SIGNS: { value: Sign; label: string; note: string }[] = [
  { value: '<', label: '<', note: 'es menor que' },
  { value: '=', label: '=', note: 'es igual a' },
  { value: '>', label: '>', note: 'es mayor que' },
]

const decimals = (values: number[]) => values.map((value) => ({ value, label: formatShort(value) }))

export function FourthDecimalsExercise({ exercise: e, locked, onAnswer }: ExerciseProps<Exercise, FourthDecimalsAnswer>) {
  switch (e.kind) {
    case 'grid-read':
      return (
        <div className="fourth-decimals-exercise">
          <HundredGrid painted={e.hundredths} label="Una cuadrícula de 100 cuadrados con algunos pintados" />
          <AnswerOptions options={decimals(e.options)} locked={locked} onPick={onAnswer} />
        </div>
      )
    case 'frac-to-dec':
      return (
        <div className="fourth-decimals-exercise">
          <Statement kind="shown">
            <Fraction value={{ top: e.top, bottom: e.bottom }} />
          </Statement>
          <AnswerOptions options={decimals(e.options)} locked={locked} onPick={onAnswer} />
        </div>
      )
    case 'dec-to-frac':
      return (
        <div className="fourth-decimals-exercise">
          <Statement kind="shown">{fourthDecimalsStatement(e)}</Statement>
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
    case 'words':
      return (
        <div className="fourth-decimals-exercise">
          <Statement kind="words">{decimalWords(e.hundredths)}</Statement>
          <AnswerOptions options={decimals(e.options)} locked={locked} onPick={onAnswer} />
        </div>
      )
    case 'place':
      return (
        <div className="fourth-decimals-exercise">
          <Statement kind="shown">{fourthDecimalsStatement(e)}</Statement>
          <DigitOptions locked={locked} onPick={onAnswer} />
        </div>
      )
    case 'line':
      return (
        <div className="fourth-decimals-exercise">
          <NumberLine
            from={e.from}
            to={e.to}
            step={e.step}
            labels={[e.from, e.to]}
            marks={[{ value: e.hundredths, label: '?' }]}
            format={formatShort}
            title="Una recta numérica con una flecha"
          />
          <AnswerOptions options={decimals(e.options)} locked={locked} onPick={onAnswer} />
        </div>
      )
    case 'compare':
      return (
        <div className="fourth-decimals-exercise">
          <Statement kind="shown">
            {e.aText} <span className="blank" aria-label="hueco" /> {e.bText}
          </Statement>
          <AnswerOptions options={SIGNS} locked={locked} onPick={onAnswer} />
        </div>
      )
    case 'order':
      return (
        <OrderPicker
          numbers={e.numbers}
          locked={locked}
          format={(n) => formatDecimal(n)}
          onAnswer={onAnswer}
        />
      )
    case 'round':
      return (
        <div className="fourth-decimals-exercise">
          <Statement kind="shown">{formatDecimal(e.hundredths)}</Statement>
          <AnswerOptions options={decimals(e.options)} locked={locked} onPick={onAnswer} />
        </div>
      )
    case 'add-sub':
      return (
        <div className="fourth-decimals-exercise">
          <Statement kind="shown">{fourthDecimalsStatement(e)}</Statement>
          <DecimalPad maxWhole={2} locked={locked} onSubmit={onAnswer} />
        </div>
      )
  }
}
