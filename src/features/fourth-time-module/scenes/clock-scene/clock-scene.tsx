import { Clock } from '../../../../componentes/clock/clock'
import { at } from '../../../../lib/at'
import './clock-scene.css'

export function ClockScene() {
  return (
    <div className="fourth-clock-scene">
      <Clock time={{ hour: 4, minute: 35 }} delay={0.3} label="Un reloj que marca las cuatro y treinta y cinco" />
      <div className="texts">
        <p className="digital pop" style={at(2)}>
          4:35
        </p>
        <p className="pop" style={at(2.8)}>
          Las cuatro y treinta y cinco
        </p>
        <p className="pop" style={at(3.6)}>
          Las cinco menos veinticinco
        </p>
      </div>
    </div>
  )
}
