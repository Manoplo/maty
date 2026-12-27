import { useState } from 'react'
import { AnswerOptions } from '../../../componentes/answer-options/answer-options'
import {
  ANGLES,
  LINE_KINDS,
  RELATIONS,
  SHAPES,
  type GeometryAnswer,
  type GeometryExercise,
} from '../../../data/generate-geometry'
import type { ExerciseProps } from '../../module-player/module-content'
import { CoordinateGrid } from '../coordinate-grid/coordinate-grid'
import { GeometryFigure } from '../../../componentes/geometry-figure/geometry-figure'
import { SymmetryBoard } from '../symmetry-board/symmetry-board'
import { SymmetryPicker } from '../symmetry-picker/symmetry-picker'
import './lines-exercise.css'

const options = (values: readonly string[]) =>
  values.map((value) => ({ value, label: value[0].toUpperCase() + value.slice(1) }))

export function LinesExercise({
  exercise: e,
  locked,
  revealed,
  onAnswer,
}: ExerciseProps<GeometryExercise, GeometryAnswer>) {
  const [tried, setTried] = useState<string[]>([])

  switch (e.kind) {
    case 'line-kind':
      return (
        <>
          <GeometryFigure figure={{ type: 'line-kind', kind: e.answer }} rotation={e.rotation} label="Un dibujo de una línea" />
          <AnswerOptions options={options(LINE_KINDS)} locked={locked} onPick={onAnswer} />
        </>
      )
    case 'shape':
      return (
        <>
          <GeometryFigure
            figure={{ type: 'shape', shape: e.answer, variant: e.variant }}
            rotation={e.rotation}
            label="Un dibujo de una línea"
          />
          <AnswerOptions options={options(SHAPES)} locked={locked} onPick={onAnswer} />
        </>
      )
    case 'relation':
      return (
        <>
          <GeometryFigure
            figure={{ type: 'relation', relation: e.answer, crossing: e.crossing }}
            rotation={e.rotation}
            label="Dibujo de dos rectas"
          />
          <AnswerOptions options={options(RELATIONS)} locked={locked} onPick={onAnswer} />
        </>
      )
    case 'angle':
      return (
        <>
          <GeometryFigure figure={{ type: 'angle', degrees: e.degrees }} rotation={e.rotation} label="Dibujo de un ángulo" />
          <AnswerOptions options={options(ANGLES)} locked={locked} onPick={onAnswer} />
        </>
      )
    case 'locate':
      return (
        <>
          <CoordinateGrid star={e.cell} />
          <AnswerOptions options={options(e.options)} locked={locked} onPick={onAnswer} />
        </>
      )
    case 'tap-cell':
      return (
        <CoordinateGrid
          // Resuelto, con acierto o sin él, se señala la casilla pedida.
          star={locked ? e.cell : undefined}
          locked={locked}
          tried={tried.filter((cell) => cell !== e.cell)}
          onPick={(cell) => {
            setTried([...tried, cell])
            onAnswer(cell)
          }}
        />
      )
    case 'which-symmetric':
      return (
        <div className="which-symmetric">
          <AnswerOptions
            options={e.options.map((cells, value) => ({
              value,
              label: <SymmetryBoard filled={cells} label={`Figura ${'ABC'[value]}`} />,
              note: 'ABC'[value],
            }))}
            locked={locked}
            onPick={onAnswer}
          />
        </div>
      )
    case 'complete':
      return <SymmetryPicker left={e.left} locked={locked} revealed={revealed} onAnswer={onAnswer} />
  }
}
