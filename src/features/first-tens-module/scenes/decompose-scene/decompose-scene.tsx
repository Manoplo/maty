import { at } from '../../../../lib/at'
import { numberToWords } from '../../../../lib/format-number'
import './decompose-scene.css'

export function DecomposeScene() {
  return (
    <div className="first-decompose">
      <b className="pop">34</b>
      <p className="drop" style={at(0.8)}>
        30 + 4
      </p>
      <p className="pop" style={at(1.8)}>
        {numberToWords(34)}
      </p>
    </div>
  )
}
