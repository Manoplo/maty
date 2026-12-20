import { at } from '../../../../lib/at'
import { AroundBox } from '../../around-box/around-box'
import './vertical-scene.css'

export function VerticalScene() {
  return (
    <div className="first-vertical">
      <b className="pop" style={at(0.4)}>
        encima
      </b>
      <AroundBox items={{ encima: 'apple', debajo: 'fish' }} />
      <b className="pop" style={at(1.4)}>
        debajo
      </b>
    </div>
  )
}
