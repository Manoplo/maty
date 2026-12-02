import { at } from '../../../lib/at'
import { closedPath, labelAt, NOT_POLYGONS, pointsOf } from './polygon-figure.utils'
import './polygon-figure.css'

/** Un polígono regular o no; con `sides` 0, uno de los dibujos que no lo son. */
export function PolygonFigure({
  sides,
  variant = 0,
  rotation = 0,
  label,
  delay,
  vertices = false,
  lengths,
}: {
  sides: number
  variant?: number
  rotation?: number
  /** Descripción para lectores de pantalla; no debe dar la respuesta de un ejercicio. */
  label: string
  /** Si se indica, la figura se traza a partir de ese segundo. */
  delay?: number
  /** Marca los vértices. */
  vertices?: boolean
  /** Lo que mide cada lado, en centímetros. */
  lengths?: number[]
}) {
  const animated = delay !== undefined
  const start = delay ?? 0
  const notPolygon = sides === 0
  const points = notPolygon ? [] : pointsOf(sides, variant, rotation)
  const drawing = notPolygon ? NOT_POLYGONS[variant] : { d: closedPath(points), open: false }
  const pop = (offset: number) => (animated ? { className: 'pop', style: at(start + offset) } : {})

  return (
    <svg className="polygon-figure" viewBox="-10 -10 220 220" role="img" aria-label={label}>
      {!drawing.open && <path className="fill" d={drawing.d} {...pop(0.4)} />}
      <path
        className={animated ? 'stroke trace' : 'stroke'}
        d={drawing.d}
        pathLength={1}
        style={animated ? at(start) : undefined}
      />
      {vertices &&
        points.map(([x, y], i) => (
          <rect key={`${x} ${y}`} className="dot pop" x={x - 7} y={y - 7} width="14" height="14" style={at(start + 1 + i * 0.3)} />
        ))}
      {lengths &&
        points.map((from, i) => {
          const [x, y] = labelAt(from, points[(i + 1) % points.length])
          return (
            <text key={i} className="length" x={x} y={y}>
              {lengths[i]} cm
            </text>
          )
        })}
    </svg>
  )
}
