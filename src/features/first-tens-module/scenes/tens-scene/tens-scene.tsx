import { NumberLine } from '../../../../componentes/number-line/number-line'

export function TensScene() {
  return (
    <NumberLine
      from={0}
      to={100}
      step={10}
      labels={[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]}
      marks={[
        { value: 10, label: '10', delay: 0.3 },
        { value: 20, label: '20', delay: 1, from: 10 },
        { value: 30, label: '30', delay: 1.7, from: 20 },
        { value: 40, label: '40', delay: 2.4, from: 30 },
      ]}
      title="En la recta, de diez en diez: 10, 20, 30 y 40"
    />
  )
}
