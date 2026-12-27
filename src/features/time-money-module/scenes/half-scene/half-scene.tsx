import { at } from '../../../../lib/at'
import { Clock } from '../../../../componentes/clock/clock'
import '../clock-scene/clock-scene.css'

export function HalfScene() {
  return (
    <div className="time-scene">
      <ul className="clocks">
        <li>
          <Clock time={{ hour: 8, minute: 0 }} delay={0.2} label="Un reloj que marca las ocho en punto" />
          <b className="pop" style={at(1.6)}>
            Las ocho en punto
          </b>
        </li>
        <li>
          <Clock time={{ hour: 8, minute: 30 }} delay={2.2} label="Un reloj que marca las ocho y media" />
          <b className="pop" style={at(3.8)}>
            Las ocho y media
          </b>
        </li>
      </ul>
    </div>
  )
}
