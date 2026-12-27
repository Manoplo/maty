import { Fraction } from '../../../../componentes/fraction/fraction'
import { Pizza } from '../../../../componentes/pizza/pizza'
import { at } from '../../../../lib/at'
import './compare-scene.css'

const slices = (top: number, bottom: number) => Array.from({ length: bottom }, (_, i) => i < top)

const PAIRS = [
  { a: { top: 3, bottom: 8 }, b: { top: 5, bottom: 8 }, sign: '<' },
  { a: { top: 1, bottom: 3 }, b: { top: 1, bottom: 6 }, sign: '>' },
]

export function CompareScene() {
  return (
    <div className="fourth-compare-fraction-scene">
      {PAIRS.map(({ a, b, sign }, i) => (
        <div key={i} className="pair pop" style={at(i * 2.4)}>
          <Pizza painted={slices(a.top, a.bottom)} label="" />
          <b>{sign}</b>
          <Pizza painted={slices(b.top, b.bottom)} label="" />
          <p className="names" aria-label={`${a.top} sobre ${a.bottom} ${sign === '<' ? 'es menor que' : 'es mayor que'} ${b.top} sobre ${b.bottom}`}>
            <Fraction value={a} /> {sign} <Fraction value={b} />
          </p>
        </div>
      ))}
    </div>
  )
}
