import { AnswerOptions } from '../../../componentes/answer-options/answer-options'
import { NumberPad } from '../../../componentes/number-pad/number-pad'
import { OrderPicker } from '../../../componentes/order-picker/order-picker'
import { TensUnits } from '../../../componentes/tens-units/tens-units'
import type { FirstTensAnswer, FirstTensExercise as Exercise } from '../../../data/generate-first-tens'
import { numberToWords } from '../../../lib/format-number'
import type { ExerciseProps } from '../../module-player/module-content'
import { TensBuilder } from '../tens-builder/tens-builder'
import '../../numbers-module/numbers-exercise/numbers-exercise.css'
import './first-tens-exercise.css'

export function FirstTensExercise({ exercise: e, locked, onAnswer }: ExerciseProps<Exercise, FirstTensAnswer>) {
  switch (e.kind) {
    case 'build':
      return <TensBuilder locked={locked} onAnswer={onAnswer} />
    case 'order':
      return <OrderPicker numbers={e.numbers} locked={locked} onAnswer={onAnswer} />
    case 'place':
      return (
        <>
          <p className="shown">{e.n}</p>
          <AnswerOptions options={e.options.map((n) => ({ value: n, label: n }))} locked={locked} onPick={onAnswer} />
        </>
      )
    case 'parity':
      return (
        <AnswerOptions options={e.options.map((n) => ({ value: n, label: n }))} locked={locked} onPick={onAnswer} />
      )
    case 'compare':
      return <AnswerOptions options={[e.a, e.b].map((n) => ({ value: n, label: n }))} locked={locked} onPick={onAnswer} />
    case 'rods':
      return (
        <>
          <TensUnits tens={Math.floor(e.n / 10)} units={e.n % 10} secret />
          <NumberPad locked={locked} onSubmit={onAnswer} />
        </>
      )
    case 'neighbor':
      return <NumberPad locked={locked} onSubmit={onAnswer} />
    default:
      return (
        <>
          {e.kind === 'compose' && (
            <p className="shown">
              {Math.floor(e.n / 10)} decenas y {e.n % 10} unidades
            </p>
          )}
          {e.kind === 'decompose' && (
            <p className="shown">
              {Math.floor(e.n / 10) * 10} + {e.n % 10}
            </p>
          )}
          {e.kind === 'word' && <p className="words">{numberToWords(e.n)}</p>}
          {e.kind === 'tens' && <p className="shown">{[0, 1, 2].map((i) => e.first + i * e.step).join(', ')}, …</p>}
          <NumberPad locked={locked} onSubmit={onAnswer} />
        </>
      )
  }
}

