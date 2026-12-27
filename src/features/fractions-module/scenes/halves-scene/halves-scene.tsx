import { at } from '../../../../lib/at'
import { Pizza } from '../../../../componentes/pizza/pizza'
import './halves-scene.css'

export function HalvesScene() {
  return (
    <div className="fractions-halves-scene">
      <figure>
        <Pizza painted={[false, true]} label="Una pizza partida en dos trozos iguales" delay={0.8} />
        <figcaption className="pop" style={at(1.4)}>
          Dos trozos iguales: <b>mitades</b>.
        </figcaption>
      </figure>
      <figure className="pop" style={at(2.6)}>
        <svg className="uneven" viewBox="0 0 200 200" role="img" aria-label="Una pizza partida en dos trozos distintos">
          <path d="M10 100A90 90 0 1 0 190 100A90 90 0 1 0 10 100ZM145 23.5V176.5" />
        </svg>
        <figcaption>Distintos: no son mitades.</figcaption>
      </figure>
    </div>
  )
}
