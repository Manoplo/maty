import { at } from '../../../../lib/at'
import './choose-scene.css'

const ROWS = [
  { unit: 'ml', example: 'una cucharada de jarabe' },
  { unit: 'l', example: 'una botella de agua' },
  { unit: 'g', example: 'una manzana' },
  { unit: 'kg', example: 'una persona' },
]

export function ChooseScene() {
  return (
    <ul className="fourth-capacity-choose-scene">
      {ROWS.map((row, i) => (
        <li key={row.unit} className="pop" style={at(i * 0.9)}>
          <b>{row.unit}</b>
          <span>{row.example}</span>
        </li>
      ))}
    </ul>
  )
}
