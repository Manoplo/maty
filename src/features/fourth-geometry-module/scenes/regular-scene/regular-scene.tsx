import { RegularPolygon } from '../../../../componentes/regular-polygon/regular-polygon'
import { POLYGON_NAMES, REGULAR_SIDES } from '../../../../data/generate-fourth-geometry'
import { at } from '../../../../lib/at'
import './regular-scene.css'

export function RegularScene() {
  return (
    <ul className="fourth-regular-scene">
      {REGULAR_SIDES.map((sides, i) => (
        <li key={sides}>
          <RegularPolygon sides={sides} ticks label={POLYGON_NAMES[sides]} delay={0.2 + i * 1.3} />
          <b className="pop" style={at(0.9 + i * 1.3)}>
            {POLYGON_NAMES[sides]}
          </b>
          <small>{sides} lados</small>
        </li>
      ))}
    </ul>
  )
}
