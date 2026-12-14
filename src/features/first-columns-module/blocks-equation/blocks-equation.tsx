import { TensUnits } from '../../../componentes/tens-units/tens-units'
import { at } from '../../../lib/at'
import './blocks-equation.css'

const parts = (n: number) => ({ tens: Math.floor(n / 10), units: n % 10 })

/** Una operación con barras y cubos: los dos números y, al final, el resultado. */
export function BlocksEquation({ a, b, op, result }: { a: number; b: number; op: '+' | '−'; result: number }) {
  return (
    <div className="blocks-equation" role="img" aria-label={`${a} ${op === '+' ? 'más' : 'menos'} ${b} es ${result}`}>
      <TensUnits {...parts(a)} animated showDigits />
      <b>{op}</b>
      <TensUnits {...parts(b)} animated showDigits />
      <b>=</b>
      <span className="pop" style={at(2.8)}>
        <TensUnits {...parts(result)} showDigits />
      </span>
    </div>
  )
}
