import { NumberLine } from '../../../../componentes/number-line/number-line'
import { at } from '../../../../lib/at'
import { formatShort } from '../../../../lib/format-decimal'
import '../../../../componentes/scene-lines/scene-lines.css'

export function ChangeScene() {
  return (
    <div className="scene-lines">
      <NumberLine
        from={600}
        to={1000}
        step={100}
        labels={[600, 700, 800, 900, 1000]}
        marks={[
          { value: 635, label: '6,35', delay: 0.4 },
          { value: 700, label: '+0,65', delay: 1.6, from: 635 },
          { value: 1000, label: '+3', delay: 2.8, from: 700 },
        ]}
        format={formatShort}
        title="De 6,35 a 7 euros faltan 0,65 y de 7 a 10 faltan 3"
      />
      <p className="pop" style={at(4)}>
        0,65 + 3 = <mark>3,65 €</mark>
      </p>
    </div>
  )
}
