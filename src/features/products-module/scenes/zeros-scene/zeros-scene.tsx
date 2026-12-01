import { at } from '../../../../lib/at'
import '../../../tables-module/scenes/groups-scene/groups-scene.css'

const ROWS = [
  { factor: '10', zeros: '0' },
  { factor: '100', zeros: '00' },
  { factor: '1.000', zeros: '.000' },
]

export function ZerosScene() {
  return (
    <div className="groups-scene">
      {ROWS.map(({ factor, zeros }, i) => (
        <p key={factor} className="drop" style={at(0.3 + i * 1.5)}>
          7 × {factor} = 7
          <b className="pop" style={at(1 + i * 1.5)}>
            {zeros}
          </b>
        </p>
      ))}
    </div>
  )
}
