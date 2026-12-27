import { NumberLine } from '../../../../componentes/number-line/number-line'
import { at } from '../../../../lib/at'
import { formatShort } from '../../../../lib/format-decimal'
import '../../../../componentes/scene-lines/scene-lines.css'

export function RoundScene() {
  return (
    <div className="scene-lines">
      <NumberLine
        from={340}
        to={360}
        step={1}
        labels={[340, 350, 360]}
        marks={[
          { value: 347, label: '3,47', delay: 0.4 },
          { value: 350, label: '3,5', delay: 2, from: 347 },
        ]}
        format={formatShort}
        title="3,47 está más cerca de 3,5 que de 3,4"
      />
      <p className="pop" style={at(3.2)}>
        3,4<mark>7</mark> → 3,5
      </p>
    </div>
  )
}
