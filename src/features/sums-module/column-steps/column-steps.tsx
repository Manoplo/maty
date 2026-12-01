import { columnsOf, explainAccount, marksFor, resultDigits, type Account } from '../../../data/generate-accounts'
import { OPERATION_NAMES } from '../../../data/operation-names'
import type { SubtractionMethod } from '../../../lib/account-session'
import { at } from '../../../lib/at'
import './column-steps.css'

const PACE = 1.7

/** Una cuenta en vertical que se resuelve sola, columna a columna, con su explicación. */
export function ColumnSteps({ account, method }: { account: Account; method: SubtractionMethod }) {
  const { op, a, b } = account
  const columns = columnsOf(account)
  const result = resultDigits(account)
  const marks = marksFor(account, method)
  const lines = explainAccount(account, method)
  const marksBelow = op === 'subtraction' && method === 'add-to-subtrahend'
  const order = Array.from({ length: columns }, (_, i) => columns - 1 - i)
  const start = (column: number) => 0.4 + column * PACE

  const markRow = (
    <>
      <span />
      {order.map((column) => (
        <span key={column} className="carry pop" style={at(start(column))}>
          {marks[column]}
        </span>
      ))}
    </>
  )
  const operand = (n: number, sign: string) => (
    <>
      <span>{sign}</span>
      {order.map((column) => (
        <span key={column}>{column < String(n).length ? String(n).at(-1 - column) : ''}</span>
      ))}
    </>
  )

  return (
    <div className="column-steps">
      <div className="sheet" style={{ gridTemplateColumns: `repeat(${columns + 1}, 2.6rem)` }} aria-hidden="true">
        {!marksBelow && markRow}
        {operand(a, '')}
        {operand(b, OPERATION_NAMES[op].sign)}
        {marksBelow && markRow}
        <hr />
        <span />
        {order.map((column) => (
          <b key={column} className="drop" style={at(start(column) + 0.8)}>
            {result[column]}
          </b>
        ))}
      </div>
      <ol>
        {lines.map((line, i) => (
          <li key={line} className="pop" style={at(start(i) + 0.2)}>
            {line}
          </li>
        ))}
      </ol>
    </div>
  )
}
