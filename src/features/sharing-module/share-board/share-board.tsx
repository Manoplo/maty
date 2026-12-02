import { useState } from 'react'
import { GivenAnswer } from '../../../componentes/given-answer/given-answer'
import { Pile } from '../../../componentes/pile/pile'
import { SharePlates } from '../../../componentes/share-plates/share-plates'
import './share-board.css'

/** Repartir de uno en uno: cada toque pone un objeto en un plato. */
export function ShareBoard({
  total,
  plates,
  locked,
  revealed,
  onAnswer,
}: {
  total: number
  plates: number
  locked: boolean
  revealed?: boolean
  onAnswer: (counts: number[]) => void
}) {
  const [counts, setCounts] = useState(() => Array<number>(plates).fill(0))
  const left = total - counts.reduce((sum, n) => sum + n, 0)

  if (revealed) {
    return (
      <div className="share-board">
        <GivenAnswer answer={`platos con ${counts.join(', ')}`} />
        <SharePlates plates={plates} each={total / plates} />
      </div>
    )
  }

  return (
    <div className="share-board">
      <p>Quedan {left} por repartir.</p>
      <Pile count={left} />
      <div className="plates">
        {counts.map((count, plate) => (
          <button
            key={plate}
            type="button"
            disabled={locked || left === 0}
            aria-label={`Plato ${plate + 1}, tiene ${count}. Poner uno`}
            onClick={() => setCounts(counts.map((n, i) => (i === plate ? n + 1 : n)))}
          >
            <Pile count={count} />
            <b>{count}</b>
          </button>
        ))}
      </div>
      <div className="actions">
        <button
          type="button"
          className="ghost"
          disabled={locked || left === total}
          onClick={() => setCounts(Array<number>(plates).fill(0))}
        >
          Empezar de nuevo
        </button>
        {/* Se puede comprobar cuando ya no queda para dar uno más a cada plato. */}
        <button type="button" className="primary" disabled={locked || left >= plates} onClick={() => onAnswer(counts)}>
          Comprobar
        </button>
      </div>
    </div>
  )
}
