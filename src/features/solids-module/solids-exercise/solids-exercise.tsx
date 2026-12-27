import { AnswerOptions } from '../../../componentes/answer-options/answer-options'
import { NumberPad } from '../../../componentes/number-pad/number-pad'
import { BASE_SHAPES, OBJECTS, type SolidsAnswer, type SolidsExercise as Exercise } from '../../../data/generate-solids'
import { SOLID_NAMES, type Solid } from '../../../data/solids'
import type { ExerciseProps } from '../../module-player/module-content'
import { SolidFigure } from '../../../componentes/solid-figure/solid-figure'
import { SolidNet } from '../../../componentes/solid-net/solid-net'
import './solids-exercise.css'

const capital = (text: string) => text[0].toUpperCase() + text.slice(1)
const named = (solids: Solid[]) => solids.map((value) => ({ value, label: capital(SOLID_NAMES[value]) }))
const words = (values: string[]) => values.map((value) => ({ value, label: capital(value) }))

export function SolidsExercise({ exercise: e, locked, onAnswer }: ExerciseProps<Exercise, SolidsAnswer>) {
  const answers = (options: { value: string; label: string }[]) => (
    <div className="solid-answers">
      <AnswerOptions options={options} locked={locked} onPick={onAnswer} />
    </div>
  )

  switch (e.kind) {
    case 'object':
      return (
        <div className="solids-exercise">
          <p className="problem-text">Piensa en {OBJECTS[e.object].text}.</p>
          {answers(named(e.options))}
        </div>
      )
    case 'net':
      return (
        <div className="solids-exercise">
          <SolidNet net={e.net} />
          {answers(named(e.options))}
        </div>
      )
    default:
      return (
        <div className="solids-exercise">
          <SolidFigure solid={e.solid} turn={e.turn} label="Un cuerpo geométrico" />
          {e.kind === 'count' ? (
            <NumberPad locked={locked} onSubmit={onAnswer} />
          ) : (
            answers(
              e.kind === 'name'
                ? named(e.options)
                : words(
                    e.kind === 'round' ? ['poliedro', 'redondo'] : e.kind === 'family' ? ['prisma', 'pirámide'] : BASE_SHAPES,
                  ),
            )
          )}
        </div>
      )
  }
}
