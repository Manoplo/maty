import { MatySays } from '../../componentes/maty-says/maty-says'
import { MATY_LINES } from '../../data/maty-lines'
import { PASS, SERIES } from '../../lib/module-session'
import './series-summary.css'

/** Serie sin superar: no se pierde nada y se puede repetir. */
export function SeriesSummary({
  score,
  onRetry,
  onWatch,
}: {
  score: number
  onRetry: () => void
  onWatch: () => void
}) {
  return (
    <section className="series-summary">
      <h2>
        {score} de {SERIES}
      </h2>
      <MatySays>
        <p>
          {MATY_LINES.keepGoing} Con {PASS} aciertos consigues el cromo.
        </p>
      </MatySays>
      <div className="actions">
        <button type="button" className="primary" onClick={onRetry}>
          Otros ejercicios
        </button>
        <button type="button" className="ghost" onClick={onWatch}>
          Ver la explicación
        </button>
      </div>
    </section>
  )
}
