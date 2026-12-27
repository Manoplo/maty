import { at } from '../../lib/at'
import './double-table.css'

export interface DoubleTableProps {
  title: string
  rows: string[]
  columns: string[]
  values: number[][]
  /** Fila y columna que se resaltan, con su cruce. */
  mark?: { row?: number; column?: number }
  /** Si se indica, la fila y la columna marcadas aparecen a partir de ese segundo. */
  delay?: number
  /** Una sola fila, como un registro de temperaturas. */
  corner?: string
}

/** Una tabla de doble entrada: filas y columnas con un número en cada cruce. */
export function DoubleTable({ title, rows, columns, values, mark, delay, corner = '' }: DoubleTableProps) {
  const highlight = (row: number, column: number) =>
    (mark?.row === row ? ' row-mark' : '') + (mark?.column === column ? ' column-mark' : '')
  const cross = (row: number, column: number) => mark?.row === row && mark?.column === column
  return (
    <table className="double-table">
      <caption>{title}</caption>
      <thead>
        <tr>
          <th scope="col">{corner}</th>
          {columns.map((c, column) => (
            <th key={c} scope="col" className={mark?.column === column ? 'column-mark' : undefined}>
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, row) => (
          <tr key={r}>
            <th scope="row" className={mark?.row === row ? 'row-mark' : undefined}>
              {r}
            </th>
            {columns.map((c, column) => (
              <td
                key={c}
                className={`${highlight(row, column)}${cross(row, column) ? ' cross' : ''}${delay === undefined || !(mark?.row === row || mark?.column === column) ? '' : ' mark'}`}
                style={delay === undefined ? undefined : at(delay + (cross(row, column) ? 1.2 : 0))}
              >
                {values[row][column]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
