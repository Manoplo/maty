import { at } from '../../lib/at'
import { fitter, HEIGHT, rightMark, WIDTH, type ShapeDrawing } from './flat-shape.utils'
import './flat-shape.css'

const path = (points: [number, number][], close = true) => `M${points.map((p) => p.join(' ')).join('L')}${close ? 'Z' : ''}`

/** Un polígono con sus medidas, sus alturas o diagonales a rayas y sus ángulos rectos. */
export function FlatShape({
  drawing,
  label,
  delay,
}: {
  drawing: ShapeDrawing
  /** Descripción para lectores de pantalla; no debe dar la respuesta de un ejercicio. */
  label: string
  /** Si se indica, la figura se traza a partir de ese segundo. */
  delay?: number
}) {
  const { points, labels = [], dashed = [], rights = [] } = drawing
  // Se ajusta con todos los puntos para que las líneas a rayas también quepan.
  const fit = fitter([...points, ...dashed.flat()])
  const screen = points.map(fit)
  const animated = delay !== undefined
  const start = delay ?? 0
  return (
    <svg className="flat-shape" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={label}>
      <path className="fill" d={path(screen)} />
      <path
        className={animated ? 'edge trace' : 'edge'}
        d={path(screen)}
        pathLength={1}
        style={animated ? at(start) : undefined}
      />
      {dashed.map(([from, to], i) => (
        <path
          key={i}
          className={animated ? 'dash pop' : 'dash'}
          style={animated ? at(start + 0.8) : undefined}
          d={path([fit(from), fit(to)], false)}
        />
      ))}
      {rights.map((i) => (
        <path
          key={i}
          className="right"
          d={path(rightMark(screen[(i + screen.length - 1) % screen.length], screen[i], screen[(i + 1) % screen.length]), false)}
        />
      ))}
      {labels.map((l, i) => {
        const [x, y] = fit(l.at)
        return (
          <text key={i} className={animated ? 'measure pop' : 'measure'} style={animated ? at(start + 1.1 + i * 0.2) : undefined} x={x + (l.dx ?? 0)} y={y + (l.dy ?? 0)}>
            {l.text}
          </text>
        )
      })}
    </svg>
  )
}
