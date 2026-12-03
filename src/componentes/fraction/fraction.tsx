import { fractionWords, type Fraction as Value } from '../../data/generate-fractions'
import './fraction.css'

/** Una fracción escrita con su raya. */
export function Fraction({ value }: { value: Value }) {
  return (
    <span className="fraction" role="img" aria-label={fractionWords(value)}>
      <span>{value.top}</span>
      <span>{value.bottom}</span>
    </span>
  )
}
