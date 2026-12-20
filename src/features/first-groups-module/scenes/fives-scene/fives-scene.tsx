import { NumberLine } from '../../../../componentes/number-line/number-line'
import './fives-scene.css'

export function FivesScene() {
  return (
    <div className="first-fives">
      <p>De 5 en 5</p>
      <NumberLine
        from={0}
        to={20}
        step={5}
        labels={[0, 5, 10, 15, 20]}
        marks={[
          { value: 5, label: '5', delay: 0.3 },
          { value: 10, label: '10', delay: 1, from: 5 },
          { value: 15, label: '15', delay: 1.7, from: 10 },
          { value: 20, label: '20', delay: 2.4, from: 15 },
        ]}
        title="De 5 en 5: 5, 10, 15 y 20"
      />
      <p>De 10 en 10: 10, 20, 30, 40…</p>
    </div>
  )
}
