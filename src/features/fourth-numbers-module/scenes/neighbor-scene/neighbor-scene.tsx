import { NumberLine } from '../../../../componentes/number-line/number-line'

export function NeighborScene() {
  return (
    <NumberLine
      from={39_998}
      to={40_002}
      step={1}
      labels={[39_998, 39_999, 40_000, 40_001, 40_002]}
      marks={[
        { value: 39_999, label: 'anterior', delay: 0.4 },
        { value: 40_000, label: '40.000', delay: 1.2 },
        { value: 40_001, label: 'posterior', delay: 2 },
      ]}
      title="39.999 es el anterior a 40.000 y 40.001 es el posterior"
    />
  )
}
