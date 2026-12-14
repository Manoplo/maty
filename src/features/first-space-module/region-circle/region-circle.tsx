import { THING_ART, type Thing } from '../../../componentes/counters/counters.utils'
import { PixelSprite } from '../../../componentes/pixel-sprite/pixel-sprite'
import type { Region } from '../../../data/generate-first-space'
import './region-circle.css'

/** Un círculo con algo dentro, en el borde o fuera. */
export function RegionCircle({ thing, place, label }: { thing: Thing; place: Region; label: string }) {
  return (
    <div className={`region-circle ${place}`} role="img" aria-label={label}>
      <span className="circle" />
      <PixelSprite {...THING_ART[thing]} />
    </div>
  )
}
