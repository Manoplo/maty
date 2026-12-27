import { fractionWords } from '../../data/generate-fractions'
import { numberToWords } from '../../lib/format-number'
import { Fraction } from '../fraction/fraction'
import './mixed-number.css'

/** Un número mixto: unidades enteras y una fracción propia. */
export function MixedNumber({ whole, rest }: { whole: number; rest: { top: number; bottom: number } }) {
  return (
    <span className="mixed-number" role="img" aria-label={`${numberToWords(whole)} y ${fractionWords(rest)}`}>
      <b>{whole}</b>
      <Fraction value={rest} />
    </span>
  )
}
