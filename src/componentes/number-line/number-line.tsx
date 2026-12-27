import { at } from '../../lib/at'
import { formatNumber } from '../../lib/format-number'
import './number-line.css'

export interface LineMark {
  value: number
  label: string
  /** Segundo en el que entra. */
  delay?: number
  /** Si se indica, la marca viaja desde ese punto hasta su sitio. */
  from?: number
}

export function NumberLine({
  from,
  to,
  step,
  labels,
  marks,
  title,
  format = formatNumber,
}: {
  from: number
  to: number
  step: number
  labels: number[]
  marks: LineMark[]
  /** Descripción para lectores de pantalla. */
  title: string
  /** Cómo se escriben las marcas del eje, por si son decimales en centésimas. */
  format?: (n: number) => string
}) {
  const x = (value: number) => 50 + ((value - from) / (to - from)) * 540
  const ticks = Array.from({ length: (to - from) / step + 1 }, (_, i) => from + i * step)
  return (
    <svg className="number-line" viewBox="0 0 640 140" role="img" aria-label={title}>
      <path className="axis" d="M20 80H620" />
      {ticks.map((v) => (
        <path key={v} className="axis" d={`M${x(v)} 70V90`} />
      ))}
      {labels.map((v) => (
        <text key={v} x={x(v)} y="118">
          {format(v)}
        </text>
      ))}
      {marks.map((m) => (
        <g
          key={m.label}
          className={m.from === undefined ? 'pin pop' : 'pin slide'}
          style={{
            ...at(m.delay ?? 0),
            ...(m.from === undefined ? {} : { ['--from' as string]: `${x(m.from) - x(m.value)}px` }),
          }}
        >
          <rect x={x(m.value) - 9} y="71" width="18" height="18" />
          <text x={x(m.value)} y="52">
            {m.label}
          </text>
        </g>
      ))}
    </svg>
  )
}
