import { useState } from 'react'
import { adultQuestion } from '../../data/adult-question'
import './adult-gate.css'

/** Una cuenta de mayores antes de dejar tocar lo delicado. */
export function AdultGate({ onPass }: { onPass: () => void }) {
  const [seed, setSeed] = useState(() => Date.now())
  const [value, setValue] = useState('')
  const [failed, setFailed] = useState(false)
  const { a, b, answer } = adultQuestion(seed)

  return (
    <form
      className="adult-gate panel"
      onSubmit={(e) => {
        e.preventDefault()
        if (Number(value) === answer) return onPass()
        setFailed(true)
        setValue('')
        setSeed(seed + 1)
      }}
    >
      <h2>Solo para personas mayores</h2>
      <label htmlFor="adult-answer">
        Para entrar, resuelve: ¿cuánto es {a} × {b}?
      </label>
      <input
        id="adult-answer"
        value={value}
        onChange={(e) => setValue(e.target.value.replace(/\D/g, ''))}
        inputMode="numeric"
        autoComplete="off"
        maxLength={5}
      />
      <p className="error" role="alert">
        {failed && 'No es correcto. Aquí va otra cuenta.'}
      </p>
      <button type="submit" className="primary" disabled={value === ''}>
        Entrar
      </button>
    </form>
  )
}
