import { at } from '../../../../lib/at'
import { digitsOf } from '../../../../lib/format-number'
import './compare-scene.css'

const ROWS = [3452, 3425]
// Millares y centenas coinciden; la decena es la primera cifra distinta.
const STATES = ['same', 'same', 'differs', 'rest']

export function CompareScene() {
  return (
    <div className="compare-scene" role="img" aria-label="3.452 es mayor que 3.425 porque 5 decenas son más que 2">
      {ROWS.map((n) => (
        <p key={n}>
          {digitsOf(n).map((digit, place) => (
            <b
              key={place}
              className={`${STATES[place]} ${STATES[place] === 'rest' ? '' : 'mark'}`}
              style={at(0.6 + place * 1)}
            >
              {digit}
            </b>
          ))}
        </p>
      ))}
      <p className="result pop" style={at(3.8)}>
        3.452 &gt; 3.425
      </p>
    </div>
  )
}
