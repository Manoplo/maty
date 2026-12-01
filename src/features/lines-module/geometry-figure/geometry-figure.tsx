import { at } from '../../../lib/at'
import { drawingOf, type Figure } from './geometry-figure.utils'
import './geometry-figure.css'

export function GeometryFigure({
  figure,
  rotation = 0,
  label,
  delay,
}: {
  figure: Figure
  rotation?: number
  /** Descripción para lectores de pantalla; no debe dar la respuesta de un ejercicio. */
  label: string
  /** Si se indica, la figura se traza a partir de ese segundo. */
  delay?: number
}) {
  const { strokes, dots = [], arrows = [], arc } = drawingOf(figure)
  const animated = delay !== undefined
  const trace = (order: number) =>
    animated ? { className: 'stroke trace', style: at(delay + order * 0.7) } : { className: 'stroke' }
  const end = animated ? { className: 'pop', style: at(delay + strokes.length * 0.7) } : {}

  return (
    <svg className="geometry-figure" viewBox="0 0 200 200" role="img" aria-label={label}>
      <g transform={`rotate(${rotation} 100 100)`}>
        {strokes.map((d, i) => (
          <path key={d + i} d={d} pathLength={1} {...trace(i)} />
        ))}
        <g {...end}>
          {arc && <path className="arc" d={arc} />}
          {arrows.map((d) => (
            <path key={d} className="stroke" d={d} />
          ))}
          {dots.map(([x, y]) => (
            <rect key={`${x} ${y}`} className="dot" x={x - 7} y={y - 7} width="14" height="14" />
          ))}
        </g>
      </g>
    </svg>
  )
}
