import { at } from '../../../../lib/at'
import { Cup } from '../../cup/cup'
import { Glass } from '../../glass/glass'
import './capacity-scene.css'

export function CapacityScene() {
  return (
    <div className="first-capacity">
      <Glass level={9} />
      <ol>
        {[1, 2, 3, 4].map((n) => (
          <li key={n} className="drop" style={at(0.4 + n * 0.8)}>
            <Cup />
            <b>{n}</b>
          </li>
        ))}
      </ol>
      <p className="pop" style={at(4.2)}>
        Caben 4 vasos
      </p>
    </div>
  )
}
