import { NumberLine } from '../../../../componentes/number-line/number-line'
import { at } from '../../../../lib/at'
import './mental-scene.css'

export function MentalScene() {
  return (
    <div className="first-mental">
      <p className="pop">34 + 20</p>
      <NumberLine
        from={34}
        to={54}
        step={10}
        labels={[34, 44, 54]}
        marks={[
          { value: 34, label: '34', delay: 0.3 },
          { value: 44, label: '+10', delay: 1.4, from: 34 },
          { value: 54, label: '+10', delay: 2.6, from: 44 },
        ]}
        title="Desde 34 se saltan dos decenas y se llega a 54"
      />
      <p className="pop" style={at(3.6)}>
        34 + 20 = <b>54</b>
      </p>
    </div>
  )
}
