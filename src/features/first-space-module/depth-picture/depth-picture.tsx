import { THING_ART } from '../../../componentes/counters/counters.utils'
import type { Thing } from '../../../componentes/counters/counters.utils'
import { PixelSprite } from '../../../componentes/pixel-sprite/pixel-sprite'
import type { Depth } from '../../../data/generate-first-space'
import './depth-picture.css'

/** Una caja con algo delante, que la tapa, o detrás, medio escondido. */
export function DepthPicture({ thing, place, label }: { thing: Thing; place: Depth; label: string }) {
  return (
    <div className={`depth-picture ${place === 'delante' ? 'front' : 'behind'}`} role="img" aria-label={label}>
      <span className="box" />
      <PixelSprite {...THING_ART[thing]} />
    </div>
  )
}
