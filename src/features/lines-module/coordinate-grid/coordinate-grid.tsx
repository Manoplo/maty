import { GRID_COLUMNS, GRID_ROWS } from '../../../data/generate-geometry'
import './coordinate-grid.css'

/** Cuadrícula de posiciones. Con `onPick`, las casillas se pueden tocar. */
export function CoordinateGrid({
  star,
  locked = false,
  tried = [],
  onPick,
}: {
  /** Casilla con la estrella. */
  star?: string
  locked?: boolean
  /** Casillas ya probadas sin acierto. */
  tried?: string[]
  onPick?: (cell: string) => void
}) {
  // La fila 1 es la de abajo.
  const rows = GRID_ROWS.toReversed()

  const mark = (
    <svg viewBox="0 0 10 10" aria-hidden="true">
      <path d="M5 0L6.5 3.5L10 5L6.5 6.5L5 10L3.5 6.5L0 5L3.5 3.5Z" />
    </svg>
  )

  return (
    <div className="coordinate-grid">
      {rows.map((row) => (
        <div key={row} className="line">
          <b>{row}</b>
          {GRID_COLUMNS.map((column) => {
            const cell = `${column}${row}`
            const content = star === cell && mark
            return onPick ? (
              <button
                key={cell}
                type="button"
                className={tried.includes(cell) ? 'cell tried' : 'cell'}
                disabled={locked || tried.includes(cell)}
                aria-label={`Casilla ${cell}${star === cell ? ', correcta' : ''}`}
                onClick={() => onPick(cell)}
              >
                {content}
              </button>
            ) : (
              <span key={cell} className="cell" role={content ? 'img' : undefined} aria-label={content ? 'estrella' : undefined}>
                {content}
              </span>
            )
          })}
        </div>
      ))}
      <div className="line">
        <b />
        {GRID_COLUMNS.map((column) => (
          <b key={column}>{column}</b>
        ))}
      </div>
    </div>
  )
}
