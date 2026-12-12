import { at } from '../../lib/at'
import { PixelSprite } from '../pixel-sprite/pixel-sprite'
import { THING_ART, THING_NAMES, type Thing } from './counters.utils'
import './counters.css'

/** Un grupo de objetos para contar, en filas de cinco. */
export function Counters({
  thing,
  count,
  crossed = 0,
  delay,
  numbered = false,
  secret = false,
}: {
  thing: Thing
  count: number
  /** Los últimos, tachados: los que se quitan. */
  crossed?: number
  /** Si se indica, entran uno a uno a partir de ese segundo. */
  delay?: number
  /** Cada objeto lleva debajo su número, como al contarlo. */
  numbered?: boolean
  /** El lector de pantalla no dice cuántos hay: es la pregunta. */
  secret?: boolean
}) {
  const { one, many } = THING_NAMES[thing]
  const label = secret
    ? `Un grupo de ${many}`
    : `${count} ${count === 1 ? one : many}${crossed ? `, ${crossed} tachados` : ''}`
  return (
    <span className="counters" role="img" aria-label={label}>
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className={`${delay === undefined ? '' : 'pop'} ${i >= count - crossed ? 'crossed' : ''}`}
          style={at((delay ?? 0) + i * 0.3)}
        >
          <PixelSprite {...THING_ART[thing]} />
          {numbered && <b>{i + 1}</b>}
        </span>
      ))}
    </span>
  )
}
