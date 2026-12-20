import { Block } from '../../../../componentes/block/block'
import { WrittenColumn } from '../../../../componentes/written-column/written-column'
import { at } from '../../../../lib/at'
import './carry-scene.css'

export function CarryScene() {
  return (
    <div className="first-carry">
      <p className="row" role="img" aria-label="8 cubos más 5 cubos son 13: una barra y 3 cubos">
        <span className="cubes">
          {Array.from({ length: 13 }, (_, i) => (
            <span key={i} className="pop" style={at(0.2 + i * 0.1)}>
              <Block place={3} />
            </span>
          ))}
        </span>
        <b className="pop" style={at(1.8)}>
          →
        </b>
        <span className="drop" style={at(2.1)}>
          <Block place={2} />
        </span>
        <span className="cubes">
          {Array.from({ length: 3 }, (_, i) => (
            <span key={i} className="pop" style={at(2.4 + i * 0.1)}>
              <Block place={3} />
            </span>
          ))}
        </span>
      </p>
      <WrittenColumn a={28} b={15} op="+" result={43} carry={1} delay={3.2} />
    </div>
  )
}
