import { at } from '../../lib/at'
import './written-column.css'

/** Una cuenta de dos cifras escrita en vertical, para las explicaciones. */
export function WrittenColumn({
  a,
  b,
  op,
  result,
  carry,
  delay = 0,
}: {
  a: number
  b: number
  op: '+' | '−'
  result: number
  /** La llevada que se escribe sobre las decenas. */
  carry?: number
  /** Segundo en el que entra el resultado, cifra a cifra. */
  delay?: number
}) {
  const cells = (n: number) => [Math.floor(n / 10) % 10 || '', n % 10]
  const [aTens, aUnits] = cells(a)
  const [bTens, bUnits] = cells(b)
  const [rTens, rUnits] = cells(result)
  return (
    <div className="written-column" role="img" aria-label={`${a} ${op === '+' ? 'más' : 'menos'} ${b} es ${result}`}>
      <span />
      <span className="head">D</span>
      <span className="head">U</span>
      <span />
      <span className={carry === undefined ? '' : 'carry pop'} style={at(delay)}>
        {carry}
      </span>
      <span />
      <span />
      <b>{aTens}</b>
      <b>{aUnits}</b>
      <i>{op}</i>
      <b>{bTens}</b>
      <b>{bUnits}</b>
      <hr />
      <span />
      <b className="pop" style={at(delay + 0.9)}>
        {rTens}
      </b>
      <b className="pop" style={at(delay)}>
        {rUnits}
      </b>
    </div>
  )
}
