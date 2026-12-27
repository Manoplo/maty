import { at } from '../../../../lib/at'
import './read-scene.css'

export function ReadScene() {
  return (
    <div className="fourth-price-scene">
      <p className="tag pop" role="img" aria-label="3 euros con 45 céntimos">
        <b>3</b>
        <i>,</i>
        <b>45</b>
        <span> €</span>
      </p>
      <ul>
        <li className="pop" style={at(1)}>
          <b>3</b> euros
        </li>
        <li className="pop" style={at(2)}>
          <b>45</b> céntimos
        </li>
      </ul>
      <p className="pop say" style={at(3)}>
        «tres euros con cuarenta y cinco céntimos»
      </p>
    </div>
  )
}
