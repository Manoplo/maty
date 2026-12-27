import { AnswerOptions } from '../../../componentes/answer-options/answer-options'
import { CircleFigure } from '../../../componentes/circle-figure/circle-figure'
import { GeometryFigure } from '../../../componentes/geometry-figure/geometry-figure'
import { NumberPad } from '../../../componentes/number-pad/number-pad'
import { PolygonFigure } from '../../../componentes/polygon-figure/polygon-figure'
import { Protractor } from '../../../componentes/protractor/protractor'
import { RegularPolygon } from '../../../componentes/regular-polygon/regular-polygon'
import { ANGLES, LINE_KINDS, RELATIONS } from '../../../data/generate-geometry'
import {
  PART_FIGURE,
  WHICH_CIRCLE,
  type FourthGeometryAnswer,
  type FourthGeometryExercise as Exercise,
} from '../../../data/generate-fourth-geometry'
import type { ExerciseProps } from '../../module-player/module-content'
import './fourth-geometry-exercise.css'

const words = (values: readonly string[]) =>
  values.map((value) => ({ value, label: value[0].toUpperCase() + value.slice(1) }))

export function FourthGeometryExercise({ exercise: e, locked, onAnswer }: ExerciseProps<Exercise, FourthGeometryAnswer>) {
  switch (e.kind) {
    case 'line-kind':
      return (
        <div className="fourth-geometry-exercise">
          <GeometryFigure figure={{ type: 'line-kind', kind: e.answer }} rotation={e.rotation} label="Un dibujo de una línea" />
          <AnswerOptions options={words(LINE_KINDS)} locked={locked} onPick={onAnswer} />
        </div>
      )
    case 'relation':
      return (
        <div className="fourth-geometry-exercise">
          <GeometryFigure
            figure={{ type: 'relation', relation: e.answer, crossing: e.crossing }}
            rotation={e.rotation}
            label="Dibujo de dos rectas"
          />
          <AnswerOptions options={words(RELATIONS)} locked={locked} onPick={onAnswer} />
        </div>
      )
    case 'angle-kind':
      return (
        <div className="fourth-geometry-exercise">
          <GeometryFigure figure={{ type: 'angle', degrees: e.degrees }} rotation={e.rotation} label="Dibujo de un ángulo" />
          <AnswerOptions options={words(ANGLES)} locked={locked} onPick={onAnswer} />
        </div>
      )
    case 'measure':
      return (
        <div className="fourth-geometry-exercise">
          <Protractor degrees={e.degrees} label="Un transportador con un ángulo" />
          <AnswerOptions options={e.options.map((d) => ({ value: d, label: `${d}°` }))} locked={locked} onPick={onAnswer} />
        </div>
      )
    case 'regular':
      return (
        <div className="fourth-geometry-exercise">
          <AnswerOptions
            options={e.variants.map((variant, value) => ({
              value,
              label:
                variant === 0 ? (
                  <RegularPolygon sides={e.sides} label="Un polígono" />
                ) : (
                  <PolygonFigure sides={e.sides} variant={variant} label="Un polígono" />
                ),
            }))}
            locked={locked}
            onPick={onAnswer}
          />
        </div>
      )
    case 'polygon-name':
      return (
        <div className="fourth-geometry-exercise">
          <RegularPolygon sides={e.sides} ticks label="Un polígono regular con sus lados marcados" />
          <AnswerOptions options={e.options.map((o) => ({ value: o, label: o }))} locked={locked} onPick={onAnswer} />
        </div>
      )
    case 'count':
      return (
        <div className="fourth-geometry-exercise">
          <NumberPad maxDigits={1} locked={locked} onSubmit={onAnswer} />
        </div>
      )
    case 'circle-part':
      return (
        <div className="fourth-geometry-exercise">
          <CircleFigure part={PART_FIGURE[e.part]} label="Una circunferencia con una parte marcada" />
          <AnswerOptions options={e.options.map((o) => ({ value: o, label: o }))} locked={locked} onPick={onAnswer} />
        </div>
      )
    case 'circle-which':
      return (
        <div className="fourth-geometry-exercise">
          <CircleFigure
            part={e.which === 'círculo' ? 'disk' : 'circumference'}
            label={e.which === 'círculo' ? 'Una figura redonda llena' : 'Una línea redonda vacía por dentro'}
          />
          <AnswerOptions options={words(WHICH_CIRCLE)} locked={locked} onPick={onAnswer} />
        </div>
      )
    case 'radius-diameter':
      return (
        <div className="fourth-geometry-exercise">
          <NumberPad maxDigits={2} locked={locked} onSubmit={onAnswer} />
        </div>
      )
  }
}

