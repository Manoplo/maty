import { at } from '../../../../lib/at'
import './choose-scene.css'

const ROWS = [
  { unit: 'mm', example: 'el grosor de una moneda' },
  { unit: 'cm', example: 'el largo de un lápiz' },
  { unit: 'm', example: 'la altura de una puerta' },
  { unit: 'km', example: 'la distancia entre dos ciudades' },
]

export function ChooseScene() {
  return (
    <ul className="fourth-choose-scene">
      {ROWS.map((row, i) => (
        <li key={row.unit} className="pop" style={at(i * 0.9)}>
          <b>{row.unit}</b>
          <span>{row.example}</span>
        </li>
      ))}
    </ul>
  )
}
