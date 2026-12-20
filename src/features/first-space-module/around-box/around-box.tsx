import { THING_ART, THING_NAMES, type Thing } from '../../../componentes/counters/counters.utils'
import { PixelSprite } from '../../../componentes/pixel-sprite/pixel-sprite'
import type { Around } from '../../../data/generate-first-space'
import './around-box.css'

/** Una caja con cosas alrededor. Con `onPick`, cada cosa se puede tocar. */
export function AroundBox({
  items,
  locked = false,
  onPick,
}: {
  items: Partial<Record<Around, Thing>>
  locked?: boolean
  onPick?: (thing: Thing) => void
}) {
  return (
    <div className="around-box">
      <span className="box" role="img" aria-label="La caja" />
      {(Object.entries(items) as [Around, Thing][]).map(([place, thing]) =>
        onPick ? (
          <button
            key={place}
            type="button"
            className={`ghost ${place}`}
            aria-label={THING_NAMES[thing].one}
            disabled={locked}
            onClick={() => onPick(thing)}
          >
            <PixelSprite {...THING_ART[thing]} />
          </button>
        ) : (
          <span key={place} className={place}>
            <PixelSprite {...THING_ART[thing]} />
          </span>
        ),
      )}
    </div>
  )
}
