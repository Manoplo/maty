import { at } from '../../../../lib/at'
import './terms-scene.css'

const PARTS = [
  { sign: '', value: 12, name: 'dividendo', note: 'lo que se reparte' },
  { sign: ':', value: 3, name: 'divisor', note: 'entre cuántos' },
  { sign: '=', value: 4, name: 'cociente', note: 'lo que toca' },
]

export function TermsScene() {
  return (
    <ol className="terms-scene">
      {PARTS.map((part, i) => (
        <li key={part.name}>
          {part.sign && <span className="sign">{part.sign}</span>}
          <div className="drop" style={at(0.3 + i * 1.5)}>
            <b>{part.value}</b>
            <strong>{part.name}</strong>
            <small>{part.note}</small>
          </div>
        </li>
      ))}
    </ol>
  )
}
