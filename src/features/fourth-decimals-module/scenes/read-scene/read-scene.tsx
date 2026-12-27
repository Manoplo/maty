import { at } from '../../../../lib/at'
import './read-scene.css'

const COLUMNS = [
  { name: 'unidades', digit: '3' },
  { name: 'décimas', digit: '4' },
  { name: 'centésimas', digit: '5' },
]

export function ReadScene() {
  return (
    <div className="fourth-decimal-read-scene">
      <ol>
        {COLUMNS.map((column, i) => (
          <li key={column.name} className="pop" style={at(i * 0.8)}>
            <span>{column.name}</span>
            <b>{column.digit}</b>
            {i === 0 && <i aria-hidden="true">,</i>}
          </li>
        ))}
      </ol>
      <p className="pop" style={at(2.8)}>
        3,45 = 3 + 0,4 + 0,05
      </p>
      <p className="note pop" style={at(3.6)}>
        tres unidades y cuarenta y cinco centésimas
      </p>
    </div>
  )
}
