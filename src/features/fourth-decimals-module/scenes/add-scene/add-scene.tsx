import { at } from '../../../../lib/at'
import './add-scene.css'

const ROWS = [
  { sign: '', cells: ['3', ',', '4', '5'] },
  { sign: '+', cells: ['2', ',', '3', '0'] },
]

export function AddScene() {
  return (
    <div className="fourth-decimal-add-scene">
      <div className="sheet" role="img" aria-label="3,45 más 2,30 es 5,75">
        {ROWS.map((row, r) => (
          <div key={r} className="row">
            <i>{row.sign}</i>
            {row.cells.map((cell, c) => (
              <b key={c} className={r === 1 && c === 3 ? 'zero pop' : ''} style={r === 1 && c === 3 ? at(0.5) : undefined}>
                {cell}
              </b>
            ))}
          </div>
        ))}
        <hr />
        <div className="row result">
          <i />
          {['5', ',', '7', '5'].map((cell, c) => (
            <b key={c} className="drop" style={at(1.4 + (3 - c) * 0.5)}>
              {cell}
            </b>
          ))}
        </div>
      </div>
      <p className="pop" style={at(3.4)}>
        La coma queda debajo de la coma
      </p>
    </div>
  )
}
