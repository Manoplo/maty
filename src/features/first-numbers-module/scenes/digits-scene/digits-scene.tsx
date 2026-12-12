import { at } from '../../../../lib/at'
import { numberToWords } from '../../../../lib/format-number'
import './digits-scene.css'

export function DigitsScene() {
  return (
    <ol className="digits-scene">
      {Array.from({ length: 10 }, (_, n) => (
        <li key={n} className="pop" style={at(0.2 + n * 0.35)}>
          <b>{n}</b>
          <span>{numberToWords(n)}</span>
        </li>
      ))}
    </ol>
  )
}
