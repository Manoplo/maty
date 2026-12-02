import { divisionSteps, explainDivision, solveDivision } from '../../../data/divide'
import { at } from '../../../lib/at'
import './box-steps.css'

const PACE = 2

/** Una división en caja que se resuelve sola, paso a paso. */
export function BoxSteps({ a, b }: { a: number; b: number }) {
  const account = { op: 'division' as const, a, b }
  const steps = divisionSteps(account)
  const lines = explainDivision(account)
  const { remainder } = solveDivision(account)

  return (
    <div className="box-steps">
      <div className="sheet" role="img" aria-label={lines.at(-1)}>
        <span className="dividend">{a}</span>
        <span className="divisor">{b}</span>
        <span className="remainder pop" style={at(0.4 + steps.length * PACE)}>
          {remainder}
        </span>
        <span className="quotient">
          {steps.map((step, i) => (
            <b key={i} className="drop" style={at(1.2 + i * PACE)}>
              {step.digit}
            </b>
          ))}
        </span>
      </div>
      <ol>
        {lines.map((line, i) => (
          <li key={line} className="pop" style={at(0.4 + i * PACE)}>
            {line}
          </li>
        ))}
      </ol>
    </div>
  )
}
