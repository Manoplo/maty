import { NumberLine } from '../../../../componentes/number-line/number-line'

export function NeighborScene() {
  return (
    <NumberLine
      from={3422}
      to={3428}
      step={1}
      labels={[3422, 3423, 3424, 3425, 3426, 3427, 3428]}
      marks={[
        { value: 3425, label: '3.425', delay: 0.3 },
        { value: 3424, label: 'anterior', delay: 1.4, from: 3425 },
        { value: 3426, label: 'posterior', delay: 2.8, from: 3425 },
      ]}
      title="En la recta numérica, el anterior a 3.425 es 3.424 y el posterior es 3.426"
    />
  )
}
