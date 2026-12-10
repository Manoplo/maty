import { NumberLine } from '../../../../componentes/number-line/number-line'

export function NeighborScene() {
  return (
    <NumberLine
      from={0}
      to={9}
      step={1}
      labels={[0, 1, 2, 3, 4, 5, 6, 7, 8, 9]}
      marks={[
        { value: 5, label: '5', delay: 0.3 },
        { value: 4, label: 'antes', delay: 1.4, from: 5 },
        { value: 6, label: 'después', delay: 2.8, from: 5 },
      ]}
      title="En la recta numérica, antes del 5 va el 4 y después va el 6"
    />
  )
}
