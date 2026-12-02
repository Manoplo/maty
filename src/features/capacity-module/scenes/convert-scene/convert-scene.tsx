import { at } from '../../../../lib/at'
import './convert-scene.css'

const LADDERS = [
  ['l', 'ml'],
  ['kg', 'g'],
]

export function ConvertScene() {
  return (
    <div className="capacity-convert-scene">
      <div className="ladders">
        {LADDERS.map(([big, small], i) => (
          <p key={big} className="ladder">
            <b className="drop" style={at(0.2 + i * 0.5)}>
              {big}
            </b>
            <span className="pop" style={at(0.5 + i * 0.5)}>
              <em>× 1.000</em>
              <small>: 1.000</small>
            </span>
            <b className="drop" style={at(0.4 + i * 0.5)}>
              {small}
            </b>
          </p>
        ))}
      </div>
      <p className="pop" style={at(2)}>
        Más pequeña, se multiplica: 3 l = 3 × 1.000 = <mark>3.000 ml</mark>
      </p>
      <p className="pop" style={at(3.2)}>
        Más grande, se divide: 2.000 g = 2.000 : 1.000 = <mark>2 kg</mark>
      </p>
    </div>
  )
}
