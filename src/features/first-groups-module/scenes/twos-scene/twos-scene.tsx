import { NumberLine } from '../../../../componentes/number-line/number-line'

export function TwosScene() {
  return (
    <NumberLine
      from={0}
      to={10}
      step={1}
      labels={[0, 2, 4, 6, 8, 10]}
      marks={[
        { value: 2, label: '2', delay: 0.3 },
        { value: 4, label: '4', delay: 1, from: 2 },
        { value: 6, label: '6', delay: 1.7, from: 4 },
        { value: 8, label: '8', delay: 2.4, from: 6 },
        { value: 10, label: '10', delay: 3.1, from: 8 },
      ]}
      title="De 2 en 2: 2, 4, 6, 8 y 10"
    />
  )
}
