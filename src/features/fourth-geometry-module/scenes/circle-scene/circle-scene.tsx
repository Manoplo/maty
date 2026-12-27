import { CircleFigure } from '../../../../componentes/circle-figure/circle-figure'
import { at } from '../../../../lib/at'
import './circle-scene.css'

export function CircleScene() {
  return (
    <div className="fourth-circle-scene">
      <figure>
        <CircleFigure part="circumference" label="Una circunferencia: solo la línea" delay={0.3} />
        <figcaption className="pop" style={at(1.2)}>
          Circunferencia
        </figcaption>
      </figure>
      <figure>
        <CircleFigure part="disk" label="Un círculo: la superficie llena" delay={0.3} />
        <figcaption className="pop" style={at(2.2)}>
          Círculo
        </figcaption>
      </figure>
    </div>
  )
}
