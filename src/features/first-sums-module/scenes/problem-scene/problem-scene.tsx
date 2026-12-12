import { problemText } from '../../../../data/generate-first-sums'
import { at } from '../../../../lib/at'
import './problem-scene.css'

const PARTS = ['Sé que tenía 4 y le dan 3.', 'Es una suma: 4 + 3 = 7.', 'Ahora tiene 7 peces.']

export function ProblemScene() {
  return (
    <div className="first-problem">
      <p className="pop">{problemText({ kind: 'problem', op: '+', thing: 'fish', a: 4, b: 3 })}</p>
      <ol>
        {PARTS.map((part, i) => (
          <li key={part} className="drop" style={at(1.4 + i * 1.3)}>
            {part}
          </li>
        ))}
      </ol>
    </div>
  )
}
