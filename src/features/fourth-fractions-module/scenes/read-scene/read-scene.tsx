import { Fraction } from '../../../../componentes/fraction/fraction'
import { Pizza } from '../../../../componentes/pizza/pizza'
import { at } from '../../../../lib/at'
import './read-scene.css'

const PAINTED = [true, true, true, true, true, false]

export function ReadScene() {
  return (
    <div className="fourth-read-fraction-scene">
      <Pizza painted={PAINTED} label="Una pizza partida en 6 trozos con 5 pintados" delay={0.4} />
      <p className="pop" style={at(2.4)}>
        <Fraction value={{ top: 5, bottom: 6 }} /> = cinco sextos
      </p>
    </div>
  )
}
