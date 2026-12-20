import { NumberLine } from '../../../../componentes/number-line/number-line'

export function NeighborScene() {
  return (
    <NumberLine
      from={37}
      to={42}
      step={1}
      labels={[37, 38, 39, 40, 41, 42]}
      marks={[
        { value: 39, label: '39', delay: 0.3 },
        { value: 38, label: 'antes', delay: 1.4, from: 39 },
        { value: 40, label: 'después', delay: 2.8, from: 39 },
      ]}
      title="En la recta, antes del 39 va el 38 y después va el 40"
    />
  )
}
