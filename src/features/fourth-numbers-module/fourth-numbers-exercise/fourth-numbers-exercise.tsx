import { AnswerOptions } from '../../../componentes/answer-options/answer-options'
import { NumberPad } from '../../../componentes/number-pad/number-pad'
import { OrderPicker } from '../../../componentes/order-picker/order-picker'
import { PlaceBuilder } from '../../../componentes/place-builder/place-builder'
import type { FourthNumbersAnswer, FourthNumbersExercise as Exercise } from '../../../data/generate-fourth-numbers'
import type { Sign } from '../../../data/generate-numbers'
import { formatNumber, numberToWords, partsOf } from '../../../lib/format-number'
import type { ExerciseProps } from '../../module-player/module-content'

const SIGNS: { value: Sign; label: string; note: string }[] = [
  { value: '<', label: '<', note: 'es menor que' },
  { value: '=', label: '=', note: 'es igual a' },
  { value: '>', label: '>', note: 'es mayor que' },
]

export function FourthNumbersExercise({
  exercise: e,
  locked,
  onAnswer,
}: ExerciseProps<Exercise, FourthNumbersAnswer>) {
  switch (e.kind) {
    case 'build':
      return <PlaceBuilder size={5} locked={locked} onAnswer={onAnswer} />
    case 'order':
      return <OrderPicker numbers={e.numbers} locked={locked} onAnswer={onAnswer} />
    case 'ordinal':
      return <AnswerOptions options={e.options.map((o) => ({ value: o, label: o }))} locked={locked} onPick={onAnswer} />
    case 'compare':
      return (
        <>
          <p className="shown">
            {formatNumber(e.a)} <span className="blank" aria-label="hueco" /> {formatNumber(e.b)}
          </p>
          <AnswerOptions options={SIGNS} locked={locked} onPick={onAnswer} />
        </>
      )
    case 'digit-value':
      return (
        <>
          <p className="shown">{formatNumber(e.n)}</p>
          <AnswerOptions
            options={[1, 10, 100, 1000, 10_000].map((place) => ({
              value: e.digit * place,
              label: formatNumber(e.digit * place),
            }))}
            locked={locked}
            onPick={onAnswer}
          />
        </>
      )
    default:
      return (
        <>
          {e.kind === 'read' && <p className="words">{numberToWords(e.n)}</p>}
          {e.kind === 'decompose' && <p className="shown">{partsOf(e.n, 5).map(formatNumber).join(' + ')}</p>}
          <NumberPad maxDigits={5} locked={locked} onSubmit={onAnswer} />
        </>
      )
  }
}
