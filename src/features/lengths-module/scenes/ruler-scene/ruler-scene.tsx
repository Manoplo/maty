import { at } from '../../../../lib/at'
import { Ruler } from '../../../../componentes/ruler/ruler'
import './ruler-scene.css'

export function RulerScene() {
  return (
    <div className="ruler-scene">
      <Ruler object={{ length: 7, delay: 0.3 }} label="Un lápiz de 7 centímetros sobre una regla" />
      <p className="pop" style={at(1.8)}>
        El lápiz empieza en el <b>0</b> y acaba en el <b>7</b>.
      </p>
      <p className="pop" style={at(2.8)}>
        Mide <b>7 cm</b>.
      </p>
    </div>
  )
}
