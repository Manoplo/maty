import { at } from '../../../../lib/at'
import { DataTable } from '../../../../componentes/data-table/data-table'
import './table-scene.css'

export function TableScene() {
  return (
    <div className="charts-scene">
      <DataTable survey={{ theme: 0, values: [6, 9, 4, 3] }} delay={0.3} />
      <p className="pop" style={at(3)}>
        Plátano: <b>9 votos</b>.
      </p>
    </div>
  )
}
