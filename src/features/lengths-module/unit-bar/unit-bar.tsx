import { at } from '../../../lib/at'
import './unit-bar.css'

/** Una unidad grande hecha de partes iguales que van cayendo una a una. */
export function UnitBar({
  parts,
  partLabel,
  total,
  delay = 0,
}: {
  parts: number
  partLabel: string
  total: string
  /** Segundo en el que cae la primera parte. */
  delay?: number
}) {
  return (
    <div className="unit-bar" role="img" aria-label={`${parts} partes de ${partLabel}: ${total}`}>
      <div className="parts" style={{ gridTemplateColumns: `repeat(${parts}, 1fr)` }}>
        {Array.from({ length: parts }, (_, i) => (
          <span key={i} className="drop" style={at(delay + i * 0.2)}>
            {partLabel}
          </span>
        ))}
      </div>
      <b className="pop" style={at(delay + parts * 0.2 + 0.3)}>
        {total}
      </b>
    </div>
  )
}
