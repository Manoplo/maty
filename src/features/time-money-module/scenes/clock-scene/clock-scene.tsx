import { at } from '../../../../lib/at'
import { Clock } from '../../../../componentes/clock/clock'
import './clock-scene.css'

export function ClockScene() {
  return (
    <div className="time-scene">
      <Clock time={{ hour: 3, minute: 0 }} delay={0.3} label="Un reloj que marca las tres en punto" />
      <ul className="notes">
        <li className="pop" style={at(1.2)}>
          <b>Aguja corta</b>: las horas. Está en el 3.
        </li>
        <li className="pop" style={at(2.4)}>
          <b>Aguja larga</b>: los minutos. Está en el 12.
        </li>
        <li className="pop" style={at(3.6)}>
          Son las <b>3 en punto</b>.
        </li>
      </ul>
    </div>
  )
}
