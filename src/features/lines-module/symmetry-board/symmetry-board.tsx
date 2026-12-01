import { BOARD } from '../../../data/generate-geometry'
import { at } from '../../../lib/at'
import './symmetry-board.css'

const CELLS = Array.from({ length: BOARD.columns * BOARD.rows }, (_, i) => i)

/** Tablero con el eje en medio. Con `onToggle`, la mitad derecha se puede pintar. */
export function SymmetryBoard({
  filled,
  added = [],
  locked = false,
  delay,
  label,
  onToggle,
}: {
  /** Casillas que forman parte de la figura desde el principio. */
  filled: number[]
  /** Casillas pintadas en la mitad derecha. */
  added?: number[]
  locked?: boolean
  /** Si se indica, `added` aparece a partir de ese segundo. */
  delay?: number
  label: string
  onToggle?: (cell: number) => void
}) {
  return (
    <div className="symmetry-board" role={onToggle ? 'group' : 'img'} aria-label={label}>
      {CELLS.map((cell) => {
        const column = cell % BOARD.columns
        const editable = onToggle && column >= BOARD.columns / 2
        const isAdded = added.includes(cell)
        const order = added.indexOf(cell)
        const className = [
          'cell',
          column === BOARD.columns / 2 ? 'axis' : '',
          filled.includes(cell) ? 'filled' : '',
          isAdded ? 'added' : '',
          isAdded && delay !== undefined ? 'pop' : '',
        ].join(' ')
        const style = isAdded && delay !== undefined ? at(delay + order * 0.35) : undefined
        return editable ? (
          <button
            key={cell}
            type="button"
            className={className}
            disabled={locked}
            aria-pressed={isAdded}
            aria-label={`Fila ${Math.floor(cell / BOARD.columns) + 1}, columna ${column + 1}`}
            onClick={() => onToggle(cell)}
          />
        ) : (
          <span key={cell} className={className} style={style} />
        )
      })}
    </div>
  )
}
