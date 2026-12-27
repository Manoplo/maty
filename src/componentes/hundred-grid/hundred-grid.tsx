import { at } from '../../lib/at'
import './hundred-grid.css'

/** Una cuadrícula de 100 cuadrados: una unidad. Cada columna son 10 centésimas, una décima. */
export function HundredGrid({
  painted,
  label,
  delay,
}: {
  /** Cuántas centésimas están pintadas, columna a columna. */
  painted: number
  /** Descripción para lectores de pantalla; vacía si la pregunta es qué número hay. */
  label: string
  /** Si se indica, los cuadrados se pintan de columna en columna a partir de ese segundo. */
  delay?: number
}) {
  return (
    <div className="hundred-grid" role="img" aria-label={label}>
      {Array.from({ length: 100 }, (_, i) => (
        <i
          key={i}
          className={`${i < painted ? 'on' : ''}${delay !== undefined && i < painted ? ' pop' : ''}`}
          style={delay === undefined || i >= painted ? undefined : at(delay + Math.floor(i / 10) * 0.35 + (i % 10) * 0.02)}
        />
      ))}
    </div>
  )
}
