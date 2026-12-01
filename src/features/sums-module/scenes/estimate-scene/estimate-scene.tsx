import { NumberLine } from '../../../../componentes/number-line/number-line'
import { at } from '../../../../lib/at'
import '../check-scene/check-scene.css'

export function EstimateScene() {
  return (
    <div className="check-scene">
      <p className="pop">312 + 487</p>
      <NumberLine
        from={250}
        to={550}
        step={50}
        labels={[300, 400, 500]}
        marks={[
          { value: 300, label: '300', delay: 1, from: 312 },
          { value: 500, label: '500', delay: 2.2, from: 487 },
        ]}
        title="312 está cerca de 300 y 487 está cerca de 500"
      />
      <p className="pop" style={at(3.6)}>
        300 + 500 = <b>800</b>
      </p>
    </div>
  )
}
