import { MatySays } from '../../componentes/maty-says/maty-says'
import type { Mood } from '../../componentes/maty/maty.utils'
import { SERIES } from '../../lib/module-session'
import './series-summary.css'

interface Action {
  label: string
  onClick: () => void
}

export function SeriesSummary({
  score,
  message,
  mood,
  primary,
  secondary,
}: {
  score: number
  message: string
  mood?: Mood
  primary: Action
  secondary: Action
}) {
  return (
    <section className="series-summary">
      <h2>
        {score} de {SERIES}
      </h2>
      <MatySays mood={mood}>
        <p>{message}</p>
      </MatySays>
      <div className="actions">
        <button type="button" className="primary" onClick={primary.onClick}>
          {primary.label}
        </button>
        <button type="button" className="ghost" onClick={secondary.onClick}>
          {secondary.label}
        </button>
      </div>
    </section>
  )
}
