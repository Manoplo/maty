import { at } from '../../../../lib/at'
import './times-scene.css'

const ROWS = ['2 + 2 + 2 = 6', '3 veces 2', '3 × 2 = 6']

export function TimesScene() {
  return (
    <ol className="first-times">
      {ROWS.map((row, i) => (
        <li key={row} className="drop" style={at(0.3 + i * 1.2)}>
          {row}
        </li>
      ))}
    </ol>
  )
}
