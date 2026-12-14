import { at } from '../../../../lib/at'
import './lengths-scene.css'

export function LengthsScene() {
  return (
    <div className="first-lengths">
      <p className="drop" style={at(0.2)}>
        <span className="bar" style={{ width: '14rem' }} />
        <b>larga</b>
      </p>
      <p className="drop" style={at(1)}>
        <span className="bar" style={{ width: '5rem' }} />
        <b>corta</b>
      </p>
      <p className="drop" style={at(1.8)}>
        <span className="rect" style={{ width: '9rem' }} />
        <b>ancho</b>
      </p>
      <p className="drop" style={at(2.6)}>
        <span className="rect" style={{ width: '3rem' }} />
        <b>estrecho</b>
      </p>
    </div>
  )
}
