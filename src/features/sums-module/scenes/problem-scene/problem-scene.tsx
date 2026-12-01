import { PROBLEMS } from '../../../../data/generate-sums'
import { at } from '../../../../lib/at'
import './problem-scene.css'

const PARTS = [
  { name: 'Datos', text: '245 cuentos y 138 libros de ciencias.' },
  { name: 'Operación', text: 'Se juntan: 245 + 138 = 383.' },
  { name: 'Respuesta', text: 'En total hay 383 libros.' },
]

export function ProblemScene() {
  return (
    <div className="problem-scene">
      <p className="pop">{PROBLEMS[0].text('245', '138')}</p>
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
