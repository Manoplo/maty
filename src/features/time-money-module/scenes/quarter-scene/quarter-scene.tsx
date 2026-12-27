import { at } from '../../../../lib/at'
import { Clock } from '../../../../componentes/clock/clock'
import '../clock-scene/clock-scene.css'

export function QuarterScene() {
  return (
    <div className="time-scene">
      <ul className="clocks">
        <li>
          <Clock time={{ hour: 4, minute: 15 }} delay={0.2} label="Un reloj que marca las cuatro y cuarto" />
          <b className="pop" style={at(1.8)}>
            Las cuatro y cuarto
          </b>
        </li>
        <li>
          <Clock time={{ hour: 4, minute: 45 }} delay={2.4} label="Un reloj que marca las cinco menos cuarto" />
          <b className="pop" style={at(4)}>
            Las cinco menos cuarto
          </b>
        </li>
      </ul>
    </div>
  )
}
