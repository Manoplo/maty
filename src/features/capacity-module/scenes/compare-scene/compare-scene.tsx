import { at } from '../../../../lib/at'
import { Balance } from '../../../../componentes/balance/balance'
import '../jug-scene/jug-scene.css'

export function CompareScene() {
  return (
    <div className="capacity-jug-scene">
      <Balance left="2 kg" right="1.500 g" tilt={-9} delay={0.4} label="Una balanza que se inclina hacia 2 kilogramos" />
      <p className="pop" style={at(2.2)}>
        2 kg son 2.000 g, y <b>2.000 &gt; 1.500</b>
      </p>
      <p className="pop" style={at(3)}>
        Pesan más los 2 kg.
      </p>
    </div>
  )
}
