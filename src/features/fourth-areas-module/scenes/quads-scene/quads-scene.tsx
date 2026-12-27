import { FlatShape } from '../../../../componentes/flat-shape/flat-shape'
import { quadDrawing, QUADS } from '../../../../data/generate-fourth-areas'
import { at } from '../../../../lib/at'
import './quads-scene.css'

export function QuadsScene() {
  return (
    <ul className="fourth-quads-scene">
      {QUADS.map((quad, i) => (
        <li key={quad}>
          <FlatShape drawing={quadDrawing(quad)} label={`Un ${quad}`} delay={0.2 + i * 1.2} />
          <b className="pop" style={at(0.9 + i * 1.2)}>
            {quad[0].toUpperCase() + quad.slice(1)}
          </b>
        </li>
      ))}
    </ul>
  )
}
