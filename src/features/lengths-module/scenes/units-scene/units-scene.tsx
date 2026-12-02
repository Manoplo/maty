import { at } from '../../../../lib/at'
import './units-scene.css'

const CHOICES = [
  { unit: 'mm', thing: 'El grosor de una moneda' },
  { unit: 'cm', thing: 'El largo de un lápiz' },
  { unit: 'm', thing: 'El largo de la clase' },
  { unit: 'km', thing: 'Un viaje a otra ciudad' },
]

export function UnitsScene() {
  return (
    <ul className="units-scene">
      {CHOICES.map(({ unit, thing }, i) => (
        <li key={unit} className="drop" style={at(0.3 + i * 0.9)}>
          <b>{unit}</b>
          <span>{thing}</span>
        </li>
      ))}
    </ul>
  )
}
