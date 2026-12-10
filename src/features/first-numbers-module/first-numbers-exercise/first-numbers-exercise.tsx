import { AnswerOptions } from '../../../componentes/answer-options/answer-options'
import { Counters } from '../../../componentes/counters/counters'
import { THING_ART } from '../../../componentes/counters/counters.utils'
import { DigitOptions } from '../../../componentes/digit-options/digit-options'
import { OrderPicker } from '../../../componentes/order-picker/order-picker'
import { PixelSprite } from '../../../componentes/pixel-sprite/pixel-sprite'
import {
  ORDINALS,
  type FirstNumbersAnswer,
  type FirstNumbersExercise as Exercise,
} from '../../../data/generate-first-numbers'
import { numberToWords } from '../../../lib/format-number'
import type { ExerciseProps } from '../../module-player/module-content'
import './first-numbers-exercise.css'

export function FirstNumbersExercise({
  exercise: e,
  locked,
  onAnswer,
}: ExerciseProps<Exercise, FirstNumbersAnswer>) {
  switch (e.kind) {
    case 'count':
      return (
        <>
          <Counters thing={e.thing} count={e.n} secret />
          <DigitOptions locked={locked} onPick={onAnswer} />
        </>
      )
    case 'group':
      return (
        <AnswerOptions
          options={e.options.map((n) => ({ value: n, label: <Counters thing={e.thing} count={n} secret /> }))}
          locked={locked}
          onPick={onAnswer}
        />
      )
    case 'word':
      return (
        <>
          <p className="words">{numberToWords(e.n)}</p>
          <DigitOptions locked={locked} onPick={onAnswer} />
        </>
      )
    case 'neighbor':
      return <DigitOptions locked={locked} onPick={onAnswer} />
    case 'extreme':
      return (
        <AnswerOptions
          options={e.options.map((n) => ({ value: n, label: n }))}
          locked={locked}
          onPick={onAnswer}
        />
      )
    case 'more':
      return (
        <>
          <div className="first-groups">
            <Counters thing={e.thing} count={e.left} secret />
            <Counters thing={e.thing} count={e.right} secret />
          </div>
          <AnswerOptions
            options={[
              { value: 'left', label: 'Izquierda' },
              { value: 'same', label: 'Iguales' },
              { value: 'right', label: 'Derecha' },
            ]}
            locked={locked}
            onPick={onAnswer}
          />
        </>
      )
    case 'order':
      return <OrderPicker numbers={e.numbers} locked={locked} onAnswer={onAnswer} />
    case 'ordinal':
      return (
        <div className="first-queue">
          {Array.from({ length: e.length }, (_, i) => (
            <button
              key={i}
              type="button"
              className="ghost"
              aria-label={ORDINALS[i]}
              disabled={locked}
              onClick={() => onAnswer(i + 1)}
            >
              <PixelSprite {...THING_ART[e.thing]} />
            </button>
          ))}
        </div>
      )
  }
}
