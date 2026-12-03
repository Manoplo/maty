import { SharePlates } from '../../../../componentes/share-plates/share-plates'
import { at } from '../../../../lib/at'
import './quantity-scene.css'

export function QuantityScene() {
  return (
    <div className="fractions-quantity-scene">
      <p className="pop" style={at(0.2)}>
        <b>Un tercio de 12</b>: se reparten en 3 platos.
      </p>
      <SharePlates plates={3} each={4} delay={0.8} />
      <p className="pop" style={at(4.2)}>
        12 : 3 = 4. Un tercio de 12 son <b>4</b>.
      </p>
      <p className="pop" style={at(5.4)}>
        Dos tercios son dos platos: 2 × 4 = <b>8</b>.
      </p>
    </div>
  )
}
