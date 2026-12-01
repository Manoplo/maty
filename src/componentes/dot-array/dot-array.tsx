import { at } from '../../lib/at'
import './dot-array.css'

/** Una cuadrícula de cuadrados: filas iguales para ver una multiplicación. */
export function DotArray({
  rows,
  columns,
  delay,
}: {
  rows: number
  columns: number
  /** Si se indica, las filas entran una tras otra a partir de ese segundo. */
  delay?: number
}) {
  const start = (row: number) => (delay === undefined ? 0 : delay + row * 0.5)
  return (
    <div
      className="dot-array"
      style={{ gridTemplateColumns: `repeat(${columns}, var(--dot, 1.2rem))` }}
      role="img"
      aria-label={`${rows} filas de ${columns} cuadrados`}
    >
      {Array.from({ length: rows * columns }, (_, i) => (
        <i key={i} className="pop" style={at(start(Math.floor(i / columns)))} />
      ))}
    </div>
  )
}
