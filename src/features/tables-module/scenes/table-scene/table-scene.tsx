import { at } from '../../../../lib/at'
import './table-scene.css'

const NUMBERS = [1, 2, 3, 4, 5]

export function TableScene() {
  return (
    <div className="table-scene" role="img" aria-label="En la tabla pitagórica, la fila del 3 y la columna del 4 se cruzan en el 12">
      {[0, ...NUMBERS].map((row) =>
        [0, ...NUMBERS].map((column) => {
          const header = row === 0 || column === 0
          const path = (row === 3 && column <= 4) || (column === 4 && row <= 3)
          const text = row === 0 && column === 0 ? '×' : header ? row + column : row * column
          return (
            <b
              key={`${row}-${column}`}
              className={`${header ? 'head' : ''} ${path ? 'path mark' : 'pop'}`}
              style={at(path ? 2 + Math.min(row, column) * 0.25 : 0.1 * (row + column))}
            >
              {text}
            </b>
          )
        }),
      )}
    </div>
  )
}
