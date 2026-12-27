import { MoneyPieces } from '../../../../componentes/money-pieces/money-pieces'
import { at } from '../../../../lib/at'
import './pieces-scene.css'

export function PiecesScene() {
  return (
    <div className="fourth-pieces-scene">
      <section className="pop">
        <h3>Monedas de céntimo</h3>
        <MoneyPieces pieces={[5, 10, 20, 50]} unit="mixed" label="Monedas de 5, 10, 20 y 50 céntimos" />
      </section>
      <section className="pop" style={at(1.2)}>
        <h3>Monedas de euro</h3>
        <MoneyPieces pieces={[100, 200]} unit="mixed" label="Monedas de 1 y 2 euros" />
      </section>
      <section className="pop" style={at(2.4)}>
        <h3>Billetes</h3>
        <MoneyPieces pieces={[500, 1000, 2000]} unit="mixed" label="Billetes de 5, 10 y 20 euros" />
      </section>
    </div>
  )
}
