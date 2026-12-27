import { AnswerOptions } from '../../../componentes/answer-options/answer-options'
import { NumberPad } from '../../../componentes/number-pad/number-pad'
import { SolidFigure } from '../../../componentes/solid-figure/solid-figure'
import { SolidNet } from '../../../componentes/solid-net/solid-net'
import {
  DESCRIPTIONS,
  FACE_POLYGONS,
  type FourthSolidsAnswer,
  type FourthSolidsExercise as Exercise,
} from '../../../data/generate-fourth-solids'
import { SOLID_NAMES, type Solid } from '../../../data/solids'
import type { ExerciseProps } from '../../module-player/module-content'
import './fourth-solids-exercise.css'

const names = (solids: Solid[]) => solids.map((value) => ({ value, label: SOLID_NAMES[value] }))
const words = (values: readonly string[]) => values.map((value) => ({ value, label: value[0].toUpperCase() + value.slice(1) }))

export function FourthSolidsExercise({ exercise: e, locked, onAnswer }: ExerciseProps<Exercise, FourthSolidsAnswer>) {
  const figure = (solid: Solid, turn: number) => <SolidFigure solid={solid} turn={turn} label="Un cuerpo geométrico" />
  switch (e.kind) {
    case 'name':
      return (
        <div className="fourth-solids-exercise">
          {figure(e.solid, e.turn)}
          <AnswerOptions options={names(e.options)} locked={locked} onPick={onAnswer} />
        </div>
      )
    case 'count':
      return (
        <div className="fourth-solids-exercise">
          {figure(e.solid, e.turn)}
          <NumberPad maxDigits={2} locked={locked} onSubmit={onAnswer} />
        </div>
      )
    case 'general':
      return (
        <div className="fourth-solids-exercise">
          <NumberPad maxDigits={2} locked={locked} onSubmit={onAnswer} />
        </div>
      )
    case 'faces-polygon':
      return (
        <div className="fourth-solids-exercise">
          {figure(e.solid, e.turn)}
          <AnswerOptions options={words(FACE_POLYGONS)} locked={locked} onPick={onAnswer} />
        </div>
      )
    case 'bases':
      return (
        <div className="fourth-solids-exercise">
          {figure(e.solid, e.turn)}
          <AnswerOptions options={[0, 1, 2, 3].map((n) => ({ value: n, label: n }))} locked={locked} onPick={onAnswer} />
        </div>
      )
    case 'family':
      return (
        <div className="fourth-solids-exercise">
          {figure(e.solid, e.turn)}
          <AnswerOptions options={words(['prisma', 'pirámide'])} locked={locked} onPick={onAnswer} />
        </div>
      )
    case 'description':
      return (
        <div className="fourth-solids-exercise">
          <AnswerOptions options={names(DESCRIPTIONS.map((d) => d.solid))} locked={locked} onPick={onAnswer} />
        </div>
      )
    case 'net':
      return (
        <div className="fourth-solids-exercise">
          <SolidNet net={e.net} />
          <AnswerOptions options={names(e.options)} locked={locked} onPick={onAnswer} />
        </div>
      )
    case 'object':
      return (
        <div className="fourth-solids-exercise">
          <AnswerOptions options={names(e.options)} locked={locked} onPick={onAnswer} />
        </div>
      )
    case 'lateral':
      return (
        <div className="fourth-solids-exercise">
          <NumberPad maxDigits={1} locked={locked} onSubmit={onAnswer} />
        </div>
      )
  }
}
