import { AnswerOptions } from '../../../componentes/answer-options/answer-options'
import { NumberPad } from '../../../componentes/number-pad/number-pad'
import {
  MEASURE_NAMES,
  MEASURES,
  PROBLEMS,
  type CapacityAnswer,
  type CapacityExercise as Exercise,
  type Sign,
} from '../../../data/generate-capacity'
import { formatNumber } from '../../../lib/format-number'
import type { ExerciseProps } from '../../module-player/module-content'
import { Jug } from '../../../componentes/jug/jug'
import '../../sums-module/sums-exercise/sums-exercise.css'
import './capacity-exercise.css'

const SIGNS: { value: Sign; label: string; note: string }[] = [
  { value: '<', label: '<', note: 'es menor que' },
  { value: '=', label: '=', note: 'es igual a' },
  { value: '>', label: '>', note: 'es mayor que' },
]

const Blank = () => <span className="blank" aria-label="hueco" />

export function CapacityExercise({ exercise: e, locked, onAnswer }: ExerciseProps<Exercise, CapacityAnswer>) {
  switch (e.kind) {
    case 'jug':
      return (
        <div className="capacity-exercise">
          <Jug ml={e.ml} label="Una jarra graduada con líquido" />
          <NumberPad locked={locked} onSubmit={onAnswer} />
        </div>
      )
    case 'unit':
      return (
        <AnswerOptions
          options={MEASURES.map((unit) => ({ value: unit, label: unit, note: MEASURE_NAMES[unit] }))}
          locked={locked}
          onPick={onAnswer}
        />
      )
    case 'compare':
      return (
        <div className="capacity-exercise">
          <p className="shown">
            {formatNumber(e.a.value)} {e.a.unit} <Blank /> {formatNumber(e.b.value)} {e.b.unit}
          </p>
          <AnswerOptions options={SIGNS} locked={locked} onPick={onAnswer} />
        </div>
      )
    case 'problem':
      return (
        <div className="capacity-exercise">
          <p className="problem-text">{PROBLEMS[e.template](e.a, e.b)}</p>
          <NumberPad locked={locked} onSubmit={onAnswer} />
        </div>
      )
    default:
      return (
        <div className="capacity-exercise">
          <p className="shown">
            {e.kind === 'convert' ? (
              <>
                {formatNumber(e.amount)} {e.from} = <Blank /> {e.to}
              </>
            ) : (
              <>
                {e.big} {e.pair === 'capacity' ? 'l' : 'kg'} {e.small} {e.pair === 'capacity' ? 'ml' : 'g'} = <Blank />{' '}
                {e.pair === 'capacity' ? 'ml' : 'g'}
              </>
            )}
          </p>
          <NumberPad locked={locked} onSubmit={onAnswer} />
        </div>
      )
  }
}
