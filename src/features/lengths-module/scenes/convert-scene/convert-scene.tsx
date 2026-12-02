import { at } from '../../../../lib/at'
import './convert-scene.css'

const LADDER = [
  { unit: 'km', up: '× 1.000', down: ': 1.000' },
  { unit: 'm', up: '× 100', down: ': 100' },
  { unit: 'cm', up: '× 10', down: ': 10' },
  { unit: 'mm' },
]

export function ConvertScene() {
  return (
    <div className="convert-scene">
      <ol className="ladder">
        {LADDER.map(({ unit, up, down }, i) => (
          <li key={unit}>
            <b className="drop" style={at(0.2 + i * 0.4)}>
              {unit}
            </b>
            {up && (
              <span className="pop" style={at(0.5 + i * 0.4)}>
                <em>{up}</em>
                <small>{down}</small>
              </span>
            )}
          </li>
        ))}
      </ol>
      <p className="pop" style={at(2.6)}>
        Más pequeña, se multiplica: 3 m = 3 × 100 = <b>300 cm</b>
      </p>
      <p className="pop" style={at(3.8)}>
        Más grande, se divide: 400 cm = 400 : 100 = <b>4 m</b>
      </p>
    </div>
  )
}
