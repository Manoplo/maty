import { at } from '../../../../lib/at'
import { Jug } from '../../../../componentes/jug/jug'
import './jug-scene.css'

export function JugScene() {
  return (
    <div className="capacity-jug-scene">
      <Jug ml={1000} delay={0.3} label="Una jarra que se llena hasta 1 litro" />
      <p className="pop" style={at(2.2)}>
        Llena hasta arriba: <b>1 litro</b>
      </p>
      <p className="pop" style={at(3)}>
        Se escribe <b>1 l</b>.
      </p>
    </div>
  )
}
