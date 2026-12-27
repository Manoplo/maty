import { at } from '../../../../lib/at'
import { formatNumber } from '../../../../lib/format-number'
import './compare-scene.css'

const A = 45_632
const B = 45_623

/** Las cifras de dos números una bajo la otra; la primera distinta se resalta. */
export function CompareScene() {
  const rows = [String(A).split(''), String(B).split('')]
  const different = rows[0].findIndex((digit, i) => digit !== rows[1][i])
  return (
    <div className="fourth-compare-scene" role="img" aria-label={`${formatNumber(A)} es mayor que ${formatNumber(B)}`}>
      {rows.map((digits, row) => (
        <p key={row}>
          {digits.map((digit, i) => (
            <b
              key={i}
              className={i === different ? 'mark' : i < different ? 'same' : ''}
              style={at(1 + different * 0.4)}
            >
              {digit}
            </b>
          ))}
        </p>
      ))}
      <p className="verdict pop" style={at(2.4)}>
        {formatNumber(A)} &gt; {formatNumber(B)}
      </p>
    </div>
  )
}
