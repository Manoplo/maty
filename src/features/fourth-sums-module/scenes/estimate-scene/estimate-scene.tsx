import { NumberLine } from '../../../../componentes/number-line/number-line'
import { at } from '../../../../lib/at'
import '../../../../componentes/scene-lines/scene-lines.css'

export function EstimateScene() {
  return (
    <div className="scene-lines">
      <p className="pop">38.746 + 21.382</p>
      <NumberLine
        from={20_000}
        to={40_000}
        step={1000}
        labels={[20_000, 30_000, 40_000]}
        marks={[
          { value: 21_000, label: '21.000', delay: 1, from: 21_382 },
          { value: 39_000, label: '39.000', delay: 2.2, from: 38_746 },
        ]}
        title="21.382 está cerca de 21.000 y 38.746 está cerca de 39.000"
      />
      <p className="pop" style={at(3.6)}>
        21.000 + 39.000 = <mark>60.000</mark>
      </p>
    </div>
  )
}
