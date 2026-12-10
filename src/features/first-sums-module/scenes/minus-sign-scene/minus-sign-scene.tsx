import { at } from '../../../../lib/at'
import './minus-sign-scene.css'

const PARTS = [
  { sign: '6', note: 'había' },
  { sign: '−', note: 'menos' },
  { sign: '2', note: 'se van' },
  { sign: '=', note: 'igual a' },
  { sign: '4', note: 'quedan' },
]

export function MinusSignScene() {
  return (
    <div className="minus-sign-scene">
      {PARTS.map((part, i) => (
        <span key={part.sign} className="drop" style={at(0.3 + i * 0.7)}>
          <b>{part.sign}</b>
          <small>{part.note}</small>
        </span>
      ))}
    </div>
  )
}
