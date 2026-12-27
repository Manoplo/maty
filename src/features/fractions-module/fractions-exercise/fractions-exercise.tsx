import { AnswerOptions } from '../../../componentes/answer-options/answer-options'
import { Fraction } from '../../../componentes/fraction/fraction'
import { NumberPad } from '../../../componentes/number-pad/number-pad'
import { SharePlates } from '../../../componentes/share-plates/share-plates'
import {
  fractionKey,
  fractionOf,
  problemText,
  type Fraction as Value,
  type FractionsAnswer,
  type FractionsExercise as Exercise,
} from '../../../data/generate-fractions'
import type { ExerciseProps } from '../../module-player/module-content'
import { Pizza } from '../../../componentes/pizza/pizza'
import { PaintPizza } from '../../../componentes/paint-pizza/paint-pizza'
import './fractions-exercise.css'

const slices = ({ top, bottom }: Value) => Array.from({ length: bottom }, (_, i) => i < top)
const options = (keys: string[]) => keys.map((value) => ({ value, label: <Fraction value={fractionOf(value)} /> }))

export function FractionsExercise({ exercise: e, locked, revealed, onAnswer }: ExerciseProps<Exercise, FractionsAnswer>) {
  switch (e.kind) {
    case 'read':
    case 'missing':
      return (
        <div className="fractions-exercise">
          <Pizza painted={slices(e.fraction)} label="Una pizza con algunos trozos pintados" />
          <AnswerOptions options={options(e.options)} locked={locked} onPick={onAnswer} />
        </div>
      )
    case 'words':
      return (
        <div className="fractions-exercise">
          <AnswerOptions options={options(e.options)} locked={locked} onPick={onAnswer} />
        </div>
      )
    case 'paint':
      return (
        <div className="fractions-exercise">
          <p className="shown">
            <Fraction value={e.fraction} />
          </p>
          <PaintPizza
            parts={e.fraction.bottom}
            solution={revealed ? e.fraction.top : undefined}
            locked={locked}
            onSubmit={onAnswer}
          />
        </div>
      )
    case 'compare':
      return (
        <div className="fractions-exercise">
          <AnswerOptions
            options={[e.first, e.second].map((f) => ({
              value: fractionKey(f),
              label: (
                <span className="fraction-choice">
                  <Pizza painted={slices(f)} label="" />
                  <Fraction value={f} />
                </span>
              ),
            }))}
            locked={locked}
            onPick={onAnswer}
          />
        </div>
      )
    case 'of':
    case 'problem':
      return (
        <div className="fractions-exercise">
          {e.kind === 'of' ? (
            <p className="shown">
              <Fraction value={e.fraction} /> de {e.total}
            </p>
          ) : (
            <p className="problem-text">{problemText(e)}</p>
          )}
          {/* Con la solución a la vista, se muestra el reparto. */}
          {revealed && <SharePlates plates={e.fraction.bottom} each={e.total / e.fraction.bottom} />}
          <NumberPad locked={locked} onSubmit={onAnswer} />
        </div>
      )
  }
}
