import './progress-steps.css'

/** Casillas de avance. Acierto: llena. Fallo: tachada. Actual: amarilla. */
export function ProgressSteps({
  label,
  total,
  current,
  results,
}: {
  label: string
  total: number
  current: number
  /** Sin resultados, lo anterior al paso actual cuenta como hecho. */
  results?: boolean[]
}) {
  return (
    <div className="progress-steps">
      <p>
        {label} {current + 1} de {total}
      </p>
      <ol aria-hidden="true">
        {Array.from({ length: total }, (_, i) => {
          const result = results ? results[i] : i < current ? true : undefined
          const state = result === true ? 'right' : result === false ? 'wrong' : i === current ? 'current' : ''
          return <li key={i} className={state} />
        })}
      </ol>
    </div>
  )
}
