import { at } from '../../lib/at'
import { polar } from '../../lib/polar'
import './protractor.css'

/** Un transportador con un ángulo medido desde el lado derecho del cero. */
export function Protractor({
  degrees,
  label,
  delay,
}: {
  degrees: number
  /** Descripción para lectores de pantalla; no debe dar la respuesta de un ejercicio. */
  label: string
  /** Si se indica, el lado del ángulo gira desde el cero a partir de ese segundo. */
  delay?: number
}) {
  const ticks = Array.from({ length: 19 }, (_, i) => i * 10)
  return (
    <svg className="protractor" viewBox="0 0 200 112" role="img" aria-label={label}>
      <path className="body" d="M8 100A92 92 0 0 1 192 100Z" />
      {ticks.map((d) => {
        const [x1, y1] = polar(d, 92)
        const [x2, y2] = polar(d, d % 30 === 0 ? 76 : 83)
        return <path key={d} className="tick" d={`M${x1} ${y1}L${x2} ${y2}`} />
      })}
      {[0, 30, 60, 90, 120, 150, 180].map((d) => {
        const [x, y] = polar(d, 66)
        return (
          <text key={d} x={x} y={y}>
            {d}
          </text>
        )
      })}
      <path className="base" d="M8 100H192" />
      <path
        className={delay === undefined ? 'ray' : 'ray swing'}
        style={delay === undefined ? { rotate: `${-degrees}deg` } : { ...at(delay), ['--to' as string]: `${-degrees}deg` }}
        d="M100 100H190"
      />
      <rect className="pin" x="95" y="95" width="10" height="10" />
    </svg>
  )
}
