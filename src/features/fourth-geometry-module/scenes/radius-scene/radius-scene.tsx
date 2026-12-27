import { CircleFigure } from '../../../../componentes/circle-figure/circle-figure'
import { at } from '../../../../lib/at'
import '../circle-scene/circle-scene.css'

export function RadiusScene() {
  return (
    <div className="fourth-circle-scene">
      <figure>
        <CircleFigure part="radius" label="Una circunferencia con su radio marcado" delay={0.3} />
        <figcaption className="pop" style={at(1.2)}>
          Radio
        </figcaption>
      </figure>
      <figure>
        <CircleFigure part="diameter" label="Una circunferencia con su diámetro marcado" delay={2} />
        <figcaption className="pop" style={at(3)}>
          Diámetro = 2 radios
        </figcaption>
      </figure>
    </div>
  )
}
