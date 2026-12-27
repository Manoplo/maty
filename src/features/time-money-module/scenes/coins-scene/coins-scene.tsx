import { at } from '../../../../lib/at'
import { MoneyPieces } from '../../../../componentes/money-pieces/money-pieces'
import './coins-scene.css'

export function CoinsScene() {
  return (
    <div className="coins-scene">
      <section className="pop" style={at(0.2)}>
        <h3>Céntimos</h3>
        <MoneyPieces pieces={[1, 2, 5, 10, 20, 50]} unit="cent" label="Las monedas de céntimos" />
      </section>
      <section className="pop" style={at(1.4)}>
        <h3>Euros</h3>
        <MoneyPieces pieces={[1, 2, 5, 10, 20, 50]} unit="euro" label="Las monedas y billetes de euro" />
      </section>
      <p className="pop" style={at(2.8)}>
        <b>1 € = 100 céntimos</b>
      </p>
    </div>
  )
}
