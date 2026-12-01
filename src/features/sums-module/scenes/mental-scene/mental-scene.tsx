import { NumberLine } from '../../../../componentes/number-line/number-line'
import { at } from '../../../../lib/at'
import '../check-scene/check-scene.css'

export function MentalScene() {
  return (
    <div className="check-scene">
      <p className="pop">56 + 9</p>
      <NumberLine
        from={54}
        to={68}
        step={1}
        labels={[56, 65, 66]}
        marks={[
          { value: 56, label: '56', delay: 0.3 },
          { value: 66, label: '+10', delay: 1.4, from: 56 },
          { value: 65, label: '−1', delay: 3, from: 66 },
        ]}
        title="Desde 56 se suman 10 y se llega a 66; después se quita 1 y queda 65"
      />
      <p className="pop" style={at(4.2)}>
        56 + 10 − 1 = <b>65</b>
      </p>
    </div>
  )
}
