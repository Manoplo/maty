import { at } from '../../../../lib/at'
import { FoldingCube } from './folding-cube/folding-cube'
import '../bodies-scene/bodies-scene.css'

export function FoldScene() {
  return (
    <div className="solids-bodies-scene">
      <FoldingCube delay={1.8} />
      <p className="pop" style={at(0.6)}>
        El desarrollo del cubo son <b>6 cuadrados</b>.
      </p>
      <p className="pop" style={at(5)}>
        Doblado, vuelve a ser un cubo.
      </p>
    </div>
  )
}
