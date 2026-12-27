import { DoubleTable } from '../../../../componentes/double-table/double-table'
import { doubleData } from '../../../../data/generate-fourth-stats'

export function DoubleScene() {
  return (
    <DoubleTable
      {...doubleData({
        theme: 0,
        values: [
          [8, 5, 12],
          [6, 9, 4],
          [10, 7, 11],
        ],
      })}
      mark={{ row: 1, column: 2 }}
      delay={0.5}
    />
  )
}
