import { AnswerOptions } from '../../../componentes/answer-options/answer-options'
import { Fraction } from '../../../componentes/fraction/fraction'
import { MixedNumber } from '../../../componentes/mixed-number/mixed-number'
import { NumberPad } from '../../../componentes/number-pad/number-pad'
import { PaintPizza } from '../../../componentes/paint-pizza/paint-pizza'
import { Pizza } from '../../../componentes/pizza/pizza'
import { Statement } from '../../../componentes/statement/statement'
import { fractionKey, fractionOf, type Fraction as Value } from '../../../data/generate-fractions'
import type { FourthFractionsAnswer, FourthFractionsExercise as Exercise } from '../../../data/generate-fourth-fractions'
import type { ExerciseProps } from '../../module-player/module-content'
import './fourth-fractions-exercise.css'

const slices = ({ top, bottom }: Value) => Array.from({ length: bottom }, (_, i) => i < top)
const options = (keys: string[]) => keys.map((value) => ({ value, label: <Fraction value={fractionOf(value)} /> }))
const mixedOptions = (keys: string[]) =>
  keys.map((value) => {
    const [whole, rest] = value.split(' ')
    return { value, label: <MixedNumber whole={Number(whole)} rest={fractionOf(rest)} /> }
  })

const SIGNS = [
  { value: '<', label: '<', note: 'menor que 1' },
  { value: '=', label: '=', note: 'igual a 1' },
  { value: '>', label: '>', note: 'mayor que 1' },
]

export function FourthFractionsExercise({
  exercise: e,
  locked,
  revealed,
  onAnswer,
}: ExerciseProps<Exercise, FourthFractionsAnswer>) {
  switch (e.kind) {
    case 'read':
      return (
        <div className="fourth-fractions-exercise">
          <Pizza painted={slices(e.fraction)} label="Una pizza con algunos trozos pintados" />
          <AnswerOptions options={options(e.options)} locked={locked} onPick={onAnswer} />
        </div>
      )
    case 'words':
      return (
        <div className="fourth-fractions-exercise">
          <AnswerOptions options={options(e.options)} locked={locked} onPick={onAnswer} />
        </div>
      )
    case 'paint':
      return (
        <div className="fourth-fractions-exercise">
          <Statement kind="shown">
            <Fraction value={e.fraction} />
          </Statement>
          <PaintPizza
            parts={e.fraction.bottom}
            solution={revealed ? e.fraction.top : undefined}
            locked={locked}
            onSubmit={onAnswer}
          />
        </div>
      )
    case 'terms':
      return (
        <div className="fourth-fractions-exercise">
          <Statement kind="shown">
            <Fraction value={e.fraction} />
          </Statement>
          <AnswerOptions
            options={[e.fraction.top, e.fraction.bottom].map((n) => ({ value: n, label: n }))}
            locked={locked}
            onPick={onAnswer}
          />
        </div>
      )
    case 'compare':
      return (
        <div className="fourth-fractions-exercise">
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
    case 'unit':
      return (
        <div className="fourth-fractions-exercise">
          <Statement kind="shown">
            <Fraction value={e.fraction} />
          </Statement>
          <AnswerOptions options={SIGNS} locked={locked} onPick={onAnswer} />
        </div>
      )
    case 'proper':
      return (
        <div className="fourth-fractions-exercise">
          <Statement kind="shown">
            <Fraction value={e.fraction} />
          </Statement>
          <AnswerOptions
            options={['propia', 'impropia'].map((v) => ({ value: v, label: v }))}
            locked={locked}
            onPick={onAnswer}
          />
        </div>
      )
    case 'mixed':
      return (
        <div className="fourth-fractions-exercise">
          <Statement kind="shown">
            <Fraction value={e.fraction} />
          </Statement>
          <AnswerOptions options={mixedOptions(e.options)} locked={locked} onPick={onAnswer} />
        </div>
      )
    case 'of':
      return (
        <div className="fourth-fractions-exercise">
          <Statement kind="shown">
            <Fraction value={e.fraction} /> de {e.total}
          </Statement>
          <NumberPad maxDigits={3} locked={locked} onSubmit={onAnswer} />
        </div>
      )
  }
}
