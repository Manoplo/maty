import { at } from '../../../../lib/at'
import { AroundBox } from '../../around-box/around-box'
import './side-scene.css'

export function SideScene() {
  return (
    <div className="first-side">
      <AroundBox items={{ izquierda: 'star', derecha: 'apple' }} />
      <p>
        <b className="pop" style={at(0.4)}>
          ← izquierda
        </b>
        <b className="pop" style={at(1.4)}>
          derecha →
        </b>
      </p>
    </div>
  )
}
