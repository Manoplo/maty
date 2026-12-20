import { at } from '../../../../lib/at'
import { MeasureRow } from '../../measure-row/measure-row'
import './measure-scene.css'

export function MeasureScene() {
  return (
    <div className="first-measure">
      <MeasureRow n={6} delay={0.3} />
      <b className="pop" style={at(1.6)}>
        La cinta mide 6 cubos
      </b>
    </div>
  )
}
