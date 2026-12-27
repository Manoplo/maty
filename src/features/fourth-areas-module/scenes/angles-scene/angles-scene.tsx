import { FlatShape } from '../../../../componentes/flat-shape/flat-shape'
import { triangleByAngles } from '../../../../data/generate-fourth-areas'
import { at } from '../../../../lib/at'
import '../sides-scene/sides-scene.css'

const ITEMS = [
  { name: 'Rectángulo', note: 'un ángulo recto', angles: [90, 35, 55] },
  { name: 'Acutángulo', note: 'tres ángulos agudos', angles: [60, 50, 70] },
  { name: 'Obtusángulo', note: 'un ángulo obtuso', angles: [120, 35, 25] },
]

export function AnglesScene() {
  return (
    <ul className="fourth-triangles-scene">
      {ITEMS.map(({ name, note, angles }, i) => (
        <li key={name}>
          <FlatShape drawing={triangleByAngles(angles)} label={`Un triángulo ${name.toLowerCase()}`} delay={0.2 + i * 1.6} />
          <b className="pop" style={at(1.2 + i * 1.6)}>
            {name}
          </b>
          <small>{note}</small>
        </li>
      ))}
    </ul>
  )
}
