import { at } from '../../../../lib/at'
import { PartSquare } from '../../part-square/part-square'
import './half-scene.css'

export function HalfScene() {
  return (
    <div className="first-half">
      <figure className="pop" style={at(0.2)}>
        <PartSquare painted={100} label="Un cuadrado entero pintado" />
        <figcaption>entero</figcaption>
      </figure>
      <figure className="pop" style={at(1.2)}>
        <PartSquare painted={50} cut={50} label="Un cuadrado partido en dos partes iguales, con una pintada" />
        <figcaption>mitad</figcaption>
      </figure>
    </div>
  )
}
