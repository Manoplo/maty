import { at } from '../../../../lib/at'
import { Ruler } from '../../../../componentes/ruler/ruler'
import '../ruler-scene/ruler-scene.css'

export function MillimetersScene() {
  return (
    <div className="ruler-scene">
      <Ruler
        from={0}
        to={3}
        millimeters
        bracket={{ from: 1, to: 2, text: '1 cm = 10 mm', delay: 0.6 }}
        label="Una regla de 3 centímetros con sus milímetros; un centímetro está señalado"
      />
      <p className="pop" style={at(1.8)}>
        Entre dos números hay <b>10 rayitas</b>: 10 milímetros.
      </p>
    </div>
  )
}
