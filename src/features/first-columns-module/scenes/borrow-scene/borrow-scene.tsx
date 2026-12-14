import { TensUnits } from '../../../../componentes/tens-units/tens-units'
import { at } from '../../../../lib/at'
import './borrow-scene.css'

const STEPS = [
  { tens: 4, units: 2, text: '42' },
  { tens: 3, units: 12, text: 'Abrimos una barra: 10 cubos' },
  { tens: 2, units: 5, text: '42 − 17 = 25' },
]

export function BorrowScene() {
  return (
    <ol className="first-borrow">
      {STEPS.map(({ tens, units, text }, i) => (
        <li key={text} className="drop" style={at(0.3 + i * 1.8)}>
          <TensUnits tens={tens} units={units} />
          <b>{text}</b>
        </li>
      ))}
    </ol>
  )
}
