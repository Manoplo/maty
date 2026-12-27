import { PROBLEMS } from '../../../../data/generate-fourth-products'
import { at } from '../../../../lib/at'
import './problem-scene.css'

const PARTS = [
  { name: 'Datos', text: '24 botes en cada caja y 35 cajas.' },
  { name: 'Operación', text: 'Son grupos iguales: 24 × 35 = 840.' },
  { name: 'Respuesta', text: 'En total hay 840 botes.' },
]

export function ProblemScene() {
  return (
    <div className="fourth-products-problem">
      <p className="pop">{PROBLEMS[0]('24', '35')}</p>
      <dl>
        {PARTS.map((part, i) => (
          <div key={part.name} className="drop" style={at(1.4 + i * 1.3)}>
            <dt>{part.name}</dt>
            <dd>{part.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
