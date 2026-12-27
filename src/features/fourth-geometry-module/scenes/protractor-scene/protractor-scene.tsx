import { Protractor } from '../../../../componentes/protractor/protractor'
import { at } from '../../../../lib/at'
import './protractor-scene.css'

export function ProtractorScene() {
  return (
    <div className="fourth-protractor-scene">
      <Protractor degrees={50} label="Un transportador con un ángulo de 50 grados" delay={0.4} />
      <p className="pop" style={at(2)}>
        Mide <mark>50°</mark>
      </p>
    </div>
  )
}
