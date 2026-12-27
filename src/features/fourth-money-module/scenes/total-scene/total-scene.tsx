import { MoneyPieces } from '../../../../componentes/money-pieces/money-pieces'
import { SceneLines } from '../../../../componentes/scene-lines/scene-lines'
import './total-scene.css'

export function TotalScene() {
  return (
    <div className="fourth-total-scene">
      <MoneyPieces pieces={[200, 50, 20, 5]} unit="mixed" label="Monedas de 2 euros, 50, 20 y 5 céntimos" />
      <SceneLines
        start={0.8}
        lines={[
          { content: '2 € + 0,50 € + 0,20 € + 0,05 €' },
          { content: <>= <mark>2,75 €</mark></> },
        ]}
      />
    </div>
  )
}
