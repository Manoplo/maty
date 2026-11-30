import { at } from '../../../../lib/at'
import { formatNumber, numberToWords, partsOf } from '../../../../lib/format-number'
import './read-scene.css'

const WORDS = ['tres mil', 'cuatrocientos', 'veinticinco']

export function ReadScene() {
  return (
    <div className="read-scene">
      <b className="number pop">{formatNumber(3425)}</b>
      <p className="sum">
        {partsOf(3425).map((part, i) => (
          <span key={part} className="drop" style={at(0.8 + i * 0.6)}>
            {i > 0 && '+ '}
            {formatNumber(part)}
          </span>
        ))}
      </p>
      <p className="words" aria-label={numberToWords(3425)}>
        {WORDS.map((word, i) => (
          <span key={word} className="pop" style={at(3.4 + i * 0.7)} aria-hidden="true">
            {word}
          </span>
        ))}
      </p>
    </div>
  )
}
