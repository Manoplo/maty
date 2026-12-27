import { at } from '../../lib/at'
import { polar } from '../../lib/polar'
import './regular-polygon.css'

/** Un polígono regular: todos sus lados y ángulos son iguales. Con `ticks`, cada lado lleva su rayita. */
export function RegularPolygon({
  sides,
  rotation = 90,
  ticks = false,
  label,
  delay,
}: {
  sides: number
  /** Dónde está el primer vértice, en grados; por defecto, arriba. */
  rotation?: number
  /** Una rayita en medio de cada lado: todos miden lo mismo. */
  ticks?: boolean
  /** Descripción para lectores de pantalla; no debe dar la respuesta de un ejercicio. */
  label: string
  delay?: number
}) {
  const points = Array.from({ length: sides }, (_, i) => polar(rotation + (i * 360) / sides, 76))
  const path = `M${points.map((p) => p.join(' ')).join('L')}Z`
  const animated = delay !== undefined
  return (
    <svg className="regular-polygon" viewBox="0 0 200 200" role="img" aria-label={label}>
      <path
        className={animated ? 'stroke trace' : 'stroke'}
        d={path}
        pathLength={1}
        style={animated ? at(delay) : undefined}
      />
      {ticks &&
        points.map((from, i) => {
          const to = points[(i + 1) % sides]
          const [mx, my] = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2]
          // La rayita es perpendicular al lado.
          const [dx, dy] = [to[0] - from[0], to[1] - from[1]]
          const length = Math.hypot(dx, dy)
          const [nx, ny] = [(-dy / length) * 8, (dx / length) * 8]
          return (
            <path
              key={i}
              className={animated ? 'tick pop' : 'tick'}
              style={animated ? at(delay + 0.8 + i * 0.15) : undefined}
              d={`M${mx - nx} ${my - ny}L${mx + nx} ${my + ny}`}
            />
          )
        })}
    </svg>
  )
}
