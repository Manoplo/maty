import { labelsOf, titleOf, type Survey } from '../../data/generate-charts'
import { at } from '../../lib/at'
import './bar-chart.css'

const LEFT = 30
const BASE = 210
const HEIGHT = 190
const SLOT = 72

/** Barras de una encuesta de hasta 10 votos, con una raya por voto; con `max` y `step`, de más. */
export function BarChart({
  survey,
  delay,
  values = false,
  marked = [],
  max = 10,
  step = 1,
}: {
  survey: Survey
  /** Si se indica, las barras crecen a partir de ese segundo. */
  delay?: number
  /** Escribe el número encima de cada barra. */
  values?: boolean
  /** Las barras que se resaltan. */
  marked?: number[]
  /** El valor más alto de la escala. */
  max?: number
  /** Cada cuántos votos hay una raya. */
  step?: number
}) {
  const unit = HEIGHT / max
  const y = (value: number) => BASE - value * unit
  const labels = labelsOf(survey)
  // La descripción da los datos: quien no ve el dibujo necesita lo mismo que quien lo ve.
  const description = `${titleOf(survey)}: ${labels.map((l, i) => `${l} ${survey.values[i]}`).join(', ')}`

  return (
    <figure className="bar-chart">
      <figcaption>{titleOf(survey)}</figcaption>
      <svg viewBox="0 0 322 236" role="img" aria-label={description}>
        {Array.from({ length: max / step + 1 }, (_, i) => i * step).map((n) => (
          <g key={n}>
            <path className={n === 0 ? 'axis' : 'grid-line'} d={`M${LEFT} ${y(n)}H320`} />
            <text className="scale" x={LEFT - 6} y={y(n)}>
              {n}
            </text>
          </g>
        ))}
        {survey.values.map((value, i) => {
          const x = LEFT + 14 + i * SLOT
          return (
            <g key={labels[i]}>
              <rect
                className={`bar${marked.includes(i) ? ' marked' : ''}${delay === undefined ? '' : ' grows'}`}
                style={delay === undefined ? undefined : at(delay + i * 0.5)}
                x={x}
                y={y(value)}
                width={SLOT - 28}
                height={value * unit}
              />
              {values && (
                <text
                  className={delay === undefined ? 'value' : 'value pop'}
                  style={delay === undefined ? undefined : at(delay + 0.7 + i * 0.5)}
                  x={x + (SLOT - 28) / 2}
                  y={y(value) - 9}
                >
                  {value}
                </text>
              )}
              <text className="name" x={x + (SLOT - 28) / 2} y={BASE + 17}>
                {labels[i]}
              </text>
            </g>
          )
        })}
      </svg>
    </figure>
  )
}
