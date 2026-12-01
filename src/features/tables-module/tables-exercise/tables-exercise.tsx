import { AnswerOptions } from '../../../componentes/answer-options/answer-options'
import { DotArray } from '../../../componentes/dot-array/dot-array'
import { NumberPad } from '../../../componentes/number-pad/number-pad'
import { TABLE_PROBLEMS, type TablesExercise as Exercise } from '../../../data/generate-tables'
import type { ExerciseProps } from '../../module-player/module-content'
import './tables-exercise.css'

export function TablesExercise({ exercise: e, locked, onAnswer }: ExerciseProps<Exercise, number>) {
  if (e.kind === 'repeated') {
    return (
      <AnswerOptions
        options={e.options.map(([label], value) => ({ value, label }))}
        locked={locked}
        onPick={onAnswer}
      />
    )
  }
  return (
    <div className="tables-exercise">
      {e.kind === 'array' && <DotArray rows={e.a} columns={e.b} />}
      {(e.kind === 'product' || e.kind === 'missing') && (
        <p className="shown">
          {e.kind === 'product' ? (
            `${e.a} × ${e.b}`
          ) : (
            <>
              {e.a} × <span className="blank" aria-label="hueco" /> = {e.a * e.b}
            </>
          )}
        </p>
      )}
      {e.kind === 'problem' && <p className="problem-text">{TABLE_PROBLEMS[e.template](e.a, e.b)}</p>}
      <NumberPad locked={locked} onSubmit={onAnswer} />
    </div>
  )
}
