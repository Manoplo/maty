import { Block } from '../../../../componentes/block/block'
import { at } from '../../../../lib/at'
import './regroup-scene.css'

const units = (count: number, start: number) =>
  Array.from({ length: count }, (_, n) => (
    <span key={n} className="pop" style={at(start + n * 0.08)}>
      <Block place={3} />
    </span>
  ))

export function RegroupScene() {
  return (
    <div className="regroup-scene" role="img" aria-label="7 unidades más 5 unidades son 12: 1 decena y 2 unidades">
      <p className="row">
        <span>{units(7, 0.2)}</span>
        <b className="pop" style={at(0.9)}>
          +
        </b>
        <span>{units(5, 1.1)}</span>
      </p>
      <p className="row">
        <b className="pop" style={at(2.2)}>
          =
        </b>
        <span className="drop" style={at(2.6)}>
          <Block place={2} />
        </span>
        <span>{units(2, 3.2)}</span>
      </p>
      <p className="pop" style={at(3.8)}>
        <b>7 + 5 = 12</b>: 1 decena y 2 unidades.
      </p>
    </div>
  )
}
