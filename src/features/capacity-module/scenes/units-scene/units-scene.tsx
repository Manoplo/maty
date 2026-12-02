import { at } from '../../../../lib/at'
import './units-scene.css'

const CHOICES = [
  { unit: 'ml', thing: 'Una cucharada de jarabe' },
  { unit: 'l', thing: 'Una bañera' },
  { unit: 'g', thing: 'Una galleta' },
  { unit: 'kg', thing: 'Una sandía' },
]

export function UnitsScene() {
  return (
    <ul className="capacity-units-scene">
      {CHOICES.map(({ unit, thing }, i) => (
        <li key={unit} className="drop" style={at(0.3 + i * 0.9)}>
          <b>{unit}</b>
          <span>{thing}</span>
        </li>
      ))}
    </ul>
  )
}
