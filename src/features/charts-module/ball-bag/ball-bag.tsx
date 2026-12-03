import { BALL_NAMES, BALLS, countBalls, type Ball } from '../../../data/generate-charts'
import { at } from '../../../lib/at'
import './ball-bag.css'

const describe = (balls: Ball[]) =>
  BALLS.filter((b) => countBalls(balls, b) > 0)
    .map((b) => `${countBalls(balls, b)} de color ${BALL_NAMES[b]}`)
    .join(', ')

/** Una bolsa abierta con sus bolas. Cada color lleva además su inicial, para no depender solo del color. */
export function BallBag({ balls, delay }: { balls: Ball[]; delay?: number }) {
  return (
    <div className="ball-bag" role="img" aria-label={`Una bolsa con ${balls.length} bolas: ${describe(balls)}`}>
      {balls.map((ball, i) => (
        <i
          key={i}
          className={`${ball}${delay === undefined ? '' : ' drop'}`}
          style={delay === undefined ? undefined : at(delay + i * 0.15)}
        >
          {BALL_NAMES[ball].slice(0, 2)}
        </i>
      ))}
    </div>
  )
}
