import { at } from '../../../../lib/at'
import { SolidFigure } from '../../../../componentes/solid-figure/solid-figure'
import './parts-scene.css'

export function PartsScene() {
  return (
    <div className="solids-parts-scene">
      <SolidFigure solid="cube" label="Un cubo con sus vértices marcados" delay={0.2} vertices />
      <ul>
        <li className="pop" style={at(0.8)}>
          <b>6 caras</b>: las partes planas.
        </li>
        <li className="pop" style={at(1.8)}>
          <b>12 aristas</b>: los bordes.
        </li>
        <li className="pop" style={at(2.8)}>
          <b>8 vértices</b>: las esquinas.
        </li>
        <li className="pop" style={at(3.8)}>
          Las rayitas son lo que queda detrás.
        </li>
      </ul>
    </div>
  )
}
