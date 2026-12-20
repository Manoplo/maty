import { DotArray } from '../../../../componentes/dot-array/dot-array'
import { at } from '../../../../lib/at'
import './array-scene.css'

export function ArrayScene() {
  return (
    <div className="first-array">
      <figure>
        <DotArray rows={2} columns={4} delay={0.2} />
        <figcaption className="pop" style={at(1.4)}>
          2 × 4 = 8
        </figcaption>
      </figure>
      <figure>
        <DotArray rows={4} columns={2} delay={2.2} />
        <figcaption className="pop" style={at(3.8)}>
          4 × 2 = 8
        </figcaption>
      </figure>
    </div>
  )
}
