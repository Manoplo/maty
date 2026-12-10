import { THING_ART } from '../../../../componentes/counters/counters.utils'
import { PixelSprite } from '../../../../componentes/pixel-sprite/pixel-sprite'
import { ORDINALS } from '../../../../data/generate-first-numbers'
import { at } from '../../../../lib/at'
import './ordinal-scene.css'

export function OrdinalScene() {
  return (
    <ol className="ordinal-scene">
      {ORDINALS.map((name, i) => (
        <li key={name} className="pop" style={at(0.2 + i * 0.45)}>
          <PixelSprite {...THING_ART.fish} />
          <b>{i + 1}.º</b>
          <span>{name}</span>
        </li>
      ))}
    </ol>
  )
}
