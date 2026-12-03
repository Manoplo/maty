import type { Ball } from '../../../../data/generate-charts'
import { at } from '../../../../lib/at'
import { BallBag } from '../../ball-bag/ball-bag'
import '../table-scene/table-scene.css'

const BAGS: { word: string; balls: Ball[] }[] = [
  { word: 'Seguro', balls: ['red', 'red', 'red', 'red'] },
  { word: 'Posible', balls: ['red', 'blue', 'red', 'blue'] },
  { word: 'Imposible', balls: ['blue', 'blue', 'yellow', 'blue'] },
]

export function ChanceScene() {
  return (
    <div className="charts-scene">
      <p className="pop" style={at(0.2)}>
        Sacar una bola <b>roja</b> es…
      </p>
      <div className="bags">
        {BAGS.map(({ word, balls }, i) => (
          <figure key={word} className="bag pop" style={at(0.8 + i * 1.4)}>
            <BallBag balls={balls} />
            <figcaption>
              <b>{word}</b>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}
