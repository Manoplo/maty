import { at } from '../../lib/at'
import './share-plates.css'

/** Platos iguales con lo que toca a cada uno y, aparte, lo que sobra. */
export function SharePlates({
  plates,
  each,
  left = 0,
  delay,
}: {
  plates: number
  each: number
  left?: number
  /** Si se indica, los objetos se reparten uno a uno a partir de ese segundo. */
  delay?: number
}) {
  const dealt = (order: number) =>
    delay === undefined ? {} : { className: 'drop', style: at(delay + order * 0.25) }

  return (
    <div
      className="share-plates"
      role="img"
      aria-label={`${plates} platos con ${each} en cada uno${left ? ` y sobran ${left}` : ''}`}
    >
      {Array.from({ length: plates }, (_, plate) => (
        <span key={plate} className="plate">
          {/* El orden de reparto es una vuelta por todos los platos. */}
          {Array.from({ length: each }, (_, round) => (
            <i key={round} {...dealt(round * plates + plate)} />
          ))}
        </span>
      ))}
      {left > 0 && (
        <span className="left">
          <b>Sobran</b>
          {Array.from({ length: left }, (_, i) => (
            <i key={i} {...dealt(plates * each + i)} />
          ))}
        </span>
      )}
    </div>
  )
}
