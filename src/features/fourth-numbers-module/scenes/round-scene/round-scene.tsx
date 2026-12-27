import { NumberLine } from '../../../../componentes/number-line/number-line'
import { at } from '../../../../lib/at'
import './round-scene.css'

export function RoundScene() {
  return (
    <div className="fourth-round-scene">
      <NumberLine
        from={34_000}
        to={35_000}
        step={100}
        labels={[34_000, 34_500, 35_000]}
        marks={[
          { value: 34_526, label: '34.526', delay: 0.4 },
          { value: 35_000, label: '35.000', delay: 2, from: 34_526 },
        ]}
        title="34.526 está más cerca de 35.000 que de 34.000"
      />
      <p className="pop" style={at(3.2)}>
        34.<mark>5</mark>26 → 35.000
      </p>
    </div>
  )
}
