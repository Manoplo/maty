import { useState } from 'react'
import './answer-options.css'

/** Respuestas para tocar. Una opción ya probada no se puede repetir. */
export function AnswerOptions<T extends string | number>({
  options,
  locked,
  onPick,
}: {
  options: { value: T; label: string; note?: string }[]
  locked: boolean
  onPick: (value: T) => void
}) {
  const [tried, setTried] = useState<T[]>([])
  return (
    <div className="answer-options">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          className="ghost"
          disabled={locked || tried.includes(o.value)}
          onClick={() => {
            setTried([...tried, o.value])
            onPick(o.value)
          }}
        >
          <b>{o.label}</b>
          {o.note && <small>{o.note}</small>}
        </button>
      ))}
    </div>
  )
}
