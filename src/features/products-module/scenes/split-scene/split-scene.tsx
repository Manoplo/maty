import type { CSSProperties } from 'react'
import { DotArray } from '../../../../componentes/dot-array/dot-array'
import { at } from '../../../../lib/at'
import '../../../tables-module/scenes/groups-scene/groups-scene.css'
import './split-scene.css'

const PARTS = [
  { columns: 10, text: '6 × 10 = 60' },
  { columns: 4, text: '6 × 4 = 24' },
]

/** La cuadrícula de 6 × 14 aparece junta y se separa en dos trozos. */
export function SplitScene() {
  return (
    <div className="groups-scene split-scene">
      <div className="grid">
        {PARTS.map(({ columns, text }, i) => (
          <figure key={columns}>
            <div className="slide" style={{ ...at(1.4), '--from': i === 0 ? '0.7rem' : '-0.7rem' } as CSSProperties}>
              <DotArray rows={6} columns={columns} />
            </div>
            <figcaption className="pop" style={at(2.6 + i * 1.1)}>
              {text}
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="drop" style={at(5)}>
        60 + 24 = 84, así que <b>6 × 14 = 84</b>
      </p>
    </div>
  )
}
