import { Fraction } from '../../../../componentes/fraction/fraction'
import { DENOMINATORS, fractionWords } from '../../../../data/generate-fractions'
import { at } from '../../../../lib/at'
import { Pizza } from '../../../../componentes/pizza/pizza'
import './names-scene.css'

export function NamesScene() {
  return (
    <ul className="fractions-names-scene">
      {DENOMINATORS.map((bottom, i) => (
        <li key={bottom} className="pop" style={at(0.2 + i)}>
          <Pizza painted={Array.from({ length: bottom }, (_, n) => n === 0)} label={`Una pizza partida en ${bottom}`} />
          <Fraction value={{ top: 1, bottom }} />
          <b>{fractionWords({ top: 1, bottom })}</b>
        </li>
      ))}
    </ul>
  )
}
