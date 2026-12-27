import { SolidFigure } from '../../../../componentes/solid-figure/solid-figure'
import { SolidNet } from '../../../../componentes/solid-net/solid-net'
import { at } from '../../../../lib/at'
import './fold-scene.css'

export function FoldScene() {
  return (
    <div className="fourth-fold-scene">
      <SolidNet net="cube" />
      <b className="pop" style={at(1)} aria-hidden="true">
        →
      </b>
      <SolidFigure solid="cube" label="El cubo que se forma al plegarlo" delay={1.4} />
    </div>
  )
}
