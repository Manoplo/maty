import { FlatShape } from '../../../../componentes/flat-shape/flat-shape'
import { triangleBySides } from '../../../../data/generate-fourth-areas'
import { at } from '../../../../lib/at'
import './sides-scene.css'

const ITEMS = [
  { name: 'Equilátero', note: 'tres lados iguales', sides: [5, 5, 5] },
  { name: 'Isósceles', note: 'dos lados iguales', sides: [5, 5, 8] },
  { name: 'Escaleno', note: 'tres lados distintos', sides: [4, 5, 7] },
]

export function SidesScene() {
  return (
    <ul className="fourth-triangles-scene">
      {ITEMS.map(({ name, note, sides }, i) => (
        <li key={name}>
          <FlatShape drawing={triangleBySides(sides)} label={`Un triángulo ${name.toLowerCase()}`} delay={0.2 + i * 1.6} />
          <b className="pop" style={at(1.2 + i * 1.6)}>
            {name}
          </b>
          <small>{note}</small>
        </li>
      ))}
    </ul>
  )
}
