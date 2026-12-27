import { AnswerOptions } from '../../../componentes/answer-options/answer-options'
import { NumberPad } from '../../../componentes/number-pad/number-pad'
import {
  POLYGON_NAMES,
  SIDE_COUNTS,
  type ShapesAnswer,
  type ShapesExercise as Exercise,
} from '../../../data/generate-shapes'
import type { ExerciseProps } from '../../module-player/module-content'
import { GridShape } from '../../../componentes/grid-shape/grid-shape'
import { PolygonFigure } from '../../../componentes/polygon-figure/polygon-figure'
import './shapes-exercise.css'

const capital = (text: string) => text[0].toUpperCase() + text.slice(1)

export function ShapesExercise({ exercise: e, locked, revealed, onAnswer }: ExerciseProps<Exercise, ShapesAnswer>) {
  switch (e.kind) {
    case 'polygon-name':
      return (
        <div className="shapes-exercise">
          <PolygonFigure sides={e.sides} variant={e.variant} rotation={e.rotation} label="Un polígono" />
          <AnswerOptions
            options={SIDE_COUNTS.map((n) => ({ value: POLYGON_NAMES[n], label: capital(POLYGON_NAMES[n]) }))}
            locked={locked}
            onPick={onAnswer}
          />
        </div>
      )
    case 'is-polygon':
      return (
        <div className="shapes-exercise">
          <PolygonFigure sides={e.sides} variant={e.variant} rotation={e.rotation} label="Una figura" />
          <AnswerOptions
            options={[
              { value: 'sí', label: 'Sí' },
              { value: 'no', label: 'No' },
            ]}
            locked={locked}
            onPick={onAnswer}
          />
        </div>
      )
    case 'vertices':
      return (
        <div className="shapes-exercise">
          <PolygonFigure sides={e.sides} variant={e.variant} rotation={e.rotation} label="Un polígono" />
          <AnswerOptions
            options={SIDE_COUNTS.map((n) => ({ value: n, label: n }))}
            locked={locked}
            onPick={onAnswer}
          />
        </div>
      )
    case 'rect-kind':
      return (
        <div className="shapes-exercise">
          <GridShape footprint={e.footprint} label="Una figura con cuatro ángulos rectos" />
          <AnswerOptions
            options={[
              { value: 'cuadrado', label: 'Cuadrado' },
              { value: 'rectángulo', label: 'Rectángulo' },
            ]}
            locked={locked}
            onPick={onAnswer}
          />
        </div>
      )
    case 'perimeter-grid':
    case 'area-grid':
      return (
        <div className="shapes-exercise">
          <GridShape
            footprint={e.footprint}
            // Con la solución a la vista, se muestra lo que había que contar.
            mode={revealed ? (e.kind === 'perimeter-grid' ? 'outline' : 'count') : 'plain'}
            label="Una figura sobre una cuadrícula"
          />
          <NumberPad locked={locked} onSubmit={onAnswer} />
        </div>
      )
    case 'perimeter-sides':
      return (
        <div className="shapes-exercise">
          <PolygonFigure
            sides={e.lengths.length}
            variant={e.variant}
            rotation={e.rotation}
            lengths={e.lengths}
            label="Un polígono con la medida de cada lado"
          />
          <NumberPad locked={locked} onSubmit={onAnswer} />
        </div>
      )
  }
}
