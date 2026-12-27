import { AnswerOptions } from '../../../componentes/answer-options/answer-options'
import { NumberPad } from '../../../componentes/number-pad/number-pad'
import {
  PROBLEMS,
  UNIT_NAMES,
  type LengthsAnswer,
  type LengthsExercise as Exercise,
  type Sign,
  type Unit,
} from '../../../data/generate-lengths'
import { formatNumber } from '../../../lib/format-number'
import type { ExerciseProps } from '../../module-player/module-content'
import { Ruler } from '../../../componentes/ruler/ruler'
import '../../sums-module/sums-exercise/sums-exercise.css'
import './lengths-exercise.css'

const UNITS_BY_SIZE: Unit[] = ['mm', 'cm', 'm', 'km']

const SIGNS: { value: Sign; label: string; note: string }[] = [
  { value: '<', label: '<', note: 'es menor que' },
  { value: '=', label: '=', note: 'es igual a' },
  { value: '>', label: '>', note: 'es mayor que' },
]

const Blank = () => <span className="blank" aria-label="hueco" />

export function LengthsExercise({ exercise: e, locked, onAnswer }: ExerciseProps<Exercise, LengthsAnswer>) {
  switch (e.kind) {
    case 'measure':
      return (
        <div className="lengths-exercise">
          <Ruler object={{ length: e.cm }} label="Un objeto sobre una regla" />
          <NumberPad locked={locked} onSubmit={onAnswer} />
        </div>
      )
    case 'unit':
      return (
        <AnswerOptions
          options={UNITS_BY_SIZE.map((unit) => ({ value: unit, label: unit, note: UNIT_NAMES[unit] }))}
          locked={locked}
          onPick={onAnswer}
        />
      )
    case 'compare':
      return (
        <div className="lengths-exercise">
          <p className="shown">
            {formatNumber(e.a.value)} {e.a.unit} <Blank /> {formatNumber(e.b.value)} {e.b.unit}
          </p>
          <AnswerOptions options={SIGNS} locked={locked} onPick={onAnswer} />
        </div>
      )
    case 'problem':
      return (
        <div className="lengths-exercise">
          <p className="problem-text">{PROBLEMS[e.template](e.a, e.b)}</p>
          <NumberPad locked={locked} onSubmit={onAnswer} />
        </div>
      )
    default:
      return (
        <div className="lengths-exercise">
          <p className="shown">
            {e.kind === 'convert' ? (
              <>
                {formatNumber(e.amount)} {e.from} = <Blank /> {e.to}
              </>
            ) : (
              <>
                {e.m} m {e.cm} cm = <Blank /> cm
              </>
            )}
          </p>
          <NumberPad locked={locked} onSubmit={onAnswer} />
        </div>
      )
  }
}
