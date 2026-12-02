import { at } from '../../../lib/at'
import type { Time } from '../../../data/generate-time-money'
import './clock.css'

const NUMBERS = Array.from({ length: 12 }, (_, i) => i + 1)
const place = (n: number, radius: number) => {
  const angle = (n * 30 * Math.PI) / 180
  return [100 + radius * Math.sin(angle), 100 - radius * Math.cos(angle)]
}

/** Reloj de agujas. Con `delay`, las agujas giran desde las 12 a partir de ese segundo. */
export function Clock({ time, delay, label }: { time: Time; delay?: number; label: string }) {
  const minuteAngle = time.minute * 6
  const hourAngle = (time.hour % 12) * 30 + time.minute / 2
  const hand = (angle: number, length: number, className: string) => (
    <path
      className={className}
      d={`M100 100V${100 - length}`}
      style={{ rotate: `${angle}deg`, transformOrigin: '100px 100px' }}
    />
  )

  return (
    <svg
      className={delay === undefined ? 'clock' : 'clock animated'}
      style={delay === undefined ? undefined : at(delay)}
      viewBox="0 0 200 200"
      role="img"
      aria-label={label}
    >
      <circle className="face" cx="100" cy="100" r="92" />
      {Array.from({ length: 60 }, (_, i) => {
        const [x1, y1] = place(i / 2, i % 5 === 0 ? 76 : 82)
        const [x2, y2] = place(i / 2, 88)
        return <path key={i} className={i % 5 === 0 ? 'tick big' : 'tick'} d={`M${x1} ${y1}L${x2} ${y2}`} />
      })}
      {NUMBERS.map((n) => {
        const [x, y] = place(n, 64)
        return (
          <text key={n} x={x} y={y}>
            {n}
          </text>
        )
      })}
      {hand(hourAngle, 44, 'hour-hand')}
      {hand(minuteAngle, 68, 'minute-hand')}
      <rect className="pin" x="95" y="95" width="10" height="10" />
    </svg>
  )
}
