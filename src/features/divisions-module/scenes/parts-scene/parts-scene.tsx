import { at } from '../../../../lib/at'
import './parts-scene.css'

const PARTS = [
  { area: 'dividend', value: 17, name: 'dividendo' },
  { area: 'divisor', value: 5, name: 'divisor' },
  { area: 'quotient', value: 3, name: 'cociente' },
  { area: 'remainder', value: 2, name: 'resto' },
]

export function PartsScene() {
  return (
    <div className="division-parts" role="img" aria-label="17 entre 5: cociente 3 y resto 2, colocados en la caja">
      {PARTS.map((part, i) => (
        <p key={part.area} className={`${part.area} pop`} style={at(0.3 + i * 1.2)}>
          <b>{part.value}</b>
          <span>{part.name}</span>
        </p>
      ))}
    </div>
  )
}
