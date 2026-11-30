import { useState } from 'react'
import { formatNumber } from '../../../lib/format-number'
import './order-picker.css'

/** Se tocan los números en orden; tocar uno colocado lo devuelve. */
export function OrderPicker({
  numbers,
  locked,
  onAnswer,
}: {
  numbers: number[]
  locked: boolean
  onAnswer: (order: number[]) => void
}) {
  const [placed, setPlaced] = useState<number[]>([])

  return (
    <div className="order-picker">
      <ol aria-label="Tu orden">
        {numbers.map((_, i) => (
          <li key={i}>
            {placed[i] === undefined ? (
              <span className="gap">{i + 1}</span>
            ) : (
              <button
                type="button"
                className="ghost"
                disabled={locked}
                onClick={() => setPlaced(placed.filter((n) => n !== placed[i]))}
              >
                {formatNumber(placed[i])}
              </button>
            )}
          </li>
        ))}
      </ol>
      <div className="pool">
        {numbers.map((n) => (
          <button
            key={n}
            type="button"
            className="ghost"
            disabled={locked || placed.includes(n)}
            onClick={() => setPlaced([...placed, n])}
          >
            {formatNumber(n)}
          </button>
        ))}
      </div>
      <button
        type="button"
        className="primary"
        disabled={locked || placed.length < numbers.length}
        onClick={() => onAnswer(placed)}
      >
        Comprobar
      </button>
    </div>
  )
}
