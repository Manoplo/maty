import { mirror } from '../../../../data/generate-geometry'
import { at } from '../../../../lib/at'
import { SymmetryBoard } from '../../symmetry-board/symmetry-board'
import '../grid-scene/grid-scene.css'

// Una figura distinta de la que luego se pide en «Prueba».
const LEFT = [2, 7, 8, 14, 20, 19]

export function SymmetryScene() {
  return (
    <div className="grid-scene">
      <SymmetryBoard
        filled={LEFT}
        added={LEFT.map(mirror)}
        delay={0.8}
        label="Una figura que se refleja al otro lado de la línea"
      />
      <p className="pop" style={at(3.2)}>
        La línea es el <b>eje de simetría</b>.
      </p>
    </div>
  )
}
