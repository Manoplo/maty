import { problemText } from '../../../../data/generate-first-columns'
import { at } from '../../../../lib/at'
import './problem-scene.css'

const PARTS = ['Sé que tenía 25 y le regalan 12.', 'Se juntan: es una suma. 25 + 12 = 37.', 'Ahora tiene 37 cromos.']

export function ProblemScene() {
  return (
    <div className="first-columns-problem">
      <p className="pop">{problemText({ kind: 'problem', op: 'sum', template: 0, a: 25, b: 12 })}</p>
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
