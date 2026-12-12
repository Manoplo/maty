import { NumberLine } from '../../../../componentes/number-line/number-line'
import './line-scene.css'

const LABELS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

export function LineScene() {
  return (
    <div className="line-scene">
      <b>3 + 4 = 7</b>
      <NumberLine
        from={0}
        to={9}
        step={1}
        labels={LABELS}
        marks={[
          { value: 3, label: '3', delay: 0.3 },
          { value: 7, label: '7', delay: 1.2, from: 3 },
        ]}
        title="Desde el 3 se avanzan 4 pasos y se llega al 7"
      />
      <b>7 − 2 = 5</b>
      <NumberLine
        from={0}
        to={9}
        step={1}
        labels={LABELS}
        marks={[
          { value: 7, label: '7', delay: 2.8 },
          { value: 5, label: '5', delay: 3.6, from: 7 },
        ]}
        title="Desde el 7 se retroceden 2 pasos y se llega al 5"
      />
    </div>
  )
}
