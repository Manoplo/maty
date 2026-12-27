import { at } from '../../../../lib/at'
import { numberToWords, partsOf, formatNumber } from '../../../../lib/format-number'
import './read-scene.css'

export function ReadScene() {
  const parts = partsOf(34_526, 5)
  return (
    <div className="fourth-read-scene">
      <p className="parts">
        {parts.map((part, i) => (
          <span key={part} className="pop" style={at(i * 0.5)}>
            {i > 0 && <i>+ </i>}
            {formatNumber(part)}
          </span>
        ))}
      </p>
      <p className="whole pop" style={at(parts.length * 0.5 + 0.3)}>
        = {formatNumber(34_526)}
      </p>
      <p className="words pop" style={at(parts.length * 0.5 + 1)}>
        {numberToWords(34_526)}
      </p>
    </div>
  )
}
