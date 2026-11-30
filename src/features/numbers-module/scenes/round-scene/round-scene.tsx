import { NumberLine } from '../../../../componentes/number-line/number-line'
import { at } from '../../../../lib/at'
import './round-scene.css'

export function RoundScene() {
  return (
    <div className="round-scene">
      <NumberLine
        from={3400}
        to={3500}
        step={10}
        labels={[3400, 3450, 3500]}
        marks={[
          { value: 3462, label: '3.462', delay: 0.4 },
          { value: 3500, label: '3.500', delay: 2, from: 3462 },
        ]}
        title="3.462 está más cerca de 3.500 que de 3.400"
      />
      <p className="pop" style={at(3.2)}>
        3.4<mark>6</mark>2 → 3.500
      </p>
    </div>
  )
}
