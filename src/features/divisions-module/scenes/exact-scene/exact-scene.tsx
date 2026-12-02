import { SharePlates } from '../../../../componentes/share-plates/share-plates'
import { at } from '../../../../lib/at'
import '../../../tables-module/scenes/groups-scene/groups-scene.css'

const EXAMPLES = [
  { left: 0, text: '8 : 2 es exacta' },
  { left: 1, text: '9 : 2 es entera' },
]

export function ExactScene() {
  return (
    <div className="groups-scene">
      {EXAMPLES.map(({ left, text }, i) => (
        <figure key={text} className="pop" style={at(0.3 + i * 2.2)}>
          <SharePlates plates={2} each={4} left={left} />
          <figcaption className="drop" style={at(1.2 + i * 2.2)}>
            {text}
          </figcaption>
        </figure>
      ))}
    </div>
  )
}
