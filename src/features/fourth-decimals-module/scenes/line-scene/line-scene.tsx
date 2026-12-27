import { NumberLine } from '../../../../componentes/number-line/number-line'
import { formatShort } from '../../../../lib/format-decimal'

export function LineScene() {
  return (
    <NumberLine
      from={200}
      to={300}
      step={10}
      labels={[200, 250, 300]}
      marks={[{ value: 240, label: '2,4', delay: 0.6 }]}
      format={formatShort}
      title="La flecha señala 2,4, cuatro rayitas después del 2"
    />
  )
}
