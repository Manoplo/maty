import { at } from '../../../../lib/at'
import { Balance } from '../../../../componentes/balance/balance'
import '../jug-scene/jug-scene.css'

export function WeightScene() {
  return (
    <div className="capacity-jug-scene">
      <Balance left="1 kg" right="1.000 g" tilt={0} label="Una balanza en equilibrio: 1 kilogramo y 1.000 gramos" />
      <p className="pop" style={at(1)}>
        Pesan lo mismo: <b>1 kg = 1.000 g</b>
      </p>
    </div>
  )
}
