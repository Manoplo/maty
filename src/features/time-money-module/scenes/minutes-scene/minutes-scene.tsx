import { at } from '../../../../lib/at'
import { Clock } from '../../../../componentes/clock/clock'
import '../clock-scene/clock-scene.css'

export function MinutesScene() {
  return (
    <div className="time-scene">
      <Clock time={{ hour: 2, minute: 35 }} delay={0.3} label="Un reloj que marca las 2:35" />
      <ul className="notes">
        <li className="pop" style={at(2)}>
          La aguja larga está en el <b>7</b>.
        </li>
        <li className="pop" style={at(3)}>
          7 × 5 = <b>35 minutos</b>.
        </li>
        <li className="pop" style={at(4)}>
          Son las <b>2:35</b>.
        </li>
      </ul>
    </div>
  )
}
