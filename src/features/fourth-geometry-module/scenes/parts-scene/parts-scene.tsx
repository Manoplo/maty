import { CircleFigure, type CirclePart } from '../../../../componentes/circle-figure/circle-figure'
import { at } from '../../../../lib/at'
import './parts-scene.css'

const PARTS: { part: CirclePart; name: string }[] = [
  { part: 'chord', name: 'Cuerda' },
  { part: 'arc', name: 'Arco' },
  { part: 'tangent', name: 'Tangente' },
  { part: 'sector', name: 'Sector circular' },
]

export function PartsScene() {
  return (
    <ul className="fourth-circle-parts-scene">
      {PARTS.map(({ part, name }, i) => (
        <li key={part}>
          <CircleFigure part={part} label={name} delay={0.2 + i * 1.5} />
          <b className="pop" style={at(0.9 + i * 1.5)}>
            {name}
          </b>
        </li>
      ))}
    </ul>
  )
}
