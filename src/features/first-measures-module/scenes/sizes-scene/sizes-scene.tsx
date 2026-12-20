import { THING_ART } from '../../../../componentes/counters/counters.utils'
import { PixelSprite } from '../../../../componentes/pixel-sprite/pixel-sprite'
import { at } from '../../../../lib/at'
import './sizes-scene.css'

const FISH = [
  { name: 'pequeño', width: 3.2 },
  { name: 'mediano', width: 6 },
  { name: 'grande', width: 9.5 },
]

export function SizesScene() {
  return (
    <ul className="first-sizes">
      {FISH.map(({ name, width }, i) => (
        <li key={name} className="pop" style={at(0.3 + i * 0.9)}>
          <span style={{ width: `${width}rem` }}>
            <PixelSprite {...THING_ART.fish} />
          </span>
          <b>{name}</b>
        </li>
      ))}
    </ul>
  )
}
