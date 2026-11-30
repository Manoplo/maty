import { Block } from '../../../../componentes/block/block'
import { at } from '../../../../lib/at'
import './group-scene.css'

const ROWS = [
  { from: 3, to: 2, label: '10 unidades = 1 decena' },
  { from: 2, to: 1, label: '10 decenas = 1 centena' },
  { from: 1, to: 0, label: '10 centenas = 1 millar' },
]

export function GroupScene() {
  return (
    <ol className="group-scene">
      {ROWS.map((row, i) => {
        const start = i * 1.8
        return (
          <li key={row.label}>
            <span className="ten">
              {Array.from({ length: 10 }, (_, n) => (
                <span key={n} className="pop" style={at(start + n * 0.07)}>
                  <Block place={row.from} />
                </span>
              ))}
            </span>
            <b className="pop" style={at(start + 0.9)}>
              =
            </b>
            <span className="drop" style={at(start + 1.1)}>
              <Block place={row.to} />
            </span>
            <p className="pop" style={at(start + 1.4)}>
              {row.label}
            </p>
          </li>
        )
      })}
    </ol>
  )
}
