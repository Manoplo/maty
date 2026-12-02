import { NumberLine } from '../../../../componentes/number-line/number-line'
import { at } from '../../../../lib/at'
import './change-scene.css'

export function ChangeScene() {
  return (
    <div className="change-scene">
      <NumberLine
        from={7}
        to={10}
        step={1}
        labels={[7, 8, 9, 10]}
        marks={[
          { value: 7, label: 'Cuesta 7 €', delay: 0.3 },
          { value: 10, label: 'Pagas 10 €', delay: 1.2 },
        ]}
        title="Una recta de 7 a 10: lo que cuesta y lo que se paga"
      />
      <p className="pop" style={at(2.4)}>
        Se cuenta hacia arriba: 8, 9, 10. Son <b>3 €</b>.
      </p>
      <p className="pop" style={at(3.4)}>
        Te devuelven 3 €. O se resta: 10 − 7 = 3.
      </p>
    </div>
  )
}
