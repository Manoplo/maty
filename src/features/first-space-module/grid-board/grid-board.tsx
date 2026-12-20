import type { ReactNode } from 'react'
import { GRID } from '../../../data/generate-first-space'
import './grid-board.css'

/** Cuadrícula de los recorridos. Con `onPick`, las casillas se pueden tocar. */
export function GridBoard({
  marks,
  locked = false,
  onPick,
}: {
  /** Lo que hay en cada casilla, por su número: de izquierda a derecha y de arriba abajo. */
  marks: Record<number, ReactNode>
  locked?: boolean
  onPick?: (cell: number) => void
}) {
  return (
    <div className="grid-board" style={{ gridTemplateColumns: `repeat(${GRID}, var(--cell))` }}>
      {Array.from({ length: GRID * GRID }, (_, cell) =>
        onPick ? (
          <button
            key={cell}
            type="button"
            aria-label={`Fila ${Math.floor(cell / GRID) + 1}, columna ${(cell % GRID) + 1}`}
            disabled={locked}
            onClick={() => onPick(cell)}
          >
            {marks[cell]}
          </button>
        ) : (
          <span key={cell}>{marks[cell]}</span>
        ),
      )}
    </div>
  )
}
