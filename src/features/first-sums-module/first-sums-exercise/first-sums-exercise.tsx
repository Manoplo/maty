import { AnswerOptions } from '../../../componentes/answer-options/answer-options'
import { Counters } from '../../../componentes/counters/counters'
import { DigitOptions } from '../../../componentes/digit-options/digit-options'
import { problemText, seriesShown, type FirstSumsExercise as Exercise } from '../../../data/generate-first-sums'
import type { ExerciseProps } from '../../module-player/module-content'
import './first-sums-exercise.css'

export function FirstSumsExercise({ exercise: e, locked, onAnswer }: ExerciseProps<Exercise, number>) {
  if (e.kind === 'swap') {
    return (
      <AnswerOptions
        options={e.options.map(([x, y], value) => ({ value, label: `${x} + ${y}` }))}
        locked={locked}
        onPick={onAnswer}
      />
    )
  }
  return (
    <>
      {e.kind === 'join' && (
        <div className="first-sum">
          <Counters thing={e.thing} count={e.a} secret />
          <b>+</b>
          <Counters thing={e.thing} count={e.b} secret />
        </div>
      )}
      {e.kind === 'remove' && <Counters thing={e.thing} count={e.a} crossed={e.b} secret />}
      {e.kind === 'account' && (
        <p className="shown">
          {e.a} {e.op} {e.b}
        </p>
      )}
      {e.kind === 'series' && <p className="shown">{seriesShown(e).join(', ')}, …</p>}
      {e.kind === 'problem' && <p className="problem-text">{problemText(e)}</p>}
      <DigitOptions locked={locked} onPick={onAnswer} />
    </>
  )
}
