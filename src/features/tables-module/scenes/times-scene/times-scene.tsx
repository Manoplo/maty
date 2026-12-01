import { DotArray } from '../../../../componentes/dot-array/dot-array'
import { at } from '../../../../lib/at'
import '../groups-scene/groups-scene.css'

const EXAMPLES = [
  { rows: 2, text: 'El doble de 4 es 8' },
  { rows: 3, text: 'El triple de 4 es 12' },
]

export function TimesScene() {
  return (
    <div className="groups-scene">
      <div className="pair">
        {EXAMPLES.map(({ rows, text }, i) => (
          <figure key={rows}>
            <DotArray rows={rows} columns={4} delay={0.3 + i * 2.4} />
            <figcaption className="pop" style={at(1.8 + i * 2.6)}>
              {text}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}
