import { NumberLine } from '../../../../componentes/number-line/number-line'
import { at } from '../../../../lib/at'
import '../groups-scene/groups-scene.css'

const STOPS = [5, 10, 15, 20]

export function JumpsScene() {
  return (
    <div className="groups-scene">
      <NumberLine
        from={0}
        to={25}
        step={5}
        labels={[0, 5, 10, 15, 20, 25]}
        marks={STOPS.map((value, i) => ({ value, label: `×${i + 1}`, delay: 0.4 + i * 1.1, from: value - 5 }))}
        title="Saltos de 5 en 5: 5, 10, 15 y 20"
      />
      <p className="pop" style={at(4.8)}>
        4 saltos de 5: <b>5 × 4 = 20</b>
      </p>
    </div>
  )
}
