import { Fraction } from '../../../../componentes/fraction/fraction'
import { at } from '../../../../lib/at'
import './proper-scene.css'

const COLUMNS = [
  { title: 'Propias', note: 'El numerador es menor', items: [{ top: 2, bottom: 5 }, { top: 7, bottom: 9 }, { top: 1, bottom: 3 }] },
  { title: 'Impropias', note: 'El numerador es mayor o igual', items: [{ top: 7, bottom: 4 }, { top: 9, bottom: 9 }, { top: 11, bottom: 3 }] },
]

export function ProperScene() {
  return (
    <div className="fourth-proper-scene">
      {COLUMNS.map((column, c) => (
        <section key={column.title}>
          <h3 className="pop" style={at(c * 2.2)}>
            {column.title}
          </h3>
          <p className="pop" style={at(c * 2.2 + 0.3)}>
            {column.note}
          </p>
          <ul>
            {column.items.map((value, i) => (
              <li key={i} className="pop" style={at(c * 2.2 + 0.7 + i * 0.35)}>
                <Fraction value={value} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
