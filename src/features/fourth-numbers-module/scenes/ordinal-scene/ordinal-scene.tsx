import { ORDINALS_30 } from '../../../../data/generate-fourth-numbers'
import { at } from '../../../../lib/at'
import './ordinal-scene.css'

const SHOWN = [11, 12, 13, 19, 20, 21, 29, 30]

export function OrdinalScene() {
  return (
    <ul className="fourth-ordinal-scene">
      {SHOWN.map((position, i) => (
        <li key={position} className="pop" style={at(i * 0.45)}>
          <b>{position}.º</b>
          <span>{ORDINALS_30[position - 1]}</span>
        </li>
      ))}
    </ul>
  )
}
