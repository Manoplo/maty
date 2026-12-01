import { columnsOf, explainAccount, partialDigits, resultDigits, type Account } from '../../../../data/generate-accounts'
import { at } from '../../../../lib/at'
import '../../../column-steps/column-steps.css'

const ACCOUNT: Account = { op: 'multiplication', a: 23, b: 14 }
const PACE = 1.8

/** Las dos filas de una multiplicación por dos cifras y su suma, una tras otra. */
export function PartialsScene() {
  const columns = columnsOf(ACCOUNT)
  const order = Array.from({ length: columns }, (_, i) => columns - 1 - i)
  const rows = [...partialDigits(ACCOUNT), resultDigits(ACCOUNT)]
  const signs = ['', '+', '']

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
        {operand(ACCOUNT.a, '')}
        {operand(ACCOUNT.b, '×')}
        <hr />
        {rows.map((digits, row) => (
          <div key={row} style={{ display: 'contents' }}>
            {row === 2 && <hr />}
            <span>{signs[row]}</span>
            {order.map((column) => (
              <b key={column} className="drop" style={at(0.5 + row * PACE + column * 0.15)}>
                {digits[column]}
              </b>
            ))}
          </div>
        ))}
      </div>
      <ol>
        {explainAccount(ACCOUNT, 'add-to-subtrahend').map((line, i) => (
          <li key={line} className="pop" style={at(0.5 + i * PACE)}>
            {line}
          </li>
        ))}
      </ol>
    </div>
  )
}
