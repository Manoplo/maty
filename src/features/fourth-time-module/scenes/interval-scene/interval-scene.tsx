import { NumberLine } from '../../../../componentes/number-line/number-line'
import { clockText } from '../../../../data/generate-fourth-time'
import { at } from '../../../../lib/at'
import '../../../../componentes/scene-lines/scene-lines.css'

export function IntervalScene() {
  return (
    <div className="scene-lines">
      <NumberLine
        from={1020}
        to={1200}
        step={15}
        labels={[1020, 1080, 1140, 1200]}
        marks={[
          { value: 1065, label: '17:45', delay: 0.4 },
          { value: 1080, label: '+15 min', delay: 1.4, from: 1065 },
          { value: 1170, label: '+1 h 30', delay: 2.6, from: 1080 },
        ]}
        format={clockText}
        title="De las 17:45 a las 19:30 hay 15 minutos hasta las 18:00 y una hora y media más"
      />
      <p className="pop" style={at(3.8)}>
        15 + 90 = <mark>105 min</mark>
      </p>
    </div>
  )
}
