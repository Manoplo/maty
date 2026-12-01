import { PRODUCT_PROBLEMS } from '../../../../data/generate-products'
import { at } from '../../../../lib/at'
import '../../../sums-module/scenes/problem-scene/problem-scene.css'

const PARTS = [
  { name: 'Datos', text: '6 cajas con 24 botellas cada una.' },
  { name: 'Operación', text: 'Grupos iguales: 24 × 6 = 144.' },
  { name: 'Respuesta', text: 'Hay 144 botellas.' },
]

export function GroupsProblemScene() {
  return (
    <div className="problem-scene">
      <p className="pop">{PRODUCT_PROBLEMS[0](24, 6)}</p>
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
