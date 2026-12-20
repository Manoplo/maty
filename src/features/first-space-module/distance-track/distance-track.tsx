import { THING_ART, type Thing } from '../../../componentes/counters/counters.utils'
import { PixelSprite } from '../../../componentes/pixel-sprite/pixel-sprite'
import { FARTHEST } from '../../../data/generate-first-space'
import './distance-track.css'

/** La caja al principio de una fila y algo a `distance` pasos de ella. */
export function DistanceTrack({ thing, distance }: { thing: Thing; distance: number }) {
  return (
    <span className="distance-track" style={{ gridTemplateColumns: `repeat(${FARTHEST + 1}, var(--step))` }}>
      <span className="box" />
      <span style={{ gridColumn: distance + 1 }}>
        <PixelSprite {...THING_ART[thing]} />
      </span>
    </span>
  )
}
