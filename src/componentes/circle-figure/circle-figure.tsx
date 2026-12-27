import { at } from '../../lib/at'
import { polar } from '../../lib/polar'
import './circle-figure.css'

export type CirclePart = 'circumference' | 'disk' | 'radius' | 'diameter' | 'chord' | 'arc' | 'tangent' | 'sector'

const R = 70
const point = (degrees: number) => polar(degrees, R).join(' ')

/** La parte resaltada de una circunferencia: la línea, el círculo entero, o una de sus partes. */
const HIGHLIGHTS: Partial<Record<CirclePart, string>> = {
  radius: `M100 100L${point(40)}`,
  diameter: `M${point(160)}L${point(-20)}`,
  chord: `M${point(205)}L${point(335)}`,
  arc: `M${point(30)}A${R} ${R} 0 0 0 ${point(130)}`,
  tangent: 'M25 170H175',
}

const SECTOR = `M100 100L${point(20)}A${R} ${R} 0 0 0 ${point(110)}Z`

/** Una circunferencia con su centro y, resaltada, una de sus partes. */
export function CircleFigure({
  part,
  label,
  delay,
}: {
  part: CirclePart
  /** Descripción para lectores de pantalla; no debe dar la respuesta de un ejercicio. */
  label: string
  /** Si se indica, la parte resaltada se dibuja a partir de ese segundo. */
  delay?: number
}) {
  const animated = delay !== undefined
  const highlight = HIGHLIGHTS[part]
  return (
    <svg className="circle-figure" viewBox="0 0 200 200" role="img" aria-label={label}>
      <circle className={part === 'disk' ? 'ring disk' : 'ring'} cx="100" cy="100" r={R} />
      {part === 'sector' && (
        <path className={animated ? 'sector pop' : 'sector'} style={animated ? at(delay) : undefined} d={SECTOR} />
      )}
      {highlight && (
        <path
          className={animated ? 'hi trace' : 'hi'}
          d={highlight}
          pathLength={1}
          style={animated ? at(delay) : undefined}
        />
      )}
      {part === 'tangent' && <rect className="touch" x="93" y="163" width="14" height="14" />}
      <rect className="center" x="95" y="95" width="10" height="10" />
    </svg>
  )
}
