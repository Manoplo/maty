import { THING_ART } from '../../../../componentes/counters/counters.utils'
import { PixelSprite } from '../../../../componentes/pixel-sprite/pixel-sprite'
import { at } from '../../../../lib/at'
import { GridBoard } from '../../grid-board/grid-board'
import './route-scene.css'

/** Desde abajo a la izquierda: dos a la derecha y una hacia arriba. */
const PATH = [13, 14, 10]

export function RouteScene() {
  return (
    <div className="first-route">
      <GridBoard
        marks={{
          12: <PixelSprite {...THING_ART.fish} />,
          ...Object.fromEntries(
            PATH.map((cell, i) => [
              cell,
              <b key={cell} className="pop" style={at(0.6 + i * 0.9)}>
                {i + 1}
              </b>,
            ]),
          ),
        }}
      />
      <p className="pop" style={at(3.4)}>
        2 a la derecha y 1 hacia arriba
      </p>
    </div>
  )
}
